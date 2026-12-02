import React, { useState } from 'react';
import {
  UploadCloud,
  FileText,
  Sparkles,
  CheckCircle,
  XCircle,
  Edit2,
  Trash2,
  Settings,
  Search,
  Filter,
  Plus,
  ArrowRight,
  RefreshCw,
  AlertCircle,
  Eye,
  Users,
  CheckSquare,
  Square,
  Layers,
  BookOpen
} from 'lucide-react';
import { Question, SubjectType, DifficultyLevel, PdfDocument, ExamDifficultyConfig, ExamAttempt } from '../types';
import { generateAIQuestions, extractQuestionsFromPdf } from '../services/aiService';
import {
  saveQuestion,
  updateQuestion,
  deleteQuestion,
  savePdfDocument,
  saveExamConfig
} from '../services/dbService';
import { AdminStudentProgress } from './AdminStudentProgress';
import { UK_CURRICULUM_CATEGORIES, getCategoriesForSubject, CurriculumCategory } from '../data/ukCurriculumCategories';

interface AdminDashboardProps {
  questions: Question[];
  pdfDocs: PdfDocument[];
  examConfig: ExamDifficultyConfig;
  onRefreshData: () => void;
  onViewExamResult?: (exam: ExamAttempt) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  questions,
  pdfDocs,
  examConfig,
  onRefreshData,
  onViewExamResult,
}) => {
  const [activeTab, setActiveTab] = useState<'student_progress' | 'question_bank' | 'ai_generator' | 'pdf_upload' | 'settings'>('student_progress');

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSubject, setFilterSubject] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<'all' | 'approved' | 'pending'>('all');
  const [filterSource, setFilterSource] = useState<'all' | 'past_paper' | 'curated_seed' | 'ai_generated'>('all');
  const [filterEducationLevel, setFilterEducationLevel] = useState<string>('all');
  const [filterPdf, setFilterPdf] = useState<string>('all');

  // AI Generator Form with UK Curriculum Category Multi-Selection
  const [aiSubject, setAiSubject] = useState<SubjectType>('Mathematics');
  const [aiTopic, setAiTopic] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    'Numbers & Place Value',
    'Fractions, Decimals & Percentages',
    'Ratio & Proportion'
  ]);
  const [aiDifficulty, setAiDifficulty] = useState<DifficultyLevel>('Medium');
  const [aiEducationLevel, setAiEducationLevel] = useState<string>('All Levels');
  const [aiCount, setAiCount] = useState<number>(6);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiGeneratedPreview, setAiGeneratedPreview] = useState<Omit<Question, 'id'>[]>([]);
  const [aiError, setAiError] = useState<string>('');

  const handleSubjectChange = (newSubject: SubjectType) => {
    setAiSubject(newSubject);
    const available = getCategoriesForSubject(newSubject);
    // Auto-select initial 3 categories for convenience
    setSelectedCategories(available.slice(0, 3).map(c => c.name));
  };

  const handleToggleCategory = (categoryName: string) => {
    setSelectedCategories(prev => {
      if (prev.includes(categoryName)) {
        return prev.filter(c => c !== categoryName);
      } else {
        return [...prev, categoryName];
      }
    });
  };

  const handleSelectAllCategories = () => {
    const cats = getCategoriesForSubject(aiSubject).map(c => c.name);
    setSelectedCategories(cats);
  };

  const handleClearCategories = () => {
    setSelectedCategories([]);
  };

  // PDF Extraction Simulation / OCR
  const [pdfUploading, setPdfUploading] = useState(false);
  const [extractedPreview, setExtractedPreview] = useState<Omit<Question, 'id'>[]>([]);
  const [currentPdfName, setCurrentPdfName] = useState('');
  const [pdfError, setPdfError] = useState<string>('');

  // Editing & Detail Inspect Modals
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [viewingQuestionDetails, setViewingQuestionDetails] = useState<Question | null>(null);

  // Settings state
  const [localConfig, setLocalConfig] = useState<ExamDifficultyConfig>(examConfig);
  const [configSaved, setConfigSaved] = useState(false);

  // List of available past paper PDFs for filtering
  const availablePdfs = Array.from(
    new Set(
      questions
        .filter(q => q.sourcePdfName)
        .map(q => q.sourcePdfName as string)
    )
  );

  // Filtered Question Bank
  const filteredQuestions = questions.filter(q => {
    const matchesSearch = !searchQuery ||
      q.questionText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (q.sourcePdfName && q.sourcePdfName.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesSubject = filterSubject === 'All' || q.subject === filterSubject;
    const matchesStatus = filterStatus === 'all' ||
      (filterStatus === 'approved' && q.approved) ||
      (filterStatus === 'pending' && !q.approved);

    const matchesSource = filterSource === 'all' || q.sourceType === filterSource;
    const matchesPdf = filterPdf === 'all' || q.sourcePdfName === filterPdf;
    const matchesLevel =
      filterEducationLevel === 'all' ||
      (q.educationLevel || 'All Levels').toLowerCase().includes(filterEducationLevel.toLowerCase());

    return matchesSearch && matchesSubject && matchesStatus && matchesSource && matchesPdf && matchesLevel;
  });

  // Action Handlers
  const handleApproveQuestion = async (q: Question) => {
    await updateQuestion(q.id, { approved: true, reviewedAt: new Date().toISOString() });
    onRefreshData();
  };

  const handleRejectOrDelete = async (id: string) => {
    await deleteQuestion(id);
    onRefreshData();
  };

  const handleSaveEditedQuestion = async () => {
    if (!editingQuestion) return;
    await updateQuestion(editingQuestion.id, editingQuestion);
    setEditingQuestion(null);
    onRefreshData();
  };

  // Generate AI Questions
  const handleRunAiGenerator = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCategories.length === 0 && !aiTopic.trim()) {
      setAiError('Please select at least one curriculum category or enter a topic.');
      return;
    }

    setAiGenerating(true);
    setAiError('');
    try {
      const generated = await generateAIQuestions({
        subject: aiSubject,
        topic: aiTopic.trim() || (selectedCategories[0] ?? 'General Practice'),
        categories: selectedCategories.length > 0 ? selectedCategories : [aiTopic.trim()],
        difficulty: aiDifficulty,
        educationLevel: aiEducationLevel,
        count: aiCount,
      });
      setAiGeneratedPreview(generated);
    } catch (err: any) {
      console.error('Failed to generate AI questions:', err);
      setAiError(err?.message || 'Failed to generate questions. Falling back to question bank.');
    } finally {
      setAiGenerating(false);
    }
  };

  // Save Approved AI Questions into active Question Bank
  const handleApproveAiQuestion = async (item: Omit<Question, 'id'>, index: number) => {
    await saveQuestion({
      ...item,
      approved: true, // Marked approved by admin
      reviewedAt: new Date().toISOString(),
    });
    setAiGeneratedPreview(prev => prev.filter((_, i) => i !== index));
    onRefreshData();
  };

  // Bulk Approve All AI Questions
  const handleApproveAllAiQuestions = async () => {
    for (const item of aiGeneratedPreview) {
      await saveQuestion({
        ...item,
        approved: true,
        reviewedAt: new Date().toISOString(),
      });
    }
    setAiGeneratedPreview([]);
    onRefreshData();
  };

  // PDF File Selection and Processing
  const handlePdfFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPdfUploading(true);
    setPdfError('');
    setCurrentPdfName(file.name);

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const dataUrl = (reader.result as string) || '';
          const base64Data = dataUrl.includes(',') ? dataUrl.split(',')[1] : '';

          const extracted = await extractQuestionsFromPdf({
            fileName: file.name,
            fileBase64: base64Data,
            mimeType: file.type || 'application/pdf',
            educationLevel: aiEducationLevel,
          });

          setExtractedPreview(extracted);

          // Save PDF Document meta
          await savePdfDocument({
            name: file.name,
            size: file.size,
            uploadedAt: new Date().toISOString(),
            extractedCount: extracted.length,
            approvedCount: 0,
            status: 'processed'
          });

          onRefreshData();
        } catch (innerErr: any) {
          console.error('Error processing PDF extraction:', innerErr);
          setPdfError(innerErr?.message || 'Error processing PDF document');
        } finally {
          setPdfUploading(false);
        }
      };

      reader.onerror = () => {
        setPdfError('Failed to read document file.');
        setPdfUploading(false);
      };

      reader.readAsDataURL(file);
    } catch (err: any) {
      setPdfError(err?.message || 'Failed to upload document.');
      setPdfUploading(false);
    }
  };

  const handleApproveExtractedQuestion = async (item: Omit<Question, 'id'>, index: number) => {
    await saveQuestion({
      ...item,
      approved: true,
      reviewedAt: new Date().toISOString(),
    });
    setExtractedPreview(prev => prev.filter((_, i) => i !== index));
    onRefreshData();
  };

  const handleSaveConfig = async () => {
    await saveExamConfig(localConfig);
    setConfigSaved(true);
    setTimeout(() => setConfigSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src="https://i.ibb.co/9mXgHJMv/logo1.jpg"
            alt="FUTURE STARS Logo"
            className="w-14 h-14 rounded-xl object-contain bg-white shadow-md border border-slate-700 shrink-0 p-1"
            referrerPolicy="no-referrer"
          />
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <span>FUTURE STARS • ALL AGES</span>
              <span className="text-[10px] bg-amber-400/20 text-amber-300 px-1.5 py-0.5 rounded font-mono">ADMIN</span>
            </div>
            <h1 className="text-2xl font-black mt-1">Question Bank &amp; Curriculum Control</h1>
            <p className="text-xs text-slate-400 mt-1">
              Manage approved questions across Primary, KS3, GCSE, A-Level &amp; Adult tiers, review PDF extractions, and author new assessments with AI.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onRefreshData}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            title="Refresh database"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto">
        <button
          onClick={() => setActiveTab('student_progress')}
          className={`px-4 py-3 text-sm font-bold border-b-2 flex items-center gap-1.5 transition-all shrink-0 ${
            activeTab === 'student_progress'
              ? 'border-blue-900 text-blue-900'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Users className="w-4 h-4 text-blue-700" />
          Student Progress & Practice
        </button>
        <button
          onClick={() => setActiveTab('question_bank')}
          className={`px-4 py-3 text-sm font-bold border-b-2 transition-all shrink-0 ${
            activeTab === 'question_bank'
              ? 'border-blue-900 text-blue-900'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Question Bank ({questions.length})
        </button>
        <button
          onClick={() => setActiveTab('ai_generator')}
          className={`px-4 py-3 text-sm font-bold border-b-2 flex items-center gap-1.5 transition-all shrink-0 ${
            activeTab === 'ai_generator'
              ? 'border-blue-900 text-blue-900'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-500" />
          AI Question Generator
        </button>
        <button
          onClick={() => setActiveTab('pdf_upload')}
          className={`px-4 py-3 text-sm font-bold border-b-2 flex items-center gap-1.5 transition-all shrink-0 ${
            activeTab === 'pdf_upload'
              ? 'border-blue-900 text-blue-900'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <UploadCloud className="w-4 h-4 text-blue-600" />
          Past Paper PDF OCR & Extraction
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`px-4 py-3 text-sm font-bold border-b-2 flex items-center gap-1.5 transition-all shrink-0 ${
            activeTab === 'settings'
              ? 'border-blue-900 text-blue-900'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Settings className="w-4 h-4 text-slate-600" />
          Exam Settings
        </button>
      </div>

      {/* Tab 0: Student Progress & Practice Tracking */}
      {activeTab === 'student_progress' && (
        <AdminStudentProgress onInspectExamResult={onViewExamResult} />
      )}

      {/* Tab 1: Question Bank */}
      {activeTab === 'question_bank' && (
        <div className="space-y-4">
          {/* Filters */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search questions by text, topic, or PDF name..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-hidden focus:ring-1 focus:ring-blue-900"
                />
              </div>

              <select
                value={filterSubject}
                onChange={e => setFilterSubject(e.target.value)}
                className="px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white"
              >
                <option value="All">All Subjects</option>
                <option value="Mathematics">Mathematics</option>
                <option value="English">English</option>
                <option value="Verbal Reasoning">Verbal Reasoning</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Physics">Physics</option>
              </select>

              <select
                value={filterSource}
                onChange={e => setFilterSource(e.target.value as any)}
                className="px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white"
              >
                <option value="all">All Sources</option>
                <option value="past_paper">Past Paper PDF (Extracted)</option>
                <option value="curated_seed">Curated Question Bank</option>
                <option value="ai_generated">AI Generated</option>
              </select>

              <select
                value={filterEducationLevel}
                onChange={e => setFilterEducationLevel(e.target.value)}
                className="px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white"
              >
                <option value="all">All Levels</option>
                <option value="Primary">Primary (Ages 4–11)</option>
                <option value="KS3">Key Stage 3 (Ages 11–14)</option>
                <option value="GCSE">GCSE &amp; High School (Ages 14–16)</option>
                <option value="A-Level">Sixth Form &amp; A-Levels (Ages 16–18)</option>
                <option value="Higher-Adult">Higher Ed &amp; Adult (18+)</option>
              </select>

              <select
                value={filterStatus}
                onChange={e => setFilterStatus(e.target.value as any)}
                className="px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white"
              >
                <option value="all">All Approval Status</option>
                <option value="approved">Approved for Learners</option>
                <option value="pending">Pending Approval</option>
              </select>
            </div>

            {/* Sub-filter for specific Past Paper PDF */}
            {availablePdfs.length > 0 && (
              <div className="flex items-center gap-2 pt-2 border-t border-slate-100 flex-wrap text-xs">
                <span className="font-bold text-slate-600 flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5 text-blue-700" /> Filter by Past Paper PDF:
                </span>
                <select
                  value={filterPdf}
                  onChange={e => {
                    setFilterPdf(e.target.value);
                    if (e.target.value !== 'all') {
                      setFilterSource('past_paper');
                    }
                  }}
                  className="px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 bg-slate-50"
                >
                  <option value="all">All Past Papers ({availablePdfs.length})</option>
                  {availablePdfs.map(pdf => (
                    <option key={pdf} value={pdf}>{pdf}</option>
                  ))}
                </select>

                {filterPdf !== 'all' && (
                  <button
                    onClick={() => { setFilterPdf('all'); setFilterSource('all'); }}
                    className="text-[11px] text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full hover:bg-blue-100 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <span>Filtered: {filterPdf}</span>
                    <span className="font-bold">✕ Clear</span>
                  </button>
                )}
                <span className="text-slate-400 ml-auto">
                  Showing {filteredQuestions.length} questions across active stages
                </span>
              </div>
            )}
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3">Subject &amp; Topic</th>
                    <th className="px-4 py-3">Question</th>
                    <th className="px-4 py-3">Correct Answer</th>
                    <th className="px-4 py-3">Source &amp; PDF Origin</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  {filteredQuestions.map(q => (
                    <tr key={q.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="font-bold text-slate-900 block">{q.subject}</span>
                        <span className="text-slate-500">
                          {q.topic} • <span className="font-semibold text-purple-700">{q.difficulty || 'Medium'}</span>
                          {q.educationLevel ? ` • ${q.educationLevel}` : ''}
                        </span>
                      </td>
                      <td className="px-4 py-3 max-w-md">
                        <span className="font-medium text-slate-800 line-clamp-2">{q.questionText}</span>
                      </td>
                      <td className="px-4 py-3 font-bold text-emerald-700 whitespace-nowrap">
                        {q.correctAnswer}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {q.sourceType === 'past_paper' ? (
                          <div className="flex flex-col">
                            <span className="inline-flex items-center gap-1 text-blue-700 bg-blue-50 px-2 py-0.5 rounded font-semibold text-[11px] border border-blue-200 w-fit">
                              <FileText className="w-3 h-3" /> Past Paper PDF
                            </span>
                            {q.sourcePdfName && (
                              <span className="text-[10px] text-slate-500 truncate max-w-[180px] mt-0.5" title={q.sourcePdfName}>
                                {q.sourcePdfName}
                              </span>
                            )}
                          </div>
                        ) : q.sourceType === 'ai_generated' ? (
                          <span className="inline-flex items-center gap-1 text-amber-800 bg-amber-50 px-2 py-0.5 rounded font-semibold text-[11px] border border-amber-200">
                            <Sparkles className="w-3 h-3 text-amber-600" /> AI Generated
                          </span>
                        ) : (
                          <span className="text-slate-600 font-medium">Curated Bank</span>
                        )}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold ${
                          q.approved ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {q.approved ? 'Approved' : 'Pending Review'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap space-x-1">
                        <button
                          onClick={() => setViewingQuestionDetails(q)}
                          className="p-1.5 rounded-md bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                          title="View Full Question Details & PDF Origin"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {!q.approved && (
                          <button
                            onClick={() => handleApproveQuestion(q)}
                            className="p-1.5 rounded-md bg-emerald-100 text-emerald-800 hover:bg-emerald-200 transition-colors"
                            title="Approve Question"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => setEditingQuestion(q)}
                          className="p-1.5 rounded-md bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                          title="Edit Question"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleRejectOrDelete(q.id)}
                          className="p-1.5 rounded-md bg-rose-100 text-rose-800 hover:bg-rose-200 transition-colors"
                          title="Delete Question"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: AI Question Generator */}
      {activeTab === 'ai_generator' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  Generate Original All-Ages Examination Questions
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Select an education level, difficulty tier, and curriculum topics. AI generates calibrated questions for learners from Primary to Higher Ed &amp; Adult aptitude.
                </p>
              </div>
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200 shrink-0 self-start sm:self-auto">
                All-Ages Curriculum Aligned
              </span>
            </div>

            <form onSubmit={handleRunAiGenerator} className="space-y-5">
              {/* Top Row Controls: Subject, Education Level, Quantity & Difficulty */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Subject Area</label>
                  <select
                    value={aiSubject}
                    onChange={e => handleSubjectChange(e.target.value as SubjectType)}
                    className="w-full px-3 py-2 text-sm font-semibold rounded-lg border border-slate-300 bg-white shadow-2xs focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Mathematics">Mathematics</option>
                    <option value="English">English</option>
                    <option value="Verbal Reasoning">Verbal Reasoning</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="Physics">Physics</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Education Level</label>
                  <select
                    value={aiEducationLevel}
                    onChange={e => setAiEducationLevel(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-semibold rounded-lg border border-slate-300 bg-white shadow-2xs focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Primary">Primary (Ages 4–11)</option>
                    <option value="KS3">Key Stage 3 (Ages 11–14)</option>
                    <option value="GCSE">GCSE &amp; High School (Ages 14–16)</option>
                    <option value="A-Level">Sixth Form &amp; A-Levels (Ages 16–18)</option>
                    <option value="Higher-Adult">Higher Ed &amp; Adult (18+)</option>
                    <option value="All Levels">All Levels Combined</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Questions to Generate</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={aiCount}
                      onChange={e => setAiCount(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 shadow-2xs focus:ring-2 focus:ring-blue-500"
                    />
                    <div className="flex gap-1">
                      {[5, 10, 15].map(cnt => (
                        <button
                          key={cnt}
                          type="button"
                          onClick={() => setAiCount(cnt)}
                          className={`px-2 py-1 text-xs font-bold rounded border ${
                            aiCount === cnt ? 'bg-blue-900 text-white border-blue-900' : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                          }`}
                        >
                          {cnt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Difficulty Tier</label>
                  <select
                    value={aiDifficulty}
                    onChange={e => setAiDifficulty(e.target.value as DifficultyLevel)}
                    className="w-full px-3 py-2 text-sm font-semibold rounded-lg border border-purple-200 bg-purple-50 text-purple-900 shadow-2xs focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="Easy">Easy (Foundation)</option>
                    <option value="Medium">Medium (Core)</option>
                    <option value="Hard">Hard (Honours / Stretch)</option>
                  </select>
                </div>
              </div>

              {/* UK Curriculum Categories Multi-Selection Panel */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-blue-900" />
                    <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      {aiSubject} UK Curriculum Categories
                    </span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                      {selectedCategories.length} selected
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={handleSelectAllCategories}
                      className="text-blue-700 hover:text-blue-900 font-bold underline cursor-pointer"
                    >
                      Select All
                    </button>
                    <span className="text-slate-300">|</span>
                    <button
                      type="button"
                      onClick={handleClearCategories}
                      className="text-slate-500 hover:text-slate-800 font-medium cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500">
                  Click on categories to toggle them. When you select multiple categories, AI will generate questions distributed across all your chosen categories.
                </p>

                {/* Categories Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-72 overflow-y-auto pr-1">
                  {getCategoriesForSubject(aiSubject).map(cat => {
                    const isSelected = selectedCategories.includes(cat.name);
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleToggleCategory(cat.name)}
                        className={`text-left p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-2.5 ${
                          isSelected
                            ? 'bg-blue-50/90 border-blue-400 shadow-2xs ring-1 ring-blue-300'
                            : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                        }`}
                      >
                        <div className="mt-0.5 shrink-0 text-blue-900">
                          {isSelected ? (
                            <CheckSquare className="w-4 h-4 text-blue-800 fill-blue-100" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-400" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1 mb-0.5">
                            <span className={`text-xs font-bold leading-tight truncate ${isSelected ? 'text-blue-950' : 'text-slate-800'}`}>
                              {cat.name}
                            </span>
                          </div>
                          <span className="inline-block text-[10px] font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.2 rounded mb-1">
                            {cat.examFocus}
                          </span>
                          <p className="text-[11px] text-slate-600 line-clamp-2 leading-snug">
                            {cat.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Custom Topic Override */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Additional Bespoke Focus (Optional)
                </label>
                <input
                  type="text"
                  value={aiTopic}
                  onChange={e => setAiTopic(e.target.value)}
                  placeholder="e.g. Multi-step algebraic fractions involving perimeter"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 shadow-2xs focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Summary and Generate Button */}
              <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="text-xs text-slate-600">
                  {selectedCategories.length > 0 ? (
                    <span>
                      Will generate <strong>{aiCount}</strong> questions distributed across <strong>{selectedCategories.length}</strong> selected {selectedCategories.length === 1 ? 'category' : 'categories'}.
                    </span>
                  ) : (
                    <span className="text-amber-700 font-medium">
                      Please select at least one category above to generate questions.
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={aiGenerating || (selectedCategories.length === 0 && !aiTopic.trim())}
                  className="px-6 py-2.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-bold text-sm flex items-center gap-2 shadow-xs transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  {aiGenerating
                    ? 'Authoring Questions with AI...'
                    : `Generate ${aiCount} Questions (${selectedCategories.length} Categories)`}
                </button>
              </div>

              {aiError && (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{aiError}</span>
                </div>
              )}
            </form>
          </div>

          {/* AI Generated Preview List for Admin Review & Quality Control */}
          {aiGeneratedPreview.length > 0 && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900 text-white p-4 rounded-xl">
                <div>
                  <h3 className="font-bold text-base flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    AI Generated Questions for Review ({aiGeneratedPreview.length})
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Verify calculations, options, and step-by-step explanations. Approved questions enter the live student bank.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleApproveAllAiQuestions}
                    className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
                  >
                    <CheckCircle className="w-4 h-4" /> Approve All ({aiGeneratedPreview.length})
                  </button>
                  <button
                    onClick={() => setAiGeneratedPreview([])}
                    className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs cursor-pointer"
                  >
                    Dismiss All
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {aiGeneratedPreview.map((item, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900">{item.subject}</span>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-indigo-50 text-indigo-900 border border-indigo-200">
                          {item.topic}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded bg-purple-50 text-purple-900 font-bold border border-purple-200">
                          {item.difficulty}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleApproveAiQuestion(item, idx)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1 cursor-pointer"
                        >
                          <CheckCircle className="w-3.5 h-3.5" /> Approve
                        </button>
                        <button
                          onClick={() => setAiGeneratedPreview(prev => prev.filter((_, i) => i !== idx))}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-rose-50 text-rose-700 font-bold text-xs cursor-pointer"
                        >
                          Reject
                        </button>
                      </div>
                    </div>

                    <div className="font-bold text-sm text-slate-900">{item.questionText}</div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                      {item.options.map((opt, optIdx) => (
                        <div
                          key={optIdx}
                          className={`p-2.5 rounded-lg border ${
                            opt === item.correctAnswer ? 'bg-emerald-50 border-emerald-400 font-bold text-emerald-900 ring-1 ring-emerald-300' : 'bg-slate-50 border-slate-200'
                          }`}
                        >
                          <span className="font-bold text-slate-500 mr-1">{String.fromCharCode(65 + optIdx)}.</span> {opt}
                        </div>
                      ))}
                    </div>

                    <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                      <p><strong>Explanation:</strong> {item.explanation}</p>
                      {item.stepByStepSolution && <p><strong>Step-by-Step Solution:</strong> {item.stepByStepSolution}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: PDF Upload & OCR Extraction */}
      {activeTab === 'pdf_upload' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <h2 className="text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
              <UploadCloud className="w-5 h-5 text-blue-600" />
              Upload Past Question Papers &amp; Worksheets (PDF)
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Upload selectable or scanned PDF past papers across any stage (Primary, KS3, GCSE, A-Level, or Adult Aptitude). Extracted questions remain in pending status until reviewed and approved.
            </p>

            <div className="mb-4 max-w-xs">
              <label className="block text-xs font-bold text-slate-700 mb-1">Target Education Level Tag</label>
              <select
                value={aiEducationLevel}
                onChange={e => setAiEducationLevel(e.target.value)}
                className="w-full px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white"
              >
                <option value="Primary">Primary (Ages 4–11)</option>
                <option value="KS3">Key Stage 3 (Ages 11–14)</option>
                <option value="GCSE">GCSE &amp; High School (Ages 14–16)</option>
                <option value="A-Level">Sixth Form &amp; A-Levels (Ages 16–18)</option>
                <option value="Higher-Adult">Higher Ed &amp; Adult (18+)</option>
                <option value="All Levels">All Levels Combined</option>
              </select>
            </div>

            <div className="border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center hover:border-blue-400 transition-colors">
              <input
                type="file"
                id="pdf-upload-file-input"
                accept=".pdf,.txt,.doc"
                onChange={handlePdfFileSelect}
                className="hidden"
              />
              <label
                htmlFor="pdf-upload-file-input"
                className="cursor-pointer flex flex-col items-center justify-center gap-3"
              >
                <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-900 flex items-center justify-center">
                  <UploadCloud className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-bold text-sm text-blue-900 hover:underline">
                    Click to browse or drag and drop past paper PDF
                  </span>
                  <p className="text-xs text-slate-400 mt-1">Supports PDF format (Max 25MB)</p>
                </div>
              </label>
            </div>

            {pdfUploading && (
              <div className="mt-4 p-4 rounded-xl bg-blue-50 text-blue-900 text-xs flex items-center gap-3">
                <RefreshCw className="w-4 h-4 animate-spin shrink-0" />
                <span>Processing &amp; extracting questions from {currentPdfName}...</span>
              </div>
            )}

            {pdfError && (
              <div className="mt-4 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{pdfError}</span>
              </div>
            )}
          </div>

          {/* Extracted Questions Pending Approval */}
          {extractedPreview.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base text-slate-900">
                  Extracted Questions Pending Approval from &ldquo;{currentPdfName}&rdquo; ({extractedPreview.length})
                </h3>
              </div>

              <div className="space-y-4">
                {extractedPreview.map((item, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900">{item.subject}</span>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">{item.topic}</span>
                        <span className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-600">{item.difficulty}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleApproveExtractedQuestion(item, idx)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1"
                        >
                          <CheckCircle className="w-3.5 h-3.5" /> Approve for Active Bank
                        </button>
                        <button
                          onClick={() => setExtractedPreview(prev => prev.filter((_, i) => i !== idx))}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-rose-50 text-rose-700 font-bold text-xs"
                        >
                          Reject
                        </button>
                      </div>
                    </div>

                    <div className="font-bold text-sm text-slate-900">{item.questionText}</div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                      {item.options.map((opt, optIdx) => (
                        <div
                          key={optIdx}
                          className={`p-2 rounded-lg border ${
                            opt === item.correctAnswer ? 'bg-emerald-50 border-emerald-400 font-bold text-emerald-900' : 'bg-slate-50 border-slate-200'
                          }`}
                        >
                          {String.fromCharCode(65 + optIdx)}. {opt}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* List of uploaded PDF documents */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider mb-4">
              Uploaded Past Paper Documents ({pdfDocs.length})
            </h3>
            {pdfDocs.length === 0 ? (
              <p className="text-xs text-slate-400">No documents uploaded yet.</p>
            ) : (
              <div className="space-y-2">
                {pdfDocs.map(doc => (
                  <div key={doc.id} className="p-3 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-blue-900" />
                      <div>
                        <span className="font-bold text-slate-800">{doc.name}</span>
                        <span className="text-slate-400 ml-2">({Math.round(doc.size / 1024)} KB)</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
                      {doc.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 4: Exam Settings */}
      {activeTab === 'settings' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6 max-w-2xl">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Examination Difficulty & Rules Configuration</h2>
            <p className="text-xs text-slate-500 mt-1">
              Configure the distribution of questions across difficulty levels for 50-question examination attempts.
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Easy Questions</label>
                <input
                  type="number"
                  value={localConfig.easyCount}
                  onChange={e => setLocalConfig(prev => ({ ...prev, easyCount: Number(e.target.value) }))}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Medium Questions</label>
                <input
                  type="number"
                  value={localConfig.mediumCount}
                  onChange={e => setLocalConfig(prev => ({ ...prev, mediumCount: Number(e.target.value) }))}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Hard Questions</label>
                <input
                  type="number"
                  value={localConfig.hardCount}
                  onChange={e => setLocalConfig(prev => ({ ...prev, hardCount: Number(e.target.value) }))}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                />
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg text-xs text-slate-600">
              Total Questions: <span className="font-bold">{localConfig.easyCount + localConfig.mediumCount + localConfig.hardCount}</span> (Target: exactly 50 questions)
            </div>

            <div className="pt-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                <input
                  type="checkbox"
                  checked={localConfig.negativeMarking}
                  onChange={e => setLocalConfig(prev => ({ ...prev, negativeMarking: e.target.checked }))}
                  className="w-4 h-4 rounded border-slate-300 text-blue-900"
                />
                Enable Negative Marking (Deduct 0.25 marks for incorrect answers)
              </label>
              <p className="text-xs text-slate-500 mt-1 pl-6">
                Disabled by default. When enabled, tests will deduct penalty points.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              {configSaved && (
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                  <CheckCircle className="w-4 h-4" /> Settings updated successfully!
                </span>
              )}
              <button
                onClick={handleSaveConfig}
                className="px-6 py-2.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-bold text-sm shadow-xs ml-auto transition-colors"
              >
                Save Exam Configuration
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Question Edit Modal */}
      {editingQuestion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-slate-200 p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-lg text-slate-900">Edit Question</h3>
              <button
                onClick={() => setEditingQuestion(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Difficulty</label>
                <select
                  value={editingQuestion.difficulty || 'Medium'}
                  onChange={e => setEditingQuestion({ ...editingQuestion, difficulty: e.target.value as DifficultyLevel })}
                  className="w-full p-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Education Level</label>
                <select
                  value={editingQuestion.educationLevel || 'All Levels'}
                  onChange={e => setEditingQuestion({ ...editingQuestion, educationLevel: e.target.value })}
                  className="w-full p-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white"
                >
                  <option value="Primary">Primary (Ages 4–11)</option>
                  <option value="KS3">Key Stage 3 (Ages 11–14)</option>
                  <option value="GCSE">GCSE &amp; High School (Ages 14–16)</option>
                  <option value="A-Level">Sixth Form &amp; A-Levels (Ages 16–18)</option>
                  <option value="Higher-Adult">Higher Ed &amp; Adult (18+)</option>
                  <option value="All Levels">All Levels Combined</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Question Text</label>
              <textarea
                rows={3}
                value={editingQuestion.questionText}
                onChange={e => setEditingQuestion({ ...editingQuestion, questionText: e.target.value })}
                className="w-full p-2.5 text-sm rounded-lg border border-slate-300"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {editingQuestion.options.map((opt, i) => (
                <div key={i}>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Option {String.fromCharCode(65 + i)}
                  </label>
                  <input
                    type="text"
                    value={opt}
                    onChange={e => {
                      const newOpts = [...editingQuestion.options];
                      newOpts[i] = e.target.value;
                      setEditingQuestion({ ...editingQuestion, options: newOpts });
                    }}
                    className="w-full p-2 text-xs rounded-lg border border-slate-300"
                  />
                </div>
              ))}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Correct Answer</label>
              <input
                type="text"
                value={editingQuestion.correctAnswer}
                onChange={e => setEditingQuestion({ ...editingQuestion, correctAnswer: e.target.value })}
                className="w-full p-2 text-xs rounded-lg border border-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Explanation</label>
              <textarea
                rows={2}
                value={editingQuestion.explanation}
                onChange={e => setEditingQuestion({ ...editingQuestion, explanation: e.target.value })}
                className="w-full p-2 text-xs rounded-lg border border-slate-300"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                onClick={() => setEditingQuestion(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEditedQuestion}
                className="px-5 py-2 rounded-lg bg-blue-900 text-white text-xs font-bold"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
