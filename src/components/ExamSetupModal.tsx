import React, { useState, useEffect } from 'react';
import { Play, Clock, AlertCircle, User, Mail, ShieldAlert } from 'lucide-react';
import { ExamMode } from '../types';

export interface EducationStageChoice {
  id: string;
  label: string;
  desc: string;
}

export const EDUCATION_LEVEL_CHOICES: EducationStageChoice[] = [
  { id: 'Primary (Ages 4–11)', label: 'Early Years & Primary', desc: 'Ages 4–11 • EYFS, KS1, KS2 SATs & 11+' },
  { id: 'Key Stage 3 (Ages 11–14)', label: 'Secondary KS3', desc: 'Ages 11–14 • Years 7–9 Foundation' },
  { id: 'GCSE & High School (Ages 14–16)', label: 'GCSE & High School', desc: 'Ages 14–16 • AQA, Edexcel, OCR & IGCSE' },
  { id: 'Sixth Form & A-Levels (Ages 16–18)', label: 'Sixth Form & A-Levels', desc: 'Ages 16–18 • Advanced Pure, Applied & STEP' },
  { id: 'Higher Ed & Adult Learning (18+)', label: 'Higher Ed & Adult (18+)', desc: 'University Bridging, Functional Skills & GMAT' },
  { id: 'All Levels (Mixed Progression)', label: 'All Levels Combined', desc: 'Adaptive Cross-Stage Assessment' }
];

interface ExamSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultName: string;
  defaultSubject: ExamMode;
  defaultEmail?: string;
  isUserLoggedIn?: boolean;
  defaultLevel?: string;
  onStartExam: (
    candidateName: string,
    subject: ExamMode,
    candidateEmail?: string,
    schoolLevel?: string,
    questionCount?: number
  ) => void;
}

