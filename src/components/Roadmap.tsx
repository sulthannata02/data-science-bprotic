'use client';

import React from 'react';
import { meetingsData, phasesData } from '@/data/courseData';
import { PhaseId, Meeting } from '@/types/course';
import { useProgress } from '@/context/ProgressContext';
import { CheckCircle2, Clock, BarChart2, ArrowRight, Map, Sparkles, Database, Cpu } from 'lucide-react';

interface RoadmapProps {
  onSelectMeeting: (meetingId: number) => void;
  selectedPhaseFilter: PhaseId | 'all';
  onSelectPhaseFilter: (phase: PhaseId | 'all') => void;
}

export function Roadmap({
  onSelectMeeting,
  selectedPhaseFilter,
  onSelectPhaseFilter,
}: RoadmapProps) {
  const { isMeetingCompleted } = useProgress();

  const filteredMeetings = Object.values(meetingsData).filter((m) => {
    if (selectedPhaseFilter === 'all') return true;
    return m.phaseId === selectedPhaseFilter;
  });

  return (
    <section className="roadmap-section py-5" id="roadmap">
      <div className="container px-3 px-lg-4">
        {/* Section Title */}
        <div className="text-center mb-5">
          <span className="badge-section-pill mb-2">
            <Map size={14} className="me-1" /> Roadmap Kurikulum 9 Pertemuan
          </span>
          <h2 className="section-title fw-bold text-white mb-3">
            Peta Pembelajaran Terstruktur (3 Fase)
          </h2>
          <p className="section-subtitle mx-auto text-secondary">
            Disusun secara berjenjang dari pembersihan data mentah hingga pengembangan solusi AI modern siap demo.
          </p>

          {/* Filter Pills */}
          <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
            <button
              className={`filter-chip ${selectedPhaseFilter === 'all' ? 'active' : ''}`}
              onClick={() => onSelectPhaseFilter('all')}
            >
              Semua Pertemuan (1 - 9)
            </button>
            <button
              className={`filter-chip chip-data ${selectedPhaseFilter === 'data' ? 'active' : ''}`}
              onClick={() => onSelectPhaseFilter('data')}
            >
              <Database size={14} className="me-1" /> Fase 1: Data (1 - 3)
            </button>
            <button
              className={`filter-chip chip-ml ${selectedPhaseFilter === 'ml' ? 'active' : ''}`}
              onClick={() => onSelectPhaseFilter('ml')}
            >
              <Cpu size={14} className="me-1" /> Fase 2: Machine Learning (4 - 6)
            </button>
            <button
              className={`filter-chip chip-ai ${selectedPhaseFilter === 'ai' ? 'active' : ''}`}
              onClick={() => onSelectPhaseFilter('ai')}
            >
              <Sparkles size={14} className="me-1" /> Fase 3: AI (7 - 9)
            </button>
          </div>
        </div>

        {/* Grid of Meeting Cards */}
        <div className="row g-4 mb-5">
          {filteredMeetings.map((meeting) => {
            const isDone = isMeetingCompleted(meeting.id);
            return (
              <div key={meeting.id} className="col-md-6 col-lg-4">
                <div
                  className={`meeting-card h-100 p-4 rounded-4 d-flex flex-column phase-${meeting.phaseId} ${
                    isDone ? 'completed-card' : ''
                  }`}
                  onClick={() => onSelectMeeting(meeting.id)}
                >
                  {/* Top Bar: Week Badge, Phase, Status */}
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="meeting-badge">Pertemuan {meeting.weekNumber}</span>
                    <div className="d-flex align-items-center gap-2">
                      <span className={`phase-pill phase-${meeting.phaseId}`}>
                        Fase {meeting.phaseId.toUpperCase()}
                      </span>
                      {isDone && (
                        <span className="badge-done" title="Sudah Selesai Dipelajari">
                          <CheckCircle2 size={16} className="text-success" />
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="meeting-title fw-bold mb-2">{meeting.title}</h3>
                  <p className="meeting-subtitle text-secondary text-sm mb-3 flex-grow-1">
                    {meeting.subtitle}
                  </p>

                  {/* Key Topic Pills */}
                  <div className="d-flex flex-wrap gap-1 mb-4">
                    {meeting.keyTopics.slice(0, 3).map((topic, i) => (
                      <span key={i} className="topic-pill">
                        {topic}
                      </span>
                    ))}
                    {meeting.keyTopics.length > 3 && (
                      <span className="topic-pill topic-pill-more">
                        +{meeting.keyTopics.length - 3} topik
                      </span>
                    )}
                  </div>

                  {/* Footer Meta & Button */}
                  <div className="meeting-card-footer pt-3 border-top border-subtle d-flex align-items-center justify-content-between mt-auto">
                    <div className="d-flex align-items-center gap-3 text-xs text-secondary">
                      <span className="d-flex align-items-center gap-1">
                        <Clock size={13} /> {meeting.duration}
                      </span>
                      <span className="d-flex align-items-center gap-1">
                        <BarChart2 size={13} /> {meeting.level}
                      </span>
                    </div>

                    <button className="btn-open-meeting" aria-label={`Buka materi Pertemuan ${meeting.weekNumber}`}>
                      <span>Buka Materi</span>
                      <ArrowRight size={14} className="ms-1" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Comparison Matrix Table (Fase 1 vs Fase 2 vs Fase 3) */}
        <div className="matrix-table-card rounded-4 p-4 shadow-lg border border-subtle">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 mb-4">
            <div>
              <h3 className="fw-bold text-white mb-1">
                <Map size={20} className="me-2 text-accent" />
                Matriks Komparasi 3 Fase Kurikulum
              </h3>
              <p className="text-secondary text-sm mb-0">
                Peta kurikulum komparatif agar mahasiswa memahami kesinambungan antara Data, Machine Learning, dan AI.
              </p>
            </div>
            <span className="badge-integrated">9 Pertemuan Terintegrasi</span>
          </div>

          <div className="table-responsive">
            <table className="table-custom w-100">
              <thead>
                <tr>
                  <th style={{ width: '12%' }}>Minggu / Sesi</th>
                  <th style={{ width: '28%' }} className="th-data">
                    <Database size={14} className="me-1" /> Fase 1: Data
                  </th>
                  <th style={{ width: '30%' }} className="th-ml">
                    <Cpu size={14} className="me-1" /> Fase 2: Machine Learning
                  </th>
                  <th style={{ width: '30%' }} className="th-ai">
                    <Sparkles size={14} className="me-1" /> Fase 3: AI Modern
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="td-week fw-bold">Sesi 1 (P1, P4, P7)</td>
                  <td onClick={() => onSelectMeeting(1)} className="td-clickable">
                    <strong className="text-primary-text">P1: Data Ingestion & Wrangling</strong>
                    <p className="text-secondary text-xs mb-0 mt-1">Scraping (BeautifulSoup), SQL Query, dan Pandas Ingestion.</p>
                  </td>
                  <td onClick={() => onSelectMeeting(4)} className="td-clickable">
                    <strong className="text-primary-text">P4: ML Fundamentals & NLP Basic</strong>
                    <p className="text-secondary text-xs mb-0 mt-1">Konsep ML, Pipeline ML, Text Cleaning, dan Tokenization.</p>
                  </td>
                  <td onClick={() => onSelectMeeting(7)} className="td-clickable">
                    <strong className="text-primary-text">P7: Deep Learning & Word Embedding</strong>
                    <p className="text-secondary text-xs mb-0 mt-1">Neural Network, keterbatasan BoW, dan Word Embedding.</p>
                  </td>
                </tr>
                <tr>
                  <td className="td-week fw-bold">Sesi 2 (P2, P5, P8)</td>
                  <td onClick={() => onSelectMeeting(2)} className="td-clickable">
                    <strong className="text-primary-text">P2: Preprocessing & Feature Eng.</strong>
                    <p className="text-secondary text-xs mb-0 mt-1">Penanganan Outlier IQR, KNN Imputer, Scaling & Encoding.</p>
                  </td>
                  <td onClick={() => onSelectMeeting(5)} className="td-clickable">
                    <strong className="text-primary-text">P5: Feature Engineering (BoW & TF-IDF)</strong>
                    <p className="text-secondary text-xs mb-0 mt-1">Representasi teks ke numerik (Bag of Words & TF-IDF).</p>
                  </td>
                  <td onClick={() => onSelectMeeting(8)} className="td-clickable">
                    <strong className="text-primary-text">P8: Transformer, BERT, GPT & LLM</strong>
                    <p className="text-secondary text-xs mb-0 mt-1">Self-Attention, arsitektur BERT/GPT, dan inferensi HuggingFace.</p>
                  </td>
                </tr>
                <tr>
                  <td className="td-week fw-bold">Sesi 3 (P3, P6, P9)</td>
                  <td onClick={() => onSelectMeeting(3)} className="td-clickable">
                    <strong className="text-primary-text">P3: Statistical EDA & Wrap-up</strong>
                    <p className="text-secondary text-xs mb-0 mt-1">Univariate, Bivariate, Multivariate, dan Master Pipeline.</p>
                  </td>
                  <td onClick={() => onSelectMeeting(6)} className="td-clickable">
                    <strong className="text-primary-text">P6: Naïve Bayes & Evaluation</strong>
                    <p className="text-secondary text-xs mb-0 mt-1">Training Naïve Bayes, Confusion Matrix, Precision, Recall, & F1.</p>
                  </td>
                  <td onClick={() => onSelectMeeting(9)} className="td-clickable">
                    <strong className="text-primary-text">P9: Fine-Tuning LoRA & Gradio Demo</strong>
                    <p className="text-secondary text-xs mb-0 mt-1">QLoRA 4-bit, HuggingFace fine-tuning, dan web demo Gradio.</p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
