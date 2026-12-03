import React, { useState, useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  Rocket,
  Play,
  Pause,
  RotateCcw,
  ArrowLeft,
  Clock,
  Flame,
  Heart,
  ChevronRight,
  Zap
} from 'lucide-react';
import { ArcadeGameState, ArcadeMissedItem, Question } from '../../types';
import { ARCADE_GAMES } from '../../data/arcadeContent';
import { ArcadeSubjectFilter, buildArcadeQuestionDeck } from './arcadeEngine';
import { ArcadeResultCard } from './ArcadeResultCard';
import {
  playClick,
  playCombo,
  playCorrect,
  playGameOver,
  playRoundComplete,
  playWrong
} from '../../utils/arcadeSound';
import {
  buildGateRow,
  buildStarcraftModel,
  createContactShadowTexture,
  createRunwayGridTexture,
  detectSoftwareWebGL,
  GateObject3D,
  LANE_X_POSITIONS
} from './starlight3d/sceneModels';

interface StarlightFlight3DGameProps {
  schoolLevel: string;
  initialSubject: ArcadeSubjectFilter;
  highScore: number;
  onCompleteRun: (payload: {
    gameId: 'starlight_flight_3d';
    score: number;
    xpEarned: number;
    bestStreak: number;
    missedItems: ArcadeMissedItem[];
  }) => void;
  onExit: () => void;
  onPracticeMissedQuestions?: (questions: Question[]) => void;
}

const FLIGHT_DURATION_SEC = 90;
const MAX_SHIELDS = 3;
const GATE_SPAWN_Z = -66;
const CRAFT_Z = 4;

// Pre-allocated scratch math objects (zero-GC animation loop)
const _dummyMatrix = new THREE.Matrix4();
const _dummyPos = new THREE.Vector3();
const _dummyQuat = new THREE.Quaternion();
const _dummyScale = new THREE.Vector3();
const _dummyColor = new THREE.Color();

