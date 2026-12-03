import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  HelpCircle,
  Moon,
  Sun,
  Keyboard,
  GraduationCap,
  Menu,
  X,
  MessageCircle,
  CheckCircle2,
  Award,
  Clock,
  BookOpen,
  FileText,
  Gamepad2
} from 'lucide-react';
import { ArcadeGameId, ExamMode } from '../types';
import { ARCADE_GAMES } from '../data/arcadeContent';
import { CurriculumLadderNavigator } from './CurriculumLadderNavigator';
import { CURRICULUM_STAGES } from '../data/curriculumStages';
import { ExamBoardHub } from './ExamBoardHub';
import { SchoolLevelPracticeModal, PracticeLevelType } from './SchoolLevelPracticeModal';

interface LandingPageProps {
  onStartPractising: (level?: string) => void;
  onLoginClick: () => void;
  onSelectSubject: (mode: ExamMode, level?: string) => void;
  isDarkMode?: boolean;
  onToggleDarkMode?: () => void;
  onOpenShortcuts?: () => void;
  onOpenArcade?: (gameId?: ArcadeGameId, level?: string) => void;
}

const TUTOR_WHATSAPP_LINK =
  'https://wa.me/2347062712735?text=Hello%20FUTURE%20STARS%2C%20I%20would%20like%20to%20inquire%20about%20one-on-one%20tutoring%20and%20personalised%20learning%20support.';

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartPractising,
  onLoginClick,
  onSelectSubject,
  isDarkMode = false,
  onToggleDarkMode,
  onOpenShortcuts,
  onOpenArcade,
}) => {
  const [selectedStageId, setSelectedStageId] = useState<string>('primary-education');
  const [subjectLevelFilter, setSubjectLevelFilter] = useState<string>('All Levels (Mixed Progression)');
  const [isCurriculumDropdownOpen, setIsCurriculumDropdownOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isDiagnosticModalOpen, setIsDiagnosticModalOpen] = useState<boolean>(false);
  const [diagnosticLevel, setDiagnosticLevel] = useState<PracticeLevelType>('GCSE');
  const [diagnosticAqaSetId, setDiagnosticAqaSetId] = useState<string | undefined>(undefined);

  const scrollToSection = (sectionId: string) => {
    setIsCurriculumDropdownOpen(false);
    setIsMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateToStage = (stageId: string) => {
    setSelectedStageId(stageId);
    scrollToSection('curriculum-ladder-section');
  };

  const handleOpenDiagnostic = (level: PracticeLevelType, setId?: string) => {
    setDiagnosticLevel(level);
    setDiagnosticAqaSetId(setId);
    setIsDiagnosticModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Navigation Header */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="https://i.ibb.co/9mXgHJMv/logo1.jpg"
              alt="FUTURE STARS Logo"
              className="w-10 h-10 rounded-xl object-contain bg-white shadow-xs border border-slate-200 dark:border-slate-700"
              referrerPolicy="no-referrer"
            />
            <div>
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-blue-950 dark:text-blue-100">FUTURE STARS</span>
              <span className="hidden sm:inline-block ml-2 text-xs font-semibold px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300">
                All Ages & Education Levels
              </span>
            </div>
          </div>

          {/* Quick Page Navigation Anchors */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-xs font-bold text-slate-600 dark:text-slate-400 relative">
            <div className="relative">
              <button
                id="header-curriculum-dropdown-btn"
                onClick={() => setIsCurriculumDropdownOpen(!isCurriculumDropdownOpen)}
                className="px-3 py-2 rounded-lg hover:text-blue-900 dark:hover:text-blue-300 hover:bg-blue-50/70 dark:hover:bg-blue-950/50 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <GraduationCap className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                <span>Learning Stages</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isCurriculumDropdownOpen ? 'rotate-180 text-blue-700' : ''}`} />
              </button>

              {isCurriculumDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-80 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span>All Education Levels</span>
                    <span className="text-[10px] lowercase text-blue-600 dark:text-blue-400">Ages 4 to Adult</span>
                  </div>
                  <div className="mt-1 space-y-1">
                    {CURRICULUM_STAGES.map((stage) => (
                      <button
                        key={stage.id}
                        id={`dropdown-stage-item-${stage.stageNumber}`}
                        onClick={() => handleNavigateToStage(stage.id)}
                        className={`w-full text-left p-2.5 rounded-xl text-xs transition-colors flex items-start gap-3 cursor-pointer ${
                          selectedStageId === stage.id
                            ? 'bg-blue-50 dark:bg-blue-950/80 text-blue-950 dark:text-blue-200 font-bold'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/80 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-300 flex items-center justify-center font-extrabold text-[10px] shrink-0 mt-0.5">
                          {stage.stageNumber}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-bold truncate text-slate-900 dark:text-slate-100">{stage.name}</span>
                            <span className="text-[10px] text-slate-500 shrink-0 font-medium">{stage.ageRange}</span>
                          </div>
                          <div className="text-[11px] text-blue-900 dark:text-blue-400 font-medium truncate mt-0.5">
                            {stage.ukStageName}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => scrollToSection('exam-board-hub-section')}
              className="px-3 py-2 rounded-lg hover:text-blue-900 dark:hover:text-blue-300 hover:bg-blue-50/70 dark:hover:bg-blue-950/50 transition-colors cursor-pointer text-indigo-700 dark:text-indigo-400 font-bold"
            >
              Exam Board Hub
            </button>
            <button
              onClick={() => scrollToSection('subjects-section')}
              className="px-3 py-2 rounded-lg hover:text-blue-900 dark:hover:text-blue-300 hover:bg-blue-50/70 dark:hover:bg-blue-950/50 transition-colors cursor-pointer"
            >
              Subjects
            </button>
            <button
              onClick={() => scrollToSection('mixed-exam-section')}
              className="px-3 py-2 rounded-lg hover:text-blue-900 dark:hover:text-blue-300 hover:bg-blue-50/70 dark:hover:bg-blue-950/50 transition-colors cursor-pointer"
            >
              Mixed Assessments
            </button>
            <button
              onClick={() => scrollToSection('arcade-section')}
              className="px-3 py-2 rounded-lg hover:text-blue-900 dark:hover:text-blue-300 hover:bg-blue-50/70 dark:hover:bg-blue-950/50 transition-colors cursor-pointer text-blue-900 dark:text-blue-300 font-bold flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>Play &amp; Learn</span>
            </button>
            <button
              onClick={() => scrollToSection('tutoring-section')}
              className="px-3 py-2 rounded-lg hover:text-emerald-700 dark:hover:text-emerald-300 hover:bg-emerald-50/70 dark:hover:bg-emerald-950/50 transition-colors cursor-pointer text-emerald-700 dark:text-emerald-400 font-bold whitespace-nowrap shrink-0"
            >
              1-on-1 Tutoring
            </button>
            <button
              onClick={() => scrollToSection('faqs-section')}
              className="px-3 py-2 rounded-lg hover:text-blue-900 dark:hover:text-blue-300 hover:bg-blue-50/70 dark:hover:bg-blue-950/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              FAQs
            </button>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              id="header-whatsapp-tutorial-btn"
              href={TUTOR_WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs hover:shadow-md transition-all cursor-pointer"
              title="Chat on WhatsApp for 1-on-1 Tutoring"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>1-on-1 Tutoring</span>
            </a>

            {onOpenShortcuts && (
              <button
                onClick={onOpenShortcuts}
                className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-blue-900 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium transition-colors cursor-pointer"
                title="Keyboard Shortcuts (?)"
              >
                <Keyboard className="w-3.5 h-3.5" />
                <span className="text-[11px] font-mono">?</span>
              </button>
            )}

            {onToggleDarkMode && (
              <button
                onClick={onToggleDarkMode}
                className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:text-blue-900 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
              </button>
            )}

            <button
              onClick={onLoginClick}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 transition-colors cursor-pointer"
            >
              Sign In
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3 animate-in fade-in slide-in-from-top-2">
            <a
              href={TUTOR_WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-xs transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>1-on-1 Tutoring via WhatsApp</span>
            </a>

            <div className="space-y-1 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="text-xs font-bold uppercase text-slate-400 px-2 py-1">Education Stages (Ages 4–18+)</div>
              {CURRICULUM_STAGES.map((st) => (
                <button
                  key={st.id}
                  onClick={() => handleNavigateToStage(st.id)}
                  className="w-full text-left py-2 px-3 rounded-lg text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between cursor-pointer"
                >
                  <span>Stage {st.stageNumber}: {st.name}</span>
                  <span className="text-[10px] text-slate-500">{st.ageRange}</span>
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-1 text-sm font-medium">
              <button
                onClick={() => scrollToSection('exam-board-hub-section')}
                className="text-left py-2 px-3 text-indigo-700 dark:text-indigo-400 font-bold cursor-pointer"
              >
                Exam Board Hub (AQA, Edexcel & Adult)
              </button>
              <button
                onClick={() => scrollToSection('subjects-section')}
                className="text-left py-2 px-3 text-slate-700 dark:text-slate-300 hover:text-blue-900 cursor-pointer"
              >
                Core Subjects Practice
              </button>
              <button
                onClick={() => scrollToSection('mixed-exam-section')}
                className="text-left py-2 px-3 text-slate-700 dark:text-slate-300 hover:text-blue-900 cursor-pointer"
              >
                Mixed Assessments
              </button>
              <button
                onClick={() => scrollToSection('arcade-section')}
                className="text-left py-2 px-3 text-blue-900 dark:text-blue-300 font-bold cursor-pointer flex items-center gap-2"
              >
                <Gamepad2 className="w-4 h-4" />
                <span>Play &amp; Learn Arcade</span>
              </button>
              <button
                onClick={() => scrollToSection('tutoring-section')}
                className="text-left py-2 px-3 text-emerald-700 dark:text-emerald-400 font-bold cursor-pointer"
              >
                1-on-1 Tutoring
              </button>
              <button
                onClick={() => scrollToSection('how-it-works-section')}
                className="text-left py-2 px-3 text-slate-700 dark:text-slate-300 hover:text-blue-900 cursor-pointer"
              >
                How It Works
              </button>
              <button
                onClick={() => scrollToSection('faqs-section')}
                className="text-left py-2 px-3 text-slate-700 dark:text-slate-300 hover:text-blue-900 cursor-pointer"
              >
                FAQs
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-14 lg:pt-16 lg:pb-18 bg-gradient-to-b from-blue-50/60 via-white to-slate-50 dark:from-slate-900/60 dark:via-slate-950 dark:to-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/90 dark:bg-blue-950 text-blue-900 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-5">
            <Sparkles className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
            Comprehensive Learning & Assessment • Ages 4 to Adult (18+)
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-slate-100 tracking-tight leading-[1.15]">
            Master Every Subject Across Every <span className="text-blue-900 dark:text-blue-400">Age & Education Level</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            From Early Years & Primary foundations through KS3, GCSEs, A-Levels, and University or Adult Functional & Career Aptitude — practise Mathematics, English, and Critical Reasoning with instant marking, step-by-step explanations, and dedicated 1-on-1 tuition.
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              id="hero-start-practising-btn"
              onClick={() => onStartPractising()}
              className="w-full sm:w-auto px-7 py-3.5 text-base font-bold rounded-xl bg-blue-900 dark:bg-blue-600 hover:bg-blue-800 dark:hover:bg-blue-500 text-white shadow-md hover:shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              Start Assessment Practice
              <ArrowRight className="w-4 h-4" />
            </button>

            {onOpenArcade && (
              <button
                id="hero-open-arcade-btn"
                onClick={() => onOpenArcade()}
                className="w-full sm:w-auto px-7 py-3.5 text-base font-bold rounded-xl bg-white dark:bg-slate-800 border-2 border-blue-900/20 dark:border-blue-500/40 text-blue-950 dark:text-blue-100 hover:border-blue-900 dark:hover:border-blue-400 shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Gamepad2 className="w-5 h-5 text-blue-800 dark:text-blue-300" />
                <span>Play &amp; Learn Arcade</span>
              </button>
            )}

            <a
              id="hero-book-tutoring-btn"
              href={TUTOR_WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 text-base font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-md hover:shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Book 1-on-1 Tutorial</span>
            </a>
          </div>

          {/* All 5 Learning Stages Quick Selector */}
          <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Jump to Any Age & Education Stage:
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {CURRICULUM_STAGES.map((st) => (
                <button
                  key={st.id}
                  onClick={() => handleNavigateToStage(st.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedStageId === st.id
                      ? 'bg-blue-900 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-400'
                  }`}
                >
                  {st.ukStageName} • {st.ageRange}
                </button>
              ))}
            </div>
          </div>

          {/* 4-Item Feature Highlights Strip */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left max-w-3xl mx-auto">
            <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 shadow-xs flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-blue-900 dark:text-blue-400 shrink-0" />
              <div>
                <div className="text-sm font-extrabold text-slate-900 dark:text-slate-100">15 / 50 / 150 Qs</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Quick or Full Mocks</div>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 shadow-xs flex items-center gap-3">
              <Clock className="w-5 h-5 text-blue-900 dark:text-blue-400 shrink-0" />
              <div>
                <div className="text-sm font-extrabold text-slate-900 dark:text-slate-100">15m / 40m / 90m</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Adaptive Timers</div>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 shadow-xs flex items-center gap-3">
              <Award className="w-5 h-5 text-blue-900 dark:text-blue-400 shrink-0" />
              <div>
                <div className="text-sm font-extrabold text-slate-900 dark:text-slate-100">Ages 4 to 18+</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Primary to University</div>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 shadow-xs flex items-center gap-3">
              <FileText className="w-5 h-5 text-blue-900 dark:text-blue-400 shrink-0" />
              <div>
                <div className="text-sm font-extrabold text-slate-900 dark:text-slate-100">Instant PDF</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Verified Certificate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum & Lifelong Progression Ladder Navigator */}
      <CurriculumLadderNavigator
        selectedStageId={selectedStageId}
        onStageChange={setSelectedStageId}
        onSelectSubject={onSelectSubject}
        onStartPractising={onStartPractising}
        onRegisterClick={onLoginClick}
        onOpenDiagnostic={handleOpenDiagnostic}
      />

      {/* Examination Board & School Level Hub */}
      <ExamBoardHub
        onOpenDiagnostic={handleOpenDiagnostic}
        onSelectStage={handleNavigateToStage}
      />

      {/* Dedicated 1-on-1 Tutoring Section */}
      <section id="tutoring-section" className="py-16 bg-gradient-to-br from-emerald-50 via-teal-50/50 to-blue-50 dark:from-slate-900 dark:via-emerald-950/20 dark:to-slate-900 border-y border-emerald-200 dark:border-emerald-900/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="p-6 sm:p-10 rounded-3xl bg-white dark:bg-slate-850 border border-emerald-200 dark:border-emerald-800/60 shadow-lg relative overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-4 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-extrabold uppercase tracking-wider">
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  1-on-1 Tutoring for Every Age & Stage
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
                  Dedicated One-on-One Coaching for Children, Teens & Adult Learners
                </h2>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Connect directly with specialist tutors tailored to your exact educational goal: Early Years & Primary foundations, KS3 & GCSE preparation (AQA, Edexcel, OCR), A-Levels & university admissions, or Adult Functional Skills & numerical aptitude.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="flex items-start gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>All-Ages Curriculum Tutors</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Custom Diagnostic Roadmaps</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Flexible Evening & Weekend Slots</span>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Action Box */}
              <div className="p-6 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center shrink-0 flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-md mb-3">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  Dedicated Tutoring Support
                </div>
                <div className="text-lg font-black text-slate-900 dark:text-slate-100 mt-1">
                  Official WhatsApp Desk
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 mb-4">
                  Quick consultation for schedules, level matching & goals
                </div>
                <a
                  id="section-whatsapp-chat-btn"
                  href={TUTOR_WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-md hover:shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp Now</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Subjects Section with Level Filter */}
      <section id="subjects-section" className="py-16 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
              Three Core Disciplines Across All Education Levels
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400">
              Choose your target age bracket below, then launch timed practice tailored to your curriculum tier.
            </p>
          </div>

          {/* Interactive Level Pre-Selector */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {[
              { id: 'All Levels (Mixed Progression)', label: 'All Levels' },
              { id: 'Primary (Ages 4–11)', label: 'Primary (Ages 4–11)' },
              { id: 'Key Stage 3 (Ages 11–14)', label: 'KS3 (Ages 11–14)' },
              { id: 'GCSE & High School (Ages 14–16)', label: 'GCSE (Ages 14–16)' },
              { id: 'Sixth Form & A-Levels (Ages 16–18)', label: 'A-Levels (Ages 16–18)' },
              { id: 'Higher Ed & Adult Learning (18+)', label: 'Higher Ed & Adult (18+)' }
            ].map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => setSubjectLevelFilter(lvl.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                  subjectLevelFilter === lvl.id
                    ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-400'
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {/* Mathematics */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 hover:border-blue-300 hover:shadow-md transition-all bg-slate-50/50 dark:bg-slate-800/50 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xl mb-4">
                  123
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Mathematics & Numeracy</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  Progresses smoothly from Primary place value & fractions through KS3 algebra, GCSE trigonometry, A-Level calculus, and workplace financial numeracy.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {['Arithmetic', 'Algebra', 'Geometry', 'Calculus', 'Financial Maths'].map(t => (
                    <span key={t} className="text-xs px-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-slate-700 dark:text-slate-300 font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => onSelectSubject('Mathematics', subjectLevelFilter)}
                className="mt-6 w-full py-2.5 px-4 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                Practise Maths <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* English */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 hover:border-blue-300 hover:shadow-md transition-all bg-slate-50/50 dark:bg-slate-800/50 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xl mb-4">
                  ABC
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">English Language & Literacy</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  Builds reading comprehension, phonics/SPaG, GCSE rhetoric, A-Level pragmatics & literary theory, and clear academic or workplace writing.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {['Comprehension', 'Grammar', 'Rhetoric', 'Pragmatics', 'Academic Writing'].map(t => (
                    <span key={t} className="text-xs px-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-slate-700 dark:text-slate-300 font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => onSelectSubject('English', subjectLevelFilter)}
                className="mt-6 w-full py-2.5 px-4 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                Practise English <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Verbal & Critical Reasoning */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 hover:border-blue-300 hover:shadow-md transition-all bg-slate-50/50 dark:bg-slate-800/50 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center font-bold text-xl mb-4">
                  VR
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Verbal & Critical Reasoning</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  Develops sequences, word relationships, deductive syllogisms, SHL/UCAT critical reasoning (True/False/Cannot Say), and GMAT/MAT logic.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {['Sequences', 'Deductive Logic', 'Analogies', 'Critical Analysis', 'Aptitude'].map(t => (
                    <span key={t} className="text-xs px-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-slate-700 dark:text-slate-300 font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => onSelectSubject('Verbal Reasoning', subjectLevelFilter)}
                className="mt-6 w-full py-2.5 px-4 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                Practise Reasoning <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Chemistry */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 hover:border-blue-300 hover:shadow-md transition-all bg-slate-50/50 dark:bg-slate-800/50 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-cyan-100 text-cyan-800 flex items-center justify-center font-bold text-xl mb-4">
                  CH
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Chemistry & Sciences</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  Complete GCSE & AQA Chemistry coverage: Atomic structure, ionic & covalent bonding, titrations, electrolysis, hydrocarbons, rates & equilibrium.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {['Periodic Table', 'Bonding', 'Moles', 'Electrolysis', 'Organic'].map(t => (
                    <span key={t} className="text-xs px-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-slate-700 dark:text-slate-300 font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => onSelectSubject('Chemistry', subjectLevelFilter)}
                className="mt-6 w-full py-2.5 px-4 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                Practise Chemistry <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Physics */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 hover:border-blue-300 hover:shadow-md transition-all bg-slate-50/50 dark:bg-slate-800/50 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-800 flex items-center justify-center font-bold text-xl mb-4">
                  PH
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Physics & Space</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  Complete GCSE & AQA Physics coverage: Energy stores, circuits, particle model, radiation, forces, waves, electromagnetism & cosmology.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {['Energy', 'Electricity', 'Radiation', 'Forces', 'Waves & Space'].map(t => (
                    <span key={t} className="text-xs px-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-slate-700 dark:text-slate-300 font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => onSelectSubject('Physics', subjectLevelFilter)}
                className="mt-6 w-full py-2.5 px-4 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                Practise Physics <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mixed Exam Showcase Banner */}
          <div id="mixed-exam-section" className="mt-10 rounded-2xl bg-gradient-to-r from-amber-500/15 via-blue-900/5 to-indigo-900/15 dark:from-amber-500/10 dark:via-blue-900/20 dark:to-indigo-900/20 border-2 border-amber-400/60 dark:border-amber-500/50 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
            <div className="space-y-2 max-w-3xl">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-black uppercase tracking-wider">
                  All-Levels Mixed Assessment
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300 text-xs font-bold">
                  15, 50, or 150 Questions
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-300 text-xs font-bold">
                  5-Min Paused Section Breaks
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100">
                Combined Multi-Subject Examination (Maths + English + Reasoning)
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Evaluate all three disciplines in a single sitting tailored to any age bracket—from a 15-question quick benchmark up to the full 150-question 90-minute marathon with paused subject breaks.
              </p>
            </div>
            <button
              id="landing-mixed-exam-btn"
              onClick={() => onSelectSubject('Mixed', subjectLevelFilter)}
              className="px-8 py-4 rounded-xl bg-blue-900 dark:bg-blue-600 hover:bg-blue-800 dark:hover:bg-blue-500 text-white font-black text-base shadow-md hover:shadow-lg flex items-center gap-2 shrink-0 transition-all cursor-pointer"
            >
              Start Mixed Assessment <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Play & Learn Arcade Showcase Section */}
      {onOpenArcade && (
        <section id="arcade-section" className="py-16 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue-900 dark:text-blue-300">
                  <Gamepad2 className="w-4 h-4" />
                  <span>Interactive Game-Based Learning · Ages 4 to 18+</span>
                </div>
                <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
                  Play &amp; Learn Arcade
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Turn revision into short, focused challenges across Mathematics, English, Verbal Reasoning, Chemistry, and Physics—with worked solutions whenever you miss a question.
                </p>
              </div>
              <button
                id="landing-open-full-arcade-btn"
                type="button"
                onClick={() => onOpenArcade(undefined, subjectLevelFilter)}
                className="min-h-[44px] px-6 py-3 rounded-xl bg-blue-900 dark:bg-blue-600 hover:bg-blue-800 text-white font-bold text-sm flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
              >
                <span>Explore All 6 Games</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {ARCADE_GAMES.map((game) => (
                <div
                  key={game.id}
                  className="p-6 rounded-2xl bg-slate-50/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 flex flex-col justify-between gap-4 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-blue-800 dark:text-blue-300">
                      {game.subtitle}
                      {game.dimensionLabel ? ` · ${game.dimensionLabel}` : ''} · {game.estimatedTime}
                    </div>
                    <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">
                      {game.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {game.tagline}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenArcade(game.id, subjectLevelFilter)}
                    className="min-h-[42px] w-full py-2.5 px-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:border-blue-600 text-slate-900 dark:text-slate-100 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Play {game.title}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How It Works Section */}
      <section id="how-it-works-section" className="py-16 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">How It Works</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400">
              Designed for learners of every age—from first school milestones to university and adult career exams.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300 flex items-center justify-center font-bold mb-4">1</div>
              <h4 className="font-bold text-lg text-slate-900 dark:text-slate-100">Pick Level & Subject</h4>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Choose any age stage (Primary to Adult 18+) plus Maths, English, Reasoning, or Combined Mixed mode.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300 flex items-center justify-center font-bold mb-4">2</div>
              <h4 className="font-bold text-lg text-slate-900 dark:text-slate-100">Timed Practice Session</h4>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Complete a 15-Q quick check (15m), 50-Q standard paper (40m), or 150-Q full mock (90m) with flag tools.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300 flex items-center justify-center font-bold mb-4">3</div>
              <h4 className="font-bold text-lg text-slate-900 dark:text-slate-100">Instant Analytics</h4>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Receive instant marking with score, percentage, time metrics, and topic-by-topic diagnostics.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300 flex items-center justify-center font-bold mb-4">4</div>
              <h4 className="font-bold text-lg text-slate-900 dark:text-slate-100">Solutions & PDF Report</h4>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Inspect worked step-by-step solutions for every mistake and download an official PDF certificate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Learner Account Progress Tracking Banner */}
      <section className="py-12 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 text-white text-left shadow-lg border border-blue-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[11px] font-bold uppercase tracking-wider">
                <Sparkles className="w-3 h-3" />
                Free Learner Profile
              </div>
              <h3 className="text-lg sm:text-xl font-black">
                Create Your Account to Track Growth Across Every Level
              </h3>
              <p className="text-xs sm:text-sm text-blue-200 leading-relaxed">
                Sign in so our tutors and your personal analytics dashboard can track mock scores, save mistaken questions for revision, and monitor readiness across any education stage.
              </p>
            </div>
            <button
              id="landing-register-prompt-btn"
              onClick={onLoginClick}
              className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm shrink-0 shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              Register / Sign In
            </button>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section id="faqs-section" className="py-16 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3.5">
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-700/80">
              <h4 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-blue-900 dark:text-blue-400" />
                Which ages and education levels does FUTURE STARS support?
              </h4>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                We support learners of all ages—from Early Years & Primary school students (Ages 4–11), Key Stage 3 (11–14), GCSE & High School (14–16), and Sixth Form / A-Levels (16–18), all the way to University bridging, Functional Skills Level 2, and Adult career aptitude exams (18+).
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-700/80">
              <h4 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-blue-900 dark:text-blue-400" />
                How many questions and what timers are available?
              </h4>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                You can take a 15-question Quick Check (15 minutes), a 50-question Standard Paper (40 minutes), or the full 150-question Mixed Assessment (90 minutes across Mathematics, English, and Verbal/Critical Reasoning with 5-minute paused subject breaks).
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-700/80">
              <h4 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-blue-900 dark:text-blue-400" />
                How can I book a 1-on-1 tutorial for myself or my child?
              </h4>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Message our tutoring desk directly on{' '}
                <a href={TUTOR_WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="font-bold text-emerald-600 dark:text-emerald-400 underline">
                  WhatsApp
                </a>
                . Our coordinators match learners of any age with a specialist tutor aligned to their level, exam board, or personal learning goals.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-700/80">
              <h4 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-blue-900 dark:text-blue-400" />
                Can I download my result certificate and avoid duplicate questions?
              </h4>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Yes! Every completed assessment generates a downloadable FUTURE STARS PDF Report with score breakdown and worked explanations, and our test engine guarantees zero repeated questions within any exam session.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-950 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Ready to Start Learning at Your Level?
          </h2>
          <p className="mt-4 text-blue-200 text-base max-w-xl mx-auto">
            Launch a tailored timed assessment right now, or connect with us for dedicated 1-on-1 coaching at any stage.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={() => onStartPractising()}
              className="w-full sm:w-auto px-7 py-3.5 text-base font-bold rounded-xl bg-white text-blue-950 hover:bg-blue-50 shadow-md transition-all cursor-pointer"
            >
              Start Free Practice
            </button>
            <a
              href={TUTOR_WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 text-base font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Connect on WhatsApp for Tutoring</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-slate-900 text-slate-400 text-xs border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="https://i.ibb.co/9mXgHJMv/logo1.jpg"
              alt="FUTURE STARS Logo"
              className="w-8 h-8 rounded-lg object-contain bg-white shadow-xs border border-slate-700"
              referrerPolicy="no-referrer"
            />
            <div className="flex items-center gap-2">
              <span className="font-bold text-white text-sm">FUTURE STARS</span>
              <span>• All-Ages Learning & Assessment Platform (Ages 4–18+)</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={TUTOR_WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-semibold"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>1-on-1 Tutoring via WhatsApp</span>
            </a>
            <span>•</span>
            <p>© {new Date().getFullYear()} FUTURE STARS. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick-Contact Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <a
          id="floating-whatsapp-tutorial-btn"
          href={TUTOR_WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer border-2 border-white/30"
          title="Inquire for 1-on-1 Tutoring on WhatsApp"
        >
          <div className="relative">
            <MessageCircle className="w-5 h-5 text-white" />
            <span className="absolute -top-1 -right-1 inline-flex rounded-full h-2.5 w-2.5 bg-emerald-200 border border-emerald-700" />
          </div>
          <span className="text-xs font-black tracking-wide pr-1">1-on-1 Tutoring</span>
        </a>
      </div>

      {/* Multi-Level Diagnostic & Practice Quiz Modal */}
      {isDiagnosticModalOpen && (
        <SchoolLevelPracticeModal
          isOpen={isDiagnosticModalOpen}
          onClose={() => setIsDiagnosticModalOpen(false)}
          defaultLevel={diagnosticLevel}
          defaultAqaSetId={diagnosticAqaSetId}
        />
      )}
    </div>
  );
};
