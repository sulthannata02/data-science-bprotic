'use client';

import React, { useState, useEffect } from 'react';
import { Meeting } from '@/types/course';
import { meetingsData } from '@/data/courseData';
import { CodeBlock } from '@/components/CodeBlock';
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
  Layers,
  ChevronDown,
  Database,
  Sparkles,
  AlertTriangle,
} from 'lucide-react';

interface MeetingViewerProps {
  meeting: Meeting;
  onSelectMeeting: (id: number) => void;
  onOpenResource: (resource: {
    title: string;
    filename: string;
    type: 'pdf' | 'code';
    fileSize?: string;
    downloadUrl?: string;
  }) => void;
}

export function MeetingViewer({ meeting, onSelectMeeting, onOpenResource }: MeetingViewerProps) {
  const { isMeetingCompleted, toggleMeetingCompletion } = useProgress();
  const isDone = isMeetingCompleted(meeting.id);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    setIsDropdownOpen(false);
  }, [meeting.id]);

  const prevMeetingId = meeting.id > 1 ? meeting.id - 1 : null;
  const nextMeetingId = meeting.id < 9 ? meeting.id + 1 : null;

  return (
    <article className="meeting-viewer-container" id="materi">
      {/* Quick Meeting Jump Dropdown & Ribbon */}
      <div className="quick-switch-bar p-3 rounded-4 mb-4 bg-glass border border-subtle">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
          <div className="d-flex align-items-center gap-2">
            <Layers size={18} className="text-accent flex-shrink-0" />
            <div className="custom-dropdown position-relative w-100 w-md-auto">
              <button
                className="btn-dropdown-select d-flex align-items-center justify-content-between gap-3 text-start"
                type="button"
                id="dropdownMeetingSelect"
                onClick={() => setIsDropdownOpen((prev) => !prev)}
                aria-expanded={isDropdownOpen}
              >
                <span className="fw-semibold text-sm">
                  Pertemuan {meeting.weekNumber}: {meeting.title}
                </span>
                <ChevronDown size={16} className={`text-secondary transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              {isDropdownOpen && (
                <ul className="custom-dropdown-menu shadow-lg border border-subtle" aria-labelledby="dropdownMeetingSelect">
                  {Object.values(meetingsData).map((m) => (
                    <li key={m.id}>
                      <button
                        className={`custom-dropdown-item d-flex align-items-center justify-content-between ${
                          m.id === meeting.id ? 'active' : ''
                        }`}
                        onClick={() => {
                          onSelectMeeting(m.id);
                          setIsDropdownOpen(false);
                        }}
                      >
                        <span className="text-sm">
                          P{m.weekNumber}: {m.title}
                        </span>
                        {isMeetingCompleted(m.id) && (
                          <CheckCircle2 size={14} className="text-success ms-2" />
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* 9 Meetings Quick Switch Ribbon */}
        <div className="quick-jump-ribbon d-flex align-items-center gap-2 mt-3 overflow-x-auto pb-1">
          {Object.values(meetingsData).map((m) => {
            const isSelected = m.id === meeting.id;
            const isMCompleted = isMeetingCompleted(m.id);
            return (
              <button
                key={m.id}
                className={`quick-meeting-btn phase-${m.phaseId} ${isSelected ? 'active' : ''} ${
                  isMCompleted ? 'is-completed' : ''
                }`}
                onClick={() => onSelectMeeting(m.id)}
                title={`P${m.id}: ${m.title}`}
              >
                <span className="p-num">P{m.id}</span>
                <span className="p-label d-none d-lg-inline ms-1">
                  {m.id === 1 && 'Ingestion & Wrangling'}
                  {m.id === 2 && 'Preprocessing & Imputer'}
                  {m.id === 3 && 'Statistical EDA'}
                  {m.id === 4 && 'ML & Text Cleaning'}
                  {m.id === 5 && 'BoW & TF-IDF'}
                  {m.id === 6 && 'Naïve Bayes & Eval'}
                  {m.id === 7 && 'Neural Net & Embedding'}
                  {m.id === 8 && 'BERT, GPT & LLM'}
                  {m.id === 9 && 'LoRA & Gradio Demo'}
                </span>
                {isMCompleted && <CheckCircle2 size={13} className="text-success ms-1 flex-shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Header Banner */}
      <header className="meeting-viewer-header p-3 p-sm-4 p-md-5 rounded-4 mb-4 border border-subtle">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
          <div className="d-flex flex-wrap align-items-center gap-2">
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

        <h1 className="meeting-main-title fw-extrabold mb-3">{meeting.title}</h1>
        <p className="meeting-lead text-secondary mb-4">{meeting.subtitle}</p>

        {/* Action Toolbar */}
        <div className="d-flex flex-column flex-sm-row flex-wrap align-items-stretch align-items-sm-center justify-content-between gap-3 pt-3 border-top border-subtle">
          <div className="d-flex flex-wrap gap-2">
            {meeting.pdfResource && (
              <button
                className="btn-action-tool btn-tool-pdf flex-grow-1 flex-sm-grow-0 justify-content-center"
                onClick={() =>
                  onOpenResource({
                    title: meeting.pdfResource!.title,
                    filename: meeting.pdfResource!.filename,
                    type: 'pdf',
                    fileSize: meeting.pdfResource!.fileSize,
                    downloadUrl: meeting.pdfResource!.downloadUrl,
                  })
                }
                title="Download Slide Presentasi PDF"
              >
                <FileText size={16} className="text-danger flex-shrink-0" />
                <span>Download Slide (PDF)</span>
              </button>
            )}

            {meeting.codeResource && (
              <button
                className="btn-action-tool btn-tool-code flex-grow-1 flex-sm-grow-0 justify-content-center"
                onClick={() =>
                  onOpenResource({
                    title: meeting.codeResource!.title,
                    filename: meeting.codeResource!.filename,
                    type: 'code',
                  })
                }
                title="Download Starter Code / Buka di Google Colab"
              >
                <Code2 size={16} className="text-info flex-shrink-0" />
                <span>Starter Code (.ipynb)</span>
              </button>
            )}

            {meeting.id === 2 && (
              <a
                href="/materials/dataset/data_nasabah_kredit.csv"
                download="data_nasabah_kredit.csv"
                className="btn-action-tool btn-tool-dataset flex-grow-1 flex-sm-grow-0 justify-content-center"
                title="Download Dataset Mentah (data_nasabah_kredit.csv)"
              >
                <Database size={16} className="text-warning flex-shrink-0" />
                <span>Dataset Nasabah (.csv)</span>
              </a>
            )}
          </div>

          {/* Mark as Completed Button */}
          <button
            className={`btn-toggle-complete flex-grow-1 flex-sm-grow-0 justify-content-center ${isDone ? 'completed' : ''}`}
            onClick={() => toggleMeetingCompletion(meeting.id)}
          >
            {isDone ? (
              <>
                <CheckCircle2 size={18} className="text-success flex-shrink-0" />
                <span>Pertemuan Ini Selesai</span>
              </>
            ) : (
              <>
                <CheckCircle size={18} className="flex-shrink-0" />
                <span>Tandai Selesai</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Key Topics Bar */}
      {meeting.keyTopics && meeting.keyTopics.length > 0 && (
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
      )}

      {/* Overview Lead-in */}
      {meeting.overview && (
        <div className="overview-card py-4 mb-4 border-bottom border-subtle">
          <div className="d-flex align-items-center gap-2 mb-2 text-accent fw-bold">
            <BookOpen size={18} />
            <span>Pengantar & Tujuan Pembelajaran</span>
          </div>
          <p className="mb-0 text-secondary lh-lg">{meeting.overview}</p>
        </div>
      )}

      {/* Materi Pembelajaran & Cuplikan Code Praktik */}
      {meeting.sections.length === 0 ? (
        <div className="empty-materi-box text-center p-5 rounded-4 border border-subtle my-5">
          <div className="empty-materi-icon mb-3 mx-auto">
            <Code2 size={32} className="text-accent" />
          </div>
          <span className="badge-upcoming mb-2">Akan Diperbarui Berkala</span>
          <h2 className="empty-materi-title fw-bold mb-2">
            Materi & Cuplikan Kode Belum Tersedia
          </h2>
          <p className="empty-materi-desc text-secondary mx-auto mb-0">
            Materi pembelajaran dan cuplikan kode praktik untuk laptop peserta pada pertemuan ini sedang disiapkan dan akan diunggah secara bertahap menjelang jadwal sesi pelatihan.
          </p>
        </div>
      ) : (
        <div className="sections-container mb-5">
          {meeting.sections.map((section) => (
            <section key={section.step} className="meeting-step-section py-5 border-bottom border-subtle">
              {/* Step Header */}
              <div className="d-flex flex-wrap align-items-center gap-2 gap-sm-3 mb-3">
                <span className="step-badge flex-shrink-0">Bagian {section.step}</span>
                <h2 className="step-title fw-bold mb-0">{section.title}</h2>
              </div>

              {/* Penjelasan Materi */}
              <p className="step-description text-secondary mb-4">{section.description}</p>

              {/* Poin Kunci & Konsep Inti */}
              {section.keyPoints && section.keyPoints.length > 0 && (
                <div className="key-points-card p-3 p-md-4 rounded-3 mb-4">
                  <div className="d-flex align-items-center gap-2 mb-2 text-xs fw-bold text-accent text-uppercase">
                    <CheckCircle2 size={15} />
                    <span>Poin Kunci & Konsep Utama</span>
                  </div>
                  <ul className="key-points-list list-unstyled mb-0 d-flex flex-column gap-2">
                    {section.keyPoints.map((point, idx) => (
                      <li key={idx} className="key-point-item d-flex align-items-start gap-2">
                        <span className="key-point-bullet flex-shrink-0 mt-1">•</span>
                        <span className="text-sm text-secondary">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Alert Callout Box */}
              {section.alertBox && (
                <div className={`alert-box alert-${section.alertBox.type} p-3 p-md-4 rounded-3 mb-4`}>
                  <div className="d-flex align-items-start gap-3">
                    <div className="alert-icon-wrapper flex-shrink-0 mt-1">
                      {section.alertBox.type === 'tip' && <Sparkles size={18} className="text-warning" />}
                      {section.alertBox.type === 'note' && <BookOpen size={18} className="text-accent" />}
                      {section.alertBox.type === 'warning' && <AlertTriangle size={18} className="text-danger" />}
                    </div>
                    <div>
                      <h6 className="alert-title fw-bold mb-1">{section.alertBox.title}</h6>
                      <p className="alert-message mb-0 text-sm">{section.alertBox.message}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Cuplikan Code Praktik Peserta */}
              {section.codeSnippet && (
                <div className="practice-code-wrapper mt-3">
                  <div className="d-flex align-items-center justify-content-between mb-2">
                    <span className="text-xs fw-bold text-accent text-uppercase">
                      💻 Cuplikan Kode Praktik (Jalankan di Laptop Kamu)
                    </span>
                  </div>
                  <CodeBlock
                    language={section.codeSnippet.language}
                    filename={section.codeSnippet.filename}
                    code={section.codeSnippet.code}
                    output={section.codeSnippet.output}
                    explanation={section.codeSnippet.explanation}
                  />
                </div>
              )}
            </section>
          ))}
        </div>
      )}

      {/* Bottom Prev / Next Navigation Bar */}
      <nav className="meeting-bottom-nav p-3 rounded-4 bg-glass border border-subtle mb-5">
        <div className="d-flex justify-content-between align-items-center gap-2">
          {prevMeetingId ? (
            <button
              className="btn-nav-prev flex-grow-1 flex-sm-grow-0"
              onClick={() => {
                onSelectMeeting(prevMeetingId);
                window.scrollTo({ top: 380, behavior: 'smooth' });
              }}
            >
              <ArrowLeft size={16} className="me-1 me-sm-2" />
              <span className="d-none d-sm-inline">Pertemuan </span>
              <span>P{prevMeetingId}</span>
            </button>
          ) : (
            <div className="flex-grow-1 flex-sm-grow-0" />
          )}

          <a href="#roadmap" className="btn-nav-roadmap text-secondary text-sm text-decoration-none d-none d-md-inline-block">
            Peta Roadmap 9 Pertemuan
          </a>

          {nextMeetingId ? (
            <button
              className="btn-nav-next flex-grow-1 flex-sm-grow-0 justify-content-end"
              onClick={() => {
                onSelectMeeting(nextMeetingId);
                window.scrollTo({ top: 380, behavior: 'smooth' });
              }}
            >
              <span className="d-none d-sm-inline">Pertemuan </span>
              <span>P{nextMeetingId}</span>
              <ArrowRight size={16} className="ms-1 ms-sm-2" />
            </button>
          ) : (
            <div className="flex-grow-1 flex-sm-grow-0" />
          )}
        </div>
        <div className="text-center mt-3 pt-2 border-top border-subtle d-md-none">
          <a href="#roadmap" className="btn-nav-roadmap text-secondary text-xs text-decoration-none">
            Lihat Peta Roadmap 9 Pertemuan →
          </a>
        </div>
      </nav>
    </article>
  );
}
