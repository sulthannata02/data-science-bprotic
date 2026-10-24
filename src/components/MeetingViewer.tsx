'use client';

import React from 'react';
import { Meeting } from '@/types/course';
import { meetingsData } from '@/data/courseData';
import { CodeBlock } from '@/components/CodeBlock';
import { QuizCheckpoint } from '@/components/QuizCheckpoint';
import { useProgress } from '@/context/ProgressContext';
import {
  FileText,
  Code2,
  CheckCircle,
  CheckCircle2,
  Clock,
  BarChart2,
  BookOpen,
  ArrowLeft,
  ArrowRight,
  Info,
  Lightbulb,
  AlertTriangle,
  Award,
  Layers,
  ChevronDown,
} from 'lucide-react';

interface MeetingViewerProps {
  meeting: Meeting;
  onSelectMeeting: (id: number) => void;
  onOpenResource: (resource: {
    title: string;
    filename: string;
    type: 'pdf' | 'code';
    fileSize?: string;
  }) => void;
}

export function MeetingViewer({ meeting, onSelectMeeting, onOpenResource }: MeetingViewerProps) {
  const { isMeetingCompleted, toggleMeetingCompletion } = useProgress();
  const isDone = isMeetingCompleted(meeting.id);

  const prevMeetingId = meeting.id > 1 ? meeting.id - 1 : null;
  const nextMeetingId = meeting.id < 9 ? meeting.id + 1 : null;

  return (
    <article className="meeting-viewer-container" id="materi">
      {/* Top Meeting Switcher Ribbon (Relocated here from navbar for maximum cleanliness) */}
      <div className="meeting-switcher-card p-3 p-md-4 rounded-4 mb-4 border border-subtle bg-glass shadow-sm">
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
          <div className="d-flex align-items-center gap-2">
            <span className="switcher-icon-tag">
              <Layers size={18} />
            </span>
            <div>
              <span className="switcher-title fw-bold text-sm d-block">Pilih Materi Pertemuan:</span>
              <span className="text-xs text-secondary">
                Klik tombol di bawah atau gunakan menu dropdown untuk berpindah materi
              </span>
            </div>
          </div>

          {/* Quick Select Dropdown */}
          <div className="meeting-direct-select">
            <div className="custom-select-wrapper">
              <select
                className="custom-select-field"
                value={meeting.id}
                onChange={(e) => onSelectMeeting(Number(e.target.value))}
                aria-label="Pilih Pertemuan"
              >
                {Object.values(meetingsData).map((m) => {
                  const isMCompleted = isMeetingCompleted(m.id);
                  return (
                    <option key={m.id} value={m.id}>
                      {isMCompleted ? '✓ ' : ''}Pertemuan {m.weekNumber}: {m.title}
                    </option>
                  );
                })}
              </select>
              <ChevronDown size={14} className="select-chevron" />
            </div>
          </div>
        </div>

        {/* 9 Meeting Interactive Buttons Ribbon */}
        <div className="meeting-pills-row mt-3 pt-3 border-top border-subtle d-flex flex-wrap gap-2">
          {Object.values(meetingsData).map((m) => {
            const isActive = m.id === meeting.id;
            const isMCompleted = isMeetingCompleted(m.id);
            return (
              <button
                key={m.id}
                type="button"
                className={`meeting-ribbon-btn phase-${m.phaseId} ${isActive ? 'active' : ''} ${
                  isMCompleted ? 'completed' : ''
                }`}
                onClick={() => onSelectMeeting(m.id)}
                title={`Pertemuan ${m.weekNumber}: ${m.title}`}
              >
                <span className="ribbon-p-num">P{m.weekNumber}</span>
                <span className="ribbon-short-title d-none d-sm-inline">
                  {m.id === 1 && 'NumPy'}
                  {m.id === 2 && 'Pandas'}
                  {m.id === 3 && 'EDA & Viz'}
                  {m.id === 4 && 'Regresi'}
                  {m.id === 5 && 'Klasifikasi'}
                  {m.id === 6 && 'Clustering'}
                  {m.id === 7 && 'Neural Net'}
                  {m.id === 8 && 'NLP Text'}
                  {m.id === 9 && 'AI Capstone'}
                </span>
                {isMCompleted && <CheckCircle2 size={13} className="text-success ms-1 flex-shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Header Banner */}
      <header className="meeting-viewer-header p-4 p-md-5 rounded-4 mb-4 border border-subtle">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
          <div className="d-flex align-items-center gap-2">
            <span className={`phase-badge-pill phase-${meeting.phaseId}`}>
              Fase {meeting.phaseId.toUpperCase()} • Sesi {meeting.phaseMeetingNumber}/3
            </span>
            <span className="week-number-pill">Pertemuan {meeting.weekNumber}</span>
          </div>

          <div className="d-flex align-items-center gap-3 text-secondary text-sm">
            <span className="d-flex align-items-center gap-1">
              <Clock size={15} /> {meeting.duration}
            </span>
            <span className="d-flex align-items-center gap-1">
              <BarChart2 size={15} /> Level: {meeting.level}
            </span>
          </div>
        </div>

        <h1 className="meeting-main-title fw-extrabold text-white mb-3">{meeting.title}</h1>
        <p className="meeting-lead text-secondary mb-4">{meeting.subtitle}</p>

        {/* Action Toolbar */}
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pt-3 border-top border-subtle">
          <div className="d-flex flex-wrap gap-2">
            <button
              className="btn-action-tool btn-tool-pdf"
              onClick={() =>
                onOpenResource({
                  title: meeting.pdfResource.title,
                  filename: meeting.pdfResource.filename,
                  type: 'pdf',
                  fileSize: meeting.pdfResource.fileSize,
                })
              }
              title="Download Slide Presentasi PDF"
            >
              <FileText size={16} className="text-danger" />
              <span>Download Slide (PDF)</span>
            </button>

            <button
              className="btn-action-tool btn-tool-code"
              onClick={() =>
                onOpenResource({
                  title: meeting.codeResource.title,
                  filename: meeting.codeResource.filename,
                  type: 'code',
                })
              }
              title="Download Starter Code / Buka di Google Colab"
            >
              <Code2 size={16} className="text-info" />
              <span>Starter Code (.ipynb)</span>
            </button>
          </div>

          {/* Mark as Completed Button */}
          <button
            className={`btn-toggle-complete ${isDone ? 'completed' : ''}`}
            onClick={() => toggleMeetingCompletion(meeting.id)}
          >
            {isDone ? (
              <>
                <CheckCircle2 size={18} className="text-success" />
                <span>Pertemuan Ini Selesai</span>
              </>
            ) : (
              <>
                <CheckCircle size={18} />
                <span>Tandai Selesai</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Key Topics Bar */}
      <div className="p-3 rounded-3 mb-4 bg-glass border border-subtle">
        <div className="d-flex flex-wrap align-items-center gap-2">
          <span className="text-xs fw-bold text-accent text-uppercase me-2">Topik Kunci:</span>
          {meeting.keyTopics.map((topic, idx) => (
            <span key={idx} className="topic-chip">
              {topic}
            </span>
          ))}
        </div>
      </div>

      {/* Overview Card */}
      <div className="overview-card p-4 rounded-4 mb-5 border border-subtle">
        <div className="d-flex align-items-center gap-2 mb-2 text-accent fw-bold">
          <BookOpen size={18} />
          <span>Pengantar & Tujuan Pembelajaran</span>
        </div>
        <p className="mb-0 text-secondary lh-lg">{meeting.overview}</p>
      </div>

      {/* Sections List */}
      <div className="sections-container mb-5">
        {meeting.sections.map((section) => (
          <section key={section.step} className="meeting-step-section p-4 p-md-5 rounded-4 mb-4 border border-subtle">
            {/* Step Header */}
            <div className="d-flex align-items-center gap-3 mb-3">
              <span className="step-badge">Tahap {section.step}</span>
              <h2 className="step-title fw-bold mb-0 text-white">{section.title}</h2>
            </div>

            <p className="step-description text-secondary mb-4">{section.description}</p>

            {/* Key Bullet Points */}
            {section.keyPoints && section.keyPoints.length > 0 && (
              <div className="key-points-box p-3 rounded-3 mb-4">
                <h6 className="fw-bold text-accent text-sm mb-2">Poin Penting Konsep:</h6>
                <ul className="mb-0 ps-3 text-secondary text-sm">
                  {section.keyPoints.map((pt, i) => (
                    <li key={i} className="mb-1">
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Code Snippet */}
            {section.codeSnippet && (
              <CodeBlock
                language={section.codeSnippet.language}
                filename={section.codeSnippet.filename}
                code={section.codeSnippet.code}
                output={section.codeSnippet.output}
                explanation={section.codeSnippet.explanation}
              />
            )}

            {/* Alert Box */}
            {section.alertBox && (
              <div className={`alert-box alert-${section.alertBox.type} p-3 rounded-3 mt-4`}>
                <div className="d-flex gap-2">
                  {section.alertBox.type === 'tip' && <Lightbulb size={18} className="text-warning flex-shrink-0 mt-1" />}
                  {section.alertBox.type === 'warning' && <AlertTriangle size={18} className="text-danger flex-shrink-0 mt-1" />}
                  {section.alertBox.type === 'note' && <Info size={18} className="text-info flex-shrink-0 mt-1" />}
                  <div>
                    <h6 className="fw-bold mb-1 text-sm">{section.alertBox.title}</h6>
                    <p className="mb-0 text-secondary text-sm">{section.alertBox.message}</p>
                  </div>
                </div>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Interactive Quiz Checkpoint */}
      {meeting.quiz && <QuizCheckpoint quiz={meeting.quiz} weekNumber={meeting.weekNumber} />}

      {/* Case Study / Tugas Praktikum Card */}
      <section className="case-study-card p-4 p-md-5 rounded-4 mb-5 border border-primary-subtle shadow-lg">
        <div className="d-flex align-items-center gap-2 mb-3">
          <Award size={24} className="text-accent" />
          <h3 className="case-study-title fw-bold text-white mb-0">{meeting.caseStudy.title}</h3>
        </div>

        <p className="case-study-desc text-secondary mb-4">{meeting.caseStudy.description}</p>

        {meeting.caseStudy.datasetInfo && (
          <div className="dataset-info-box p-3 rounded-3 mb-4">
            <h6 className="fw-bold text-sm text-info mb-1">Informasi Dataset:</h6>
            <p className="mb-0 text-xs text-secondary">{meeting.caseStudy.datasetInfo}</p>
          </div>
        )}

        <div className="instructions-container p-4 rounded-3 mb-4">
          <h5 className="fw-bold text-white text-sm mb-3">Instruksi Pengerjaan Praktikum:</h5>
          <ol className="mb-0 ps-3 text-secondary text-sm">
            {meeting.caseStudy.instructions.map((inst, i) => (
              <li key={i} className="mb-2">
                {inst}
              </li>
            ))}
          </ol>
        </div>

        <div className="expected-output-box p-3 rounded-3 mb-3">
          <span className="fw-bold text-xs text-accent text-uppercase">Hasil Luaran yang Diharapkan:</span>
          <p className="mb-0 text-secondary text-sm mt-1">{meeting.caseStudy.expectedOutput}</p>
        </div>

        {meeting.caseStudy.hints && meeting.caseStudy.hints.length > 0 && (
          <details className="case-hints-details p-3 rounded-3">
            <summary className="fw-semibold text-sm cursor-pointer text-accent">
              💡 Petunjuk & Kode Bantuan (Klik untuk Melihat)
            </summary>
            <ul className="mt-2 mb-0 ps-3 text-secondary text-xs">
              {meeting.caseStudy.hints.map((hint, i) => (
                <li key={i} className="mb-1">
                  {hint}
                </li>
              ))}
            </ul>
          </details>
        )}
      </section>

      {/* Bottom Prev / Next Navigation Bar */}
      <nav className="meeting-bottom-nav d-flex justify-content-between align-items-center p-3 rounded-4 bg-glass border border-subtle mb-5">
        {prevMeetingId ? (
          <button
            className="btn-nav-prev"
            onClick={() => {
              onSelectMeeting(prevMeetingId);
              window.scrollTo({ top: 380, behavior: 'smooth' });
            }}
          >
            <ArrowLeft size={16} className="me-2" />
            <span>Pertemuan {prevMeetingId}</span>
          </button>
        ) : (
          <div />
        )}

        <a href="#roadmap" className="btn-nav-roadmap text-secondary text-sm text-decoration-none">
          Peta Roadmap 9 Pertemuan
        </a>

        {nextMeetingId ? (
          <button
            className="btn-nav-next"
            onClick={() => {
              onSelectMeeting(nextMeetingId);
              window.scrollTo({ top: 380, behavior: 'smooth' });
            }}
          >
            <span>Pertemuan {nextMeetingId}</span>
            <ArrowRight size={16} className="ms-2" />
          </button>
        ) : (
          <div />
        )}
      </nav>
    </article>
  );
}
