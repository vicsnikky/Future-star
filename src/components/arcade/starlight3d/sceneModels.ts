import * as THREE from 'three';

export const LANE_X_POSITIONS = [-5.4, -1.8, 1.8, 5.4] as const;

export function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function createRunwayGridTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#090f26';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle deep slate grid lines
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
    ctx.lineWidth = 2;
    for (let x = 0; x <= 512; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }
    for (let y = 0; y <= 512; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    // Center glowing lane dividers
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
    ctx.lineWidth = 3;
    [128, 256, 384].forEach((x) => {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 24);
  tex.anisotropy = Math.min(8, Math.max(1, maxAnisotropy));
  return tex;
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    grad.addColorStop(0, 'rgba(2, 6, 23, 0.72)');
    grad.addColorStop(0.55, 'rgba(2, 6, 23, 0.28)');
    grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createGateBadgeTexture(letter: string, accentHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 240, 112);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '900 72px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(letter, 128, 66);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Builds a composite 8-part procedural 3D starcraft centered laterally with bottom-center contact shadow.
 */
export function buildStarcraftModel(isSoftwareGl: boolean): {
  craft: THREE.Group;
  thrusterGlows: THREE.Mesh[];
} {
  const craft = new THREE.Group();
  const thrusterGlows: THREE.Mesh[] = [];

  // 1. Primary hull (beveled extruded profile)
  const hullMat = new THREE.MeshPhysicalMaterial({
    color: 0xe2e8f0,
    metalness: 0.75,
    roughness: 0.22,
    clearcoat: 0.85,
    clearcoatRoughness: 0.15
  });

  const hullShape = new THREE.Shape();
  hullShape.moveTo(0, -1.3);
  hullShape.lineTo(0.45, -0.4);
  hullShape.lineTo(0.32, 0.95);
  hullShape.lineTo(-0.32, 0.95);
  hullShape.lineTo(-0.45, -0.4);
  hullShape.closePath();

  const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
    depth: 0.34,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 2
  });
  hullGeo.rotateX(Math.PI / 2);
  hullGeo.translate(0, 0.45, 0);
  const hullMesh = new THREE.Mesh(hullGeo, hullMat);
  hullMesh.castShadow = !isSoftwareGl;
  craft.add(hullMesh);

  // 2. Nose cone
  const noseMat = new THREE.MeshStandardMaterial({
    color: 0x1e3a8a,
    metalness: 0.55,
    roughness: 0.32
  });
  const noseGeo = new THREE.ConeGeometry(0.3, 0.9, 12);
  noseGeo.rotateX(-Math.PI / 2);
  const noseMesh = new THREE.Mesh(noseGeo, noseMat);
  noseMesh.position.set(0, 0.34, -1.6);
  noseMesh.castShadow = !isSoftwareGl;
  craft.add(noseMesh);

  // 3. Swept Delta Wings (left & right)
  const wingMat = new THREE.MeshStandardMaterial({
    color: 0x3b82f6,
    metalness: 0.4,
    roughness: 0.42
  });
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, -0.2);
  wingShape.lineTo(1.35, 0.55);
  wingShape.lineTo(1.2, 0.85);
  wingShape.lineTo(0, 0.55);
  wingShape.closePath();
  const rightWingGeo = new THREE.ExtrudeGeometry(wingShape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 1
  });
  rightWingGeo.rotateX(Math.PI / 2);
  const rightWing = new THREE.Mesh(rightWingGeo, wingMat);
  rightWing.position.set(0.28, 0.28, 0.1);
  rightWing.castShadow = !isSoftwareGl;
  craft.add(rightWing);

  const leftWing = rightWing.clone();
  leftWing.scale.x = -1;
  leftWing.position.set(-0.28, 0.28, 0.1);
  craft.add(leftWing);

  // 4. Cockpit Canopy (optical glass)
  const canopyMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    metalness: 0.1,
    roughness: 0.08,
    transmission: isSoftwareGl ? 0 : 0.72,
    transparent: true,
    opacity: isSoftwareGl ? 0.58 : 0.92,
    ior: 1.5,
    clearcoat: 1.0
  });
  const canopyGeo = new THREE.SphereGeometry(0.27, 16, 12);
  canopyGeo.scale(0.95, 0.72, 1.85);
  const canopyMesh = new THREE.Mesh(canopyGeo, canopyMat);
  canopyMesh.position.set(0, 0.52, -0.28);
  craft.add(canopyMesh);

  // 5. Dorsal Tail Fin
  const finMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    metalness: 0.35,
    roughness: 0.38
  });
  const finGeo = new THREE.BoxGeometry(0.08, 0.45, 0.65);
  const finMesh = new THREE.Mesh(finGeo, finMat);
  finMesh.position.set(0, 0.62, 0.62);
  finMesh.rotation.x = -0.22;
  craft.add(finMesh);

  // 6 & 7. Twin Thruster Pods + Glowing Ion Rings
  const podMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.85,
    roughness: 0.28
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x06b6d4,
    emissiveIntensity: 2.2,
    roughness: 0.2
  });

  [-0.36, 0.36].forEach((offsetX) => {
    const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.65, 12), podMat);
    pod.rotation.x = Math.PI / 2;
    pod.position.set(offsetX, 0.32, 0.82);
    craft.add(pod);

    const glow = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.035, 8, 16), glowMat);
    glow.position.set(offsetX, 0.32, 1.16);
    craft.add(glow);
    thrusterGlows.push(glow);
  });

  // 8. Wingtip Accent Beacons
  const beaconMatL = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 1.5
  });
  const beaconMatR = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.5
  });
  const beaconGeo = new THREE.SphereGeometry(0.075, 10, 8);
  const bL = new THREE.Mesh(beaconGeo, beaconMatL);
  bL.position.set(-1.55, 0.26, 0.72);
  craft.add(bL);
  const bR = new THREE.Mesh(beaconGeo, beaconMatR);
  bR.position.set(1.55, 0.26, 0.72);
  craft.add(bR);

  return { craft, thrusterGlows };
}