export const ExamSetupModal: React.FC<ExamSetupModalProps> = ({
  isOpen,
  onClose,
  defaultName,
  defaultSubject,
  defaultEmail = '',
  isUserLoggedIn = false,
  defaultLevel = 'All Levels (Mixed Progression)',
  onStartExam,
}) => {
  const [candidateName, setCandidateName] = useState(defaultName || '');
  const [candidateEmail, setCandidateEmail] = useState(defaultEmail || '');
  const [subject, setSubject] = useState<ExamMode>(defaultSubject || 'Mathematics');
  const [selectedLevel, setSelectedLevel] = useState<string>(defaultLevel);
  const [examLength, setExamLength] = useState<'quick' | 'standard' | 'full'>(
    defaultSubject === 'Mixed' ? 'full' : 'standard'
  );
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setCandidateName(defaultName || '');
      setCandidateEmail(defaultEmail || '');
      setSubject(defaultSubject || 'Mathematics');
      setSelectedLevel(defaultLevel || 'All Levels (Mixed Progression)');
      setExamLength(defaultSubject === 'Mixed' ? 'full' : 'standard');
      setError('');
    }
  }, [isOpen, defaultSubject, defaultLevel, defaultName, defaultEmail]);

  if (!isOpen) return null;

  const targetCount =
    examLength === 'quick'
      ? 15
      : subject === 'Mixed' && examLength === 'full'
      ? 150
      : 50;

  const durationMinutes =
    examLength === 'quick'
      ? 15
      : subject === 'Mixed' && examLength === 'full'
      ? 90
      : 40;

  const handleSubjectChange = (mode: ExamMode) => {
    setSubject(mode);
    if (mode === 'Mixed') {
      setExamLength('full');
    } else if (examLength === 'full') {
      setExamLength('standard');
    }
  };

  const handleStart = () => {
    if (!candidateName.trim()) {
      setError('Please enter your name before starting the assessment.');
      return;
    }
    setError('');
    onStartExam(
      candidateName.trim(),
      subject,
      candidateEmail.trim() || undefined,
      selectedLevel,
      targetCount
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto">
      <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-blue-950 text-white p-5 sm:p-6 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src="https://i.ibb.co/9mXgHJMv/logo1.jpg"
                alt="FUTURE STARS Logo"
                className="w-8 h-8 rounded-lg object-contain bg-white shadow-xs border border-blue-800"
                referrerPolicy="no-referrer"
              />
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-300">
                FUTURE STARS • All-Ages Assessment Engine
              </span>
            </div>
            <button
              onClick={onClose}
              className="text-blue-200 hover:text-white text-lg font-bold p-1 rounded-lg hover:bg-blue-900/50 cursor-pointer"
              aria-label="Close modal"
            >
              ✕
            </button>
          </div>
          <h2 className="text-xl sm:text-2xl font-black mt-2">Configure & Start Assessment</h2>
          <p className="text-xs sm:text-sm text-blue-200 mt-1">
            Tailored for Primary, Secondary, GCSE, A-Level, University & Adult learners worldwide.
          </p>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto flex-1">
          {error && (
            <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Education Level Selector (6 Options) */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
              Select Age Bracket & Education Level
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {EDUCATION_LEVEL_CHOICES.map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setSelectedLevel(lvl.id)}
                  className={`p-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                    selectedLevel === lvl.id
                      ? 'border-blue-900 dark:border-blue-500 bg-blue-50/80 dark:bg-blue-950/60 ring-2 ring-blue-900/20 text-blue-950 dark:text-blue-200 font-bold'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                  }`}
                >
                  <div className="font-bold">{lvl.label}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 font-normal mt-0.5">{lvl.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {!isUserLoggedIn && (
            <div className="p-3.5 rounded-xl bg-blue-50/90 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900/60 text-xs text-blue-900 dark:text-blue-200 flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Practicing As Guest Learner:</span>
                <p className="mt-0.5 text-blue-800 dark:text-blue-300 leading-relaxed">
                  Create a free learner account anytime to save your multi-level score history, track topic analytics, and revisit mistaken questions.
                </p>
              </div>
            </div>
          )}

          {/* Learner Name Input */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-blue-900 dark:text-blue-400" />
              Learner Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id="exam-candidate-name-input"
              type="text"
              required
              placeholder="e.g. Jordan Taylor"
              value={candidateName}
              onChange={(e) => {
                setCandidateName(e.target.value);
                if (error) setError('');
              }}
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-medium focus:ring-2 focus:ring-blue-900 dark:focus:ring-blue-500 focus:outline-hidden"
            />
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Printed on your official FUTURE STARS performance summary and downloadable PDF certificate.
            </p>
          </div>

          {!isUserLoggedIn && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-blue-900 dark:text-blue-400" />
                Learner or Parent Email <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <input
                id="exam-candidate-email-input"
                type="email"
                placeholder="e.g. learner@example.com"
                value={candidateEmail}
                onChange={(e) => setCandidateEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-medium focus:ring-2 focus:ring-blue-900 dark:focus:ring-blue-500 focus:outline-hidden"
              />
            </div>
          )}

          {/* Subject Selection */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
              Select Subject Area
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(['Mathematics', 'English', 'Verbal Reasoning', 'Chemistry', 'Physics', 'Mixed'] as ExamMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => handleSubjectChange(mode)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    subject === mode
                      ? 'border-blue-900 dark:border-blue-500 bg-blue-50/80 dark:bg-blue-950/60 ring-2 ring-blue-900/20 dark:ring-blue-500/20'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-white dark:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-slate-900 dark:text-slate-100">
                      {mode === 'Mixed' ? 'Combined Multi-Subject' : mode}
                    </span>
                    {mode === 'Mixed' && (
                      <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300/60">
                        All 3 Core Subjects
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {mode === 'Mixed'
                      ? 'Maths + English + Logical/Verbal Reasoning combined'
                      : mode === 'Chemistry'
                      ? 'GCSE & AQA Chemistry (Atomic Structure, Quantitative, Organic & Analysis)'
                      : mode === 'Physics'
                      ? 'GCSE & AQA Physics (Energy, Electricity, Atomic, Forces, Waves & Space)'
                      : `Focused ${mode} assessment`}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Exam Length / Pace Mode */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
              Choose Practice Length
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setExamLength('quick')}
                className={`p-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                  examLength === 'quick'
                    ? 'border-blue-900 dark:border-blue-500 bg-blue-50/80 dark:bg-blue-950/60 ring-2 ring-blue-900/20 font-bold'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
                }`}
              >
                <div className="font-bold text-slate-900 dark:text-slate-100">Quick Check</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">15 Qs • 15 mins</div>
              </button>
              <button
                type="button"
                onClick={() => setExamLength('standard')}
                className={`p-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                  examLength === 'standard'
                    ? 'border-blue-900 dark:border-blue-500 bg-blue-50/80 dark:bg-blue-950/60 ring-2 ring-blue-900/20 font-bold'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
                }`}
              >
                <div className="font-bold text-slate-900 dark:text-slate-100">Standard Paper</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">50 Qs • 40 mins</div>
              </button>
              {subject === 'Mixed' && (
                <button
                  type="button"
                  onClick={() => setExamLength('full')}
                  className={`p-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer col-span-2 sm:col-span-1 ${
                    examLength === 'full'
                      ? 'border-blue-900 dark:border-blue-500 bg-blue-50/80 dark:bg-blue-950/60 ring-2 ring-blue-900/20 font-bold'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
                  }`}
                >
                  <div className="font-bold text-slate-900 dark:text-slate-100">Full Marathon Mock</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">150 Qs • 90 mins</div>
                </button>
              )}
            </div>
          </div>

          {/* Exam Rules Banner */}
          <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/50 text-amber-950 dark:text-amber-200 text-xs space-y-2">
            <div className="font-bold flex items-center gap-1.5 text-amber-900 dark:text-amber-300 text-sm">
              <Clock className="w-4 h-4 text-amber-800 dark:text-amber-400 shrink-0" />
              ASSESSMENT OVERVIEW:
            </div>
            <ul className="list-disc pl-5 space-y-1 text-amber-900/90 dark:text-amber-300/90 leading-relaxed">
              <li>
                Selected Level: <strong>{selectedLevel}</strong> • Subject: <strong>{subject}</strong>.
              </li>
              <li>
                Includes <strong>{targetCount} unique questions</strong> with <strong>{durationMinutes} minutes</strong> on the countdown timer.
              </li>
              {subject === 'Mixed' && examLength === 'full' && (
                <li>
                  Includes optional <strong>5-minute paused subject breaks</strong> after Question 50 and Question 100.
                </li>
              )}
              <li>Move freely between questions, flag items for review, and receive instant step-by-step solutions upon completion.</li>
            </ul>
          </div>
        </div>

        {/* Action Buttons Footer */}
        <div className="px-5 sm:px-6 py-3.5 sm:py-4 bg-slate-50 dark:bg-slate-900/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            id="confirm-start-exam-btn"
            type="button"
            onClick={handleStart}
            className="px-5 sm:px-6 py-2 rounded-lg bg-blue-900 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-sm font-bold flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
          >
            <Play className="w-4 h-4 fill-white" />
            Start Assessment Now
          </button>
        </div>
      </div>
    </div>
  );
};