export const StarlightFlight3DGame: React.FC<StarlightFlight3DGameProps> = ({
  schoolLevel,
  initialSubject,
  highScore,
  onCompleteRun,
  onExit,
  onPracticeMissedQuestions
}) => {
  const meta = ARCADE_GAMES.find(g => g.id === 'starlight_flight_3d')!;
  const [subject, setSubject] = useState<ArcadeSubjectFilter>(initialSubject);
  const [gameState, setGameState] = useState<ArcadeGameState>('TITLE_MENU');

  const [deck, setDeck] = useState<Question[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [selectedLane, setSelectedLane] = useState<number>(1);
  const [timeLeft, setTimeLeft] = useState<number>(FLIGHT_DURATION_SEC);
  const [shields, setShields] = useState<number>(MAX_SHIELDS);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [attemptedCount, setAttemptedCount] = useState<number>(0);
  const [missedItems, setMissedItems] = useState<ArcadeMissedItem[]>([]);
  const [contextLost, setContextLost] = useState<boolean>(false);

  const [wrongExplanation, setWrongExplanation] = useState<{
    question: Question;
    pickedOption: string;
  } | null>(null);
  const [hitBanner, setHitBanner] = useState<string | null>(null);

  // Refs synced cleanly into the Three.js loop without rebuilding WebGLRenderer
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const gameStateRef = useRef<ArcadeGameState>(gameState);
  const selectedLaneRef = useRef<number>(selectedLane);
  const wrongPausedRef = useRef<boolean>(false);
  const gateZRef = useRef<number>(GATE_SPAWN_Z);
  const boostSpeedRef = useRef<number>(0);
  const burstTimerRef = useRef<number>(0);
  const streakRef = useRef<number>(0);
  const currentQuestionRef = useRef<Question | undefined>(undefined);
  const resolveGateRef = useRef<(laneIdx: number) => void>(() => {});
  const reportedRef = useRef<boolean>(false);

  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  useEffect(() => {
    selectedLaneRef.current = selectedLane;
  }, [selectedLane]);

  useEffect(() => {
    wrongPausedRef.current = Boolean(wrongExplanation);
  }, [wrongExplanation]);

  useEffect(() => {
    streakRef.current = streak;
  }, [streak]);

  const currentQuestion = deck[qIndex % Math.max(1, deck.length)];
  useEffect(() => {
    currentQuestionRef.current = currentQuestion;
  }, [currentQuestion]);

  const startNewFlight = useCallback(() => {
    playClick();
    const freshDeck = buildArcadeQuestionDeck({
      subject,
      schoolLevel,
      count: 45
    });
    reportedRef.current = false;
    setDeck(freshDeck);
    setQIndex(0);
    setSelectedLane(1);
    selectedLaneRef.current = 1;
    setTimeLeft(FLIGHT_DURATION_SEC);
    setShields(MAX_SHIELDS);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setAttemptedCount(0);
    setMissedItems([]);
    setWrongExplanation(null);
    setHitBanner(null);
    gateZRef.current = GATE_SPAWN_Z;
    boostSpeedRef.current = 0;
    burstTimerRef.current = 0;
    setGameState('PLAYING');
  }, [subject, schoolLevel]);

  const handleGateCollision = useCallback((laneIdx: number) => {
    const q = currentQuestionRef.current;
    if (!q || gameStateRef.current !== 'PLAYING' || wrongPausedRef.current) return;

    const chosenOption = q.options[laneIdx] || q.options[0];
    const isCorrect =
      chosenOption.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();

    setAttemptedCount(prev => prev + 1);

    if (isCorrect) {
      const nextStreak = streakRef.current + 1;
      const mult = nextStreak >= 9 ? 5 : nextStreak >= 6 ? 3 : nextStreak >= 3 ? 2 : 1;
      const pts = 20 * mult;
      if (nextStreak >= 3) {
        playCombo(nextStreak);
      } else {
        playCorrect();
      }
      setStreak(nextStreak);
      setBestStreak(prev => Math.max(prev, nextStreak));
      setCorrectCount(prev => prev + 1);
      setScore(prev => prev + pts);
      setHitBanner(`Gate Cleared! +${pts} pts (${mult}× streak)`);
      burstTimerRef.current = 0.75;
      boostSpeedRef.current = 0;
      gateZRef.current = GATE_SPAWN_Z;
      setQIndex(prev => prev + 1);
    } else {
      playWrong();
      setStreak(0);
      boostSpeedRef.current = 0;
      setHitBanner(null);
      setShields((prev) => Math.max(0, prev - 1));
      setMissedItems(prev => [
        ...prev,
        {
          id: q.id,
          gameId: 'starlight_flight_3d',
          subject: q.subject,
          topic: q.topic,
          prompt: q.questionText,
          userAnswer: chosenOption,
          correctAnswer: q.correctAnswer,
          explanation: q.stepByStepSolution || q.explanation,
          questionObj: q
        }
      ]);
      setWrongExplanation({ question: q, pickedOption: chosenOption });
    }
  }, []);

  useEffect(() => {
    resolveGateRef.current = handleGateCollision;
  }, [handleGateCollision]);

  // Countdown Timer (pauses during PAUSED or worked explanation review)
  useEffect(() => {
    if (gameState !== 'PLAYING' || wrongExplanation) return;
    const t = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(t);
          setGameState('ROUND_SUMMARY');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [gameState, wrongExplanation]);

  // Report completion once when GAME_OVER or ROUND_SUMMARY is reached
  useEffect(() => {
    if ((gameState === 'ROUND_SUMMARY' || gameState === 'GAME_OVER') && !reportedRef.current) {
      reportedRef.current = true;
      if (gameState === 'GAME_OVER') {
        playGameOver();
      } else {
        playRoundComplete();
      }
      const xpEarned = Math.max(25, Math.round(score * 0.5) + correctCount * 10);
      onCompleteRun({
        gameId: 'starlight_flight_3d',
        score,
        xpEarned,
        bestStreak,
        missedItems
      });
    }
  }, [gameState, score, correctCount, bestStreak, missedItems, onCompleteRun]);

  // Keyboard steering + lock-in boost
  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (wrongPausedRef.current) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (shields <= 0) {
            setGameState('GAME_OVER');
          } else {
            setWrongExplanation(null);
            gateZRef.current = GATE_SPAWN_Z;
            setQIndex(prev => prev + 1);
          }
        }
        return;
      }

      const key = e.key.toLowerCase();
      if (key === 'arrowleft' || key === 'a') {
        e.preventDefault();
        setSelectedLane(prev => Math.max(0, prev - 1));
      } else if (key === 'arrowright' || key === 'd') {
        e.preventDefault();
        setSelectedLane(prev => Math.min(3, prev + 1));
      } else if (key === '1') {
        e.preventDefault();
        setSelectedLane(0);
        boostSpeedRef.current = 45;
      } else if (key === '2') {
        e.preventDefault();
        setSelectedLane(1);
        boostSpeedRef.current = 45;
      } else if (key === '3') {
        e.preventDefault();
        setSelectedLane(2);
        boostSpeedRef.current = 45;
      } else if (key === '4') {
        e.preventDefault();
        setSelectedLane(3);
        boostSpeedRef.current = 45;
      } else if (key === ' ' || key === 'arrowup' || key === 'w' || key === 'enter') {
        e.preventDefault();
        boostSpeedRef.current = 48;
      } else if (key === 'escape') {
        e.preventDefault();
        setGameState('PAUSED');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameState, shields]);

  // Mount & manage the Three.js WebGL scene once per active viewport mount
  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || 900;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();
    const fogColor = 0x090f26;
    scene.background = new THREE.Color(fogColor);
    scene.fog = new THREE.FogExp2(fogColor, 0.017);

    const camera = new THREE.PerspectiveCamera(58, width / height, 0.1, 140);
    camera.position.set(0, 4.2, 10.8);
    camera.lookAt(0, 1.4, -14);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance'
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // Studio Environment Reflection (mandatory for metallic hull & glass canopy)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Three-point warm/cool studio lighting
    const hemi = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.0);
    keyLight.position.set(12, 20, 14);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.left = -16;
    keyLight.shadow.camera.right = 16;
    keyLight.shadow.camera.top = 16;
    keyLight.shadow.camera.bottom = -16;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.1);
    rimLight.position.set(-10, 8, -22);
    scene.add(rimLight);

    // Procedural Canyon Runway Floor
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const runwayTex = createRunwayGridTexture(maxAniso);
    const runwayMat = new THREE.MeshStandardMaterial({
      map: runwayTex,
      roughness: 0.65,
      metalness: 0.25,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1
    });
    const runwayMesh = new THREE.Mesh(new THREE.PlaneGeometry(36, 160), runwayMat);
    runwayMesh.rotation.x = -Math.PI / 2;
    runwayMesh.position.set(0, 0, -52);
    runwayMesh.receiveShadow = !isSoftwareGl;
    scene.add(runwayMesh);

    // Instanced Canyon Crystal Spires along outer perimeter (no empty void box)
    const pillarCount = 44;
    const spireGeo = new THREE.ConeGeometry(1.1, 6.5, 6);
    spireGeo.translate(0, 3.25, 0);
    const spireMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.45,
      metalness: 0.35
    });
    const spireInstanced = new THREE.InstancedMesh(spireGeo, spireMat, pillarCount);
    spireInstanced.frustumCulled = false;

    const spirePositions: Array<{ x: number; z: number; scaleY: number; scaleXZ: number }> = [];
    for (let i = 0; i < pillarCount; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const idxPair = Math.floor(i / 2);
      const x = side * (12.5 + (idxPair % 3) * 2.4);
      const z = 8 - idxPair * 5.8;
      const scaleY = 0.75 + ((idxPair * 37) % 10) * 0.09;
      const scaleXZ = 0.85 + ((idxPair * 19) % 5) * 0.08;
      spirePositions.push({ x, z, scaleY, scaleXZ });

      _dummyPos.set(x, 0, z);
      _dummyQuat.identity();
      _dummyScale.set(scaleXZ, scaleY, scaleXZ);
      _dummyMatrix.compose(_dummyPos, _dummyQuat, _dummyScale);
      spireInstanced.setMatrixAt(i, _dummyMatrix);

      _dummyColor.setHex(idxPair % 2 === 0 ? 0x1e3a8a : 0x312e81);
      spireInstanced.setColorAt(i, _dummyColor);
    }
    spireInstanced.instanceMatrix.needsUpdate = true;
    if (spireInstanced.instanceColor) spireInstanced.instanceColor.needsUpdate = true;
    spireInstanced.computeBoundingSphere();
    scene.add(spireInstanced);

    // Instanced Starfield Dome
    const starCount = 120;
    const starGeo = new THREE.OctahedronGeometry(0.14, 0);
    const starMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
    const starInstanced = new THREE.InstancedMesh(starGeo, starMat, starCount);
    starInstanced.frustumCulled = false;
    for (let i = 0; i < starCount; i++) {
      const angle = ((i * 137.5) % 360) * (Math.PI / 180);
      const spreadX = Math.cos(angle) * (12 + (i % 18) * 1.4);
      const spreadY = 6 + (i % 14) * 1.6;
      const spreadZ = -10 - (i % 24) * 4.5;
      const s = 0.6 + (i % 4) * 0.3;
      _dummyPos.set(spreadX, spreadY, spreadZ);
      _dummyQuat.identity();
      _dummyScale.set(s, s, s);
      _dummyMatrix.compose(_dummyPos, _dummyQuat, _dummyScale);
      starInstanced.setMatrixAt(i, _dummyMatrix);
    }
    starInstanced.instanceMatrix.needsUpdate = true;
    starInstanced.computeBoundingSphere();
    scene.add(starInstanced);

    // Player Composite Starcraft + Grounded Contact Shadow
    const { craft, thrusterGlows } = buildStarcraftModel(isSoftwareGl);
    craft.position.set(LANE_X_POSITIONS[1], 0.55, CRAFT_Z);
    scene.add(craft);

    const shadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 3.6),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0.55,
        depthWrite: false
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(LANE_X_POSITIONS[1], 0.03, CRAFT_Z);
    scene.add(shadowPlane);

    // 4 Illuminated 3D Answer Gates
    const { rowGroup: gatesRowGroup, gates } = buildGateRow(maxAniso, isSoftwareGl);
    gatesRowGroup.position.set(0, 0, GATE_SPAWN_Z);
    scene.add(gatesRowGroup);

    // Burst Celebration Particles (InstancedMesh)
    const burstCount = 24;
    const burstGeo = new THREE.OctahedronGeometry(0.16, 0);
    const burstMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
    const burstMesh = new THREE.InstancedMesh(burstGeo, burstMat, burstCount);
    burstMesh.visible = false;
    burstMesh.frustumCulled = false;
    scene.add(burstMesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting on 3D Gate Hit Proxies (Layer 1)
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointerNdc = new THREE.Vector2();
    const clickableProxies = gates.map((g: GateObject3D) => g.hitProxy);

    const handleCanvasPointer = (clientX: number, clientY: number) => {
      if (gameStateRef.current !== 'PLAYING' || wrongPausedRef.current) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(clickableProxies, false);
      if (hits.length > 0) {
        const hitLane = hits[0].object.userData.laneIndex as number;
        if (selectedLaneRef.current === hitLane) {
          boostSpeedRef.current = 48;
        } else {
          setSelectedLane(hitLane);
        }
      }
    };

    const onClickCanvas = (e: MouseEvent) => handleCanvasPointer(e.clientX, e.clientY);
    const onTouchCanvas = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        handleCanvasPointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    renderer.domElement.addEventListener('click', onClickCanvas);
    renderer.domElement.addEventListener('touchstart', onTouchCanvas, { passive: true });

    // ResizeObserver for crisp layout
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 900;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObs = new ResizeObserver(handleResize);
    resizeObs.observe(container);

    // Loop with Software-WebGL afterDraw pacing
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const rawDelta = clock.getDelta();
      const delta = Math.min(rawDelta, 0.1);
      const elapsed = clock.elapsedTime;

      const isActiveFlight =
        gameStateRef.current === 'PLAYING' && !wrongPausedRef.current;

      // Target craft lane position & smooth banking
      const targetX = LANE_X_POSITIONS[selectedLaneRef.current] ?? 0;
      const prevX = craft.position.x;
      craft.position.x = THREE.MathUtils.damp(craft.position.x, targetX, 9.5, delta);
      craft.position.y = 0.56 + Math.sin(elapsed * 3.4) * 0.08;
      const vx = (craft.position.x - prevX) / Math.max(delta, 0.001);
      const targetBank = THREE.MathUtils.clamp(-vx * 0.032, -0.42, 0.42);
      craft.rotation.z = THREE.MathUtils.damp(craft.rotation.z, targetBank, 10, delta);

      shadowPlane.position.x = craft.position.x;

      // Subtle chase cam follow + boost FOV widening
      camera.position.x = THREE.MathUtils.damp(
        camera.position.x,
        craft.position.x * 0.42,
        6,
        delta
      );
      const targetFov = boostSpeedRef.current > 10 ? 66 : 58;
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = THREE.MathUtils.damp(camera.fov, targetFov, 7, delta);
        camera.updateProjectionMatrix();
      }

      // Highlight selected lane gate gently
      gates.forEach((g) => {
        const isSel = g.laneIndex === selectedLaneRef.current;
        g.frameMat.emissiveIntensity = THREE.MathUtils.damp(
          g.frameMat.emissiveIntensity,
          isSel ? 1.4 : 0.45,
          10,
          delta
        );
        g.portalMat.opacity = THREE.MathUtils.damp(
          g.portalMat.opacity,
          isSel ? 0.42 : 0.2,
          10,
          delta
        );
      });

      // Thruster pulse
      const glowScale = 1 + Math.sin(elapsed * 12) * 0.12;
      thrusterGlows.forEach((mesh) => mesh.scale.setScalar(glowScale));

      if (isActiveFlight) {
        const baseSpeed = 9.5 + Math.min(streakRef.current, 10) * 0.55;
        const totalSpeed = baseSpeed + boostSpeedRef.current;
        boostSpeedRef.current = THREE.MathUtils.damp(boostSpeedRef.current, 0, 2.5, delta);

        // Scroll runway texture forward
        runwayTex.offset.y -= totalSpeed * delta * 0.15;

        // Move canyon spires cleanly toward viewer & loop
        for (let i = 0; i < pillarCount; i++) {
          const sp = spirePositions[i];
          sp.z += totalSpeed * delta * 0.7;
          if (sp.z > 14) sp.z -= 128;
          _dummyPos.set(sp.x, 0, sp.z);
          _dummyQuat.identity();
          _dummyScale.set(sp.scaleXZ, sp.scaleY, sp.scaleXZ);
          _dummyMatrix.compose(_dummyPos, _dummyQuat, _dummyScale);
          spireInstanced.setMatrixAt(i, _dummyMatrix);
        }
        spireInstanced.instanceMatrix.needsUpdate = true;

        // Advance answer gates toward ship
        gateZRef.current += totalSpeed * delta;
        gatesRowGroup.position.z = gateZRef.current;

        if (gateZRef.current >= CRAFT_Z - 0.5) {
          resolveGateRef.current(selectedLaneRef.current);
        }
      } else {
        gatesRowGroup.position.z = gateZRef.current;
      }

      // Starburst particle feedback
      if (burstTimerRef.current > 0) {
        burstTimerRef.current = Math.max(0, burstTimerRef.current - delta);
        burstMesh.visible = true;
        const progress = 1 - burstTimerRef.current / 0.75;
        for (let i = 0; i < burstCount; i++) {
          const theta = (i / burstCount) * Math.PI * 2;
          const rad = progress * 5.2;
          _dummyPos.set(
            craft.position.x + Math.cos(theta) * rad,
            1.1 + Math.sin(theta * 2) * rad * 0.45,
            CRAFT_Z - 1.0
          );
          _dummyQuat.identity();
          const sc = Math.max(0.01, 1 - progress);
          _dummyScale.set(sc, sc, sc);
          _dummyMatrix.compose(_dummyPos, _dummyQuat, _dummyScale);
          burstMesh.setMatrixAt(i, _dummyMatrix);
        }
        burstMesh.instanceMatrix.needsUpdate = true;
      } else {
        burstMesh.visible = false;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObs.disconnect();
      renderer.domElement.removeEventListener('click', onClickCanvas);
      renderer.domElement.removeEventListener('touchstart', onTouchCanvas);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry?.dispose();
          if (Array.isArray(m.material)) {
            m.material.forEach(mat => mat.dispose());
          } else {
            m.material?.dispose();
          }
        }
      });
      runwayTex.dispose();
      shadowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, [gameState]);

  const multiplier = streak >= 9 ? 5 : streak >= 6 ? 3 : streak >= 3 ? 2 : 1;

  if (gameState === 'TITLE_MENU') {
    const subjectChoices: ArcadeSubjectFilter[] = [
      'All',
      'Mathematics',
      'English',
      'Verbal Reasoning',
      'Chemistry',
      'Physics'
    ];
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className={`w-12 h-12 rounded-xl ${meta.accentBg} ${meta.accentText} flex items-center justify-center shrink-0`}>
              <Rocket className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                {meta.subtitle} · 3D WebGL
              </p>
              <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100">
                {meta.title}
              </h2>
            </div>
          </div>
          <div className="text-xs font-bold text-slate-600 dark:text-slate-300 tabular-nums">
            Personal Best: <span className="text-blue-900 dark:text-blue-300 font-black">{highScore}</span> pts
          </div>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {meta.tagline}
        </p>

        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Select Flight Track ({schoolLevel})
          </div>
          <div className="flex flex-wrap gap-2">
            {subjectChoices.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSubject(s)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  subject === s
                    ? 'bg-indigo-700 dark:bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {s === 'All' ? 'All Subjects Mix' : s}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Flight Controls &amp; Rules
          </div>
          <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
            {meta.howToPlay.map((rule, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="font-black text-indigo-700 dark:text-indigo-400 tabular-nums">{i + 1}.</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            id="launch-3d-flight-btn"
            onClick={startNewFlight}
            className="min-h-[44px] px-6 py-3 rounded-xl bg-indigo-700 dark:bg-indigo-600 hover:bg-indigo-800 text-white font-bold text-sm flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Launch 3D Flight</span>
          </button>
          <button
            type="button"
            onClick={onExit}
            className="min-h-[44px] px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-sm flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Arcade Hub</span>
          </button>
        </div>
      </div>
    );
  }

  if (gameState === 'ROUND_SUMMARY' || gameState === 'GAME_OVER') {
    const xpEarned = Math.max(25, Math.round(score * 0.5) + correctCount * 10);
    return (
      <ArcadeResultCard
        title={meta.title}
        outcomeLabel={gameState === 'GAME_OVER' ? 'Shields Depleted' : 'Starlight Run Complete'}
        score={score}
        xpEarned={xpEarned}
        correctCount={correctCount}
        totalAttempted={attemptedCount}
        bestStreak={bestStreak}
        isNewHighScore={score > highScore && score > 0}
        missedItems={missedItems}
        onPlayAgain={startNewFlight}
        onExitToHub={onExit}
        onPracticeMissedQuestions={onPracticeMissedQuestions}
      />
    );
  }

  // PLAYING or PAUSED 3D ARENA VIEWPORT
  return (
    <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-lg select-none">
      {/* Isolated WebGL Mount Container (never mixes backdrop-blur overlays) */}
      <div
        ref={canvasMountRef}
        className="w-full h-[540px] sm:h-[600px] relative z-0"
        aria-label="3D Starlight Gate Flight viewport"
      />

      {contextLost && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950 text-white p-6 text-center space-y-3">
          <p className="text-base font-bold">3D Graphics context paused on this device.</p>
          <button
            type="button"
            onClick={() => setGameState('TITLE_MENU')}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-xs font-bold cursor-pointer"
          >
            Return to Setup
          </button>
        </div>
      )}

      {/* Top HUD & Question Prompt (solid/rgba dark backing, no backdrop-blur) */}
      <div className="absolute top-3 left-3 right-3 z-10 flex flex-col gap-2.5 pointer-events-none">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-950/90 border border-slate-800 rounded-xl px-4 py-2.5 text-white pointer-events-auto">
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-bold tabular-nums">
            <div className={`flex items-center gap-1.5 ${timeLeft <= 15 ? 'text-rose-400' : 'text-amber-300'}`}>
              <Clock className="w-4 h-4" />
              <span>{timeLeft}s</span>
            </div>
            <div className="flex items-center gap-1 text-rose-400">
              {Array.from({ length: MAX_SHIELDS }).map((_, idx) => (
                <Heart
                  key={idx}
                  className={`w-4 h-4 ${idx < shields ? 'fill-rose-500 text-rose-500' : 'text-slate-600'}`}
                />
              ))}
              <span className="ml-1">Shields: {shields}/{MAX_SHIELDS}</span>
            </div>
            <div>
              Score: <span className="text-amber-300 font-black">{score}</span>
            </div>
            <div className="flex items-center gap-1 text-emerald-300">
              <Flame className="w-4 h-4" />
              <span>{streak} streak ({multiplier}×)</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setGameState(gameState === 'PAUSED' ? 'PLAYING' : 'PAUSED')}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              {gameState === 'PAUSED' ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{gameState === 'PAUSED' ? 'Resume' : 'Pause'}</span>
            </button>
            <button
              type="button"
              onClick={() => setGameState('TITLE_MENU')}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
            >
              Exit
            </button>
          </div>
        </div>

        {/* Live Question Prompt Strip */}
        {currentQuestion && !wrongExplanation && gameState === 'PLAYING' && (
          <div className="mx-auto max-w-3xl w-full bg-slate-950/90 border border-indigo-500/40 rounded-xl px-4 py-3 text-center pointer-events-auto">
            <div className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-wider text-sky-300 mb-1">
              <span>{currentQuestion.subject} · {currentQuestion.topic}</span>
              {hitBanner && <span className="text-emerald-300">· {hitBanner}</span>}
            </div>
            <p className="text-sm sm:text-base font-extrabold text-white leading-snug">
              {currentQuestion.questionText}
            </p>
          </div>
        )}
      </div>

      {/* Pause Overlay */}
      {gameState === 'PAUSED' && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/85 p-6">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-sm w-full text-center space-y-4 text-white">
            <h3 className="text-xl font-black">Flight Paused</h3>
            <p className="text-xs text-slate-300 tabular-nums">
              {timeLeft}s remaining · Score: {score}
            </p>
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => setGameState('PLAYING')}
                className="min-h-[44px] w-full rounded-xl bg-indigo-600 hover:bg-indigo-500 font-bold text-sm cursor-pointer"
              >
                Resume Flight
              </button>
              <button
                type="button"
                onClick={startNewFlight}
                className="min-h-[44px] w-full rounded-xl bg-slate-800 hover:bg-slate-700 font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Restart Run</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Worked Explanation Drawer on Wrong Gate */}
      {wrongExplanation && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/85 p-4">
          <div className="bg-slate-900 border border-amber-500/60 rounded-2xl p-5 sm:p-6 max-w-xl w-full space-y-3 text-white">
            <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Shield Hit · Worked Explanation
            </div>
            <p className="text-sm font-bold text-white">
              {wrongExplanation.question.questionText}
            </p>
            <div className="text-xs text-emerald-300 font-bold">
              Correct Gate: {wrongExplanation.question.correctAnswer}
            </div>
            <p className="text-xs text-slate-200 leading-relaxed whitespace-pre-line bg-slate-950/70 p-3.5 rounded-xl border border-slate-800">
              {wrongExplanation.question.stepByStepSolution ||
                wrongExplanation.question.explanation}
            </p>
            <button
              type="button"
              onClick={() => {
                if (shields <= 0) {
                  setGameState('GAME_OVER');
                } else {
                  setWrongExplanation(null);
                  gateZRef.current = GATE_SPAWN_Z;
                  setQIndex(prev => prev + 1);
                }
              }}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{shields > 0 ? 'Continue Flight' : 'View Flight Summary'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Unified Bottom Answer Gate Dock (compact, non-occluding center) */}
      {currentQuestion && !wrongExplanation && gameState === 'PLAYING' && (
        <div className="absolute bottom-3 left-3 right-3 z-10 max-w-4xl mx-auto space-y-2">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {currentQuestion.options.map((opt, idx) => {
              const letter = ['A', 'B', 'C', 'D'][idx];
              const isSelected = selectedLane === idx;
              return (
                <button
                  key={`${currentQuestion.id}-lane-${idx}`}
                  type="button"
                  onClick={() => {
                    if (selectedLane === idx) {
                      boostSpeedRef.current = 48;
                    } else {
                      playClick();
                      setSelectedLane(idx);
                    }
                  }}
                  className={`min-h-[50px] px-3 py-2 rounded-xl border-2 text-left transition-colors cursor-pointer flex items-center gap-2.5 ${
                    isSelected
                      ? 'bg-indigo-700 border-amber-400 text-white'
                      : 'bg-slate-950/90 border-slate-700 text-slate-200 hover:border-sky-400'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-200'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="text-xs font-bold leading-tight line-clamp-2">
                    {opt}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-300 px-1">
            <span>Steer: Arrow keys / A-D / Tap Gate · Tap selected lane again (or Space/Enter) to lock in faster</span>
            <button
              type="button"
              onClick={() => {
                boostSpeedRef.current = 48;
              }}
              className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-extrabold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Zap className="w-3 h-3" />
              <span>Boost Now</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