export interface GateObject3D {
  laneIndex: number;
  group: THREE.Group;
  hitProxy: THREE.Mesh;
  portalMesh: THREE.Mesh;
  frameMat: THREE.MeshStandardMaterial;
  portalMat: THREE.MeshStandardMaterial;
}

const GATE_COLORS = [0x38bdf8, 0x34d399, 0xfbbf24, 0xc084fc];
const GATE_HEX_STRS = ['#38bdf8', '#34d399', '#fbbf24', '#c084fc'];
const GATE_LETTERS = ['A', 'B', 'C', 'D'];

export function buildGateRow(maxAnisotropy: number, isSoftwareGl: boolean): {
  rowGroup: THREE.Group;
  gates: GateObject3D[];
} {
  const rowGroup = new THREE.Group();
  const gates: GateObject3D[] = [];

  const pillarGeo = new THREE.BoxGeometry(0.24, 2.8, 0.24);
  const topBarGeo = new THREE.BoxGeometry(2.85, 0.28, 0.28);
  const portalGeo = new THREE.PlaneGeometry(2.35, 2.55);
  const badgeGeo = new THREE.PlaneGeometry(1.15, 0.58);
  const proxyGeo = new THREE.BoxGeometry(2.9, 3.0, 0.9);
  const proxyMat = new THREE.MeshBasicMaterial({ visible: false });

  LANE_X_POSITIONS.forEach((laneX, idx) => {
    const gateGroup = new THREE.Group();
    gateGroup.position.set(laneX, 0, 0);

    const frameMat = new THREE.MeshStandardMaterial({
      color: GATE_COLORS[idx],
      emissive: GATE_COLORS[idx],
      emissiveIntensity: 0.45,
      metalness: 0.65,
      roughness: 0.28
    });

    const leftPillar = new THREE.Mesh(pillarGeo, frameMat);
    leftPillar.position.set(-1.3, 1.4, 0);
    leftPillar.castShadow = !isSoftwareGl;
    gateGroup.add(leftPillar);

    const rightPillar = new THREE.Mesh(pillarGeo, frameMat);
    rightPillar.position.set(1.3, 1.4, 0);
    rightPillar.castShadow = !isSoftwareGl;
    gateGroup.add(rightPillar);

    const topBar = new THREE.Mesh(topBarGeo, frameMat);
    topBar.position.set(0, 2.85, 0);
    gateGroup.add(topBar);

    const portalMat = new THREE.MeshStandardMaterial({
      color: GATE_COLORS[idx],
      emissive: GATE_COLORS[idx],
      emissiveIntensity: 0.32,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const portalMesh = new THREE.Mesh(portalGeo, portalMat);
    portalMesh.position.set(0, 1.38, 0);
    portalMesh.renderOrder = 2;
    gateGroup.add(portalMesh);

    const badgeTex = createGateBadgeTexture(GATE_LETTERS[idx], GATE_HEX_STRS[idx]);
    badgeTex.anisotropy = Math.min(8, Math.max(1, maxAnisotropy));
    const badgeMat = new THREE.MeshStandardMaterial({
      map: badgeTex,
      emissive: 0xffffff,
      emissiveMap: badgeTex,
      emissiveIntensity: 0.75,
      roughness: 0.35
    });
    const badgePlane = new THREE.Mesh(badgeGeo, badgeMat);
    badgePlane.position.set(0, 3.28, 0.16);
    gateGroup.add(badgePlane);

    const hitProxy = new THREE.Mesh(proxyGeo, proxyMat);
    hitProxy.position.set(0, 1.5, 0);
    hitProxy.userData.laneIndex = idx;
    hitProxy.layers.set(1);
    gateGroup.add(hitProxy);

    rowGroup.add(gateGroup);
    gates.push({
      laneIndex: idx,
      group: gateGroup,
      hitProxy,
      portalMesh,
      frameMat,
      portalMat
    });
  });

  return { rowGroup, gates };
}
