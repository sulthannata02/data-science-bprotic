'use client';

import React from 'react';
import { useProgress } from '@/context/ProgressContext';
import { meetingsData } from '@/data/courseData';
import { CheckCircle2, Circle, Award, BookOpen, Database, Cpu, Sparkles, ArrowRight } from 'lucide-react';

interface ProgressViewProps {
  onSelectMeeting: (id: number) => void;
}

export function ProgressView({ onSelectMeeting }: ProgressViewProps) {
  const { completedCount, totalMeetings, completionPercentage, isMeetingCompleted, toggleMeetingCompletion } = useProgress();

  const phase1Meetings = [1, 2, 3];
  const phase2Meetings = [4, 5, 6];
  const phase3Meetings = [7, 8, 9];

  const phase1Done = phase1Meetings.filter((id) => isMeetingCompleted(id)).length;
  const phase2Done = phase2Meetings.filter((id) => isMeetingCompleted(id)).length;
  const phase3Done = phase3Meetings.filter((id) => isMeetingCompleted(id)).length;

  return (
    <div className="progress-view-container animate-fade-in">
      {/* Overview Banner */}
      <div className="progress-hero-banner p-4 p-md-5 rounded-4 mb-4">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
          <div>
            <span className="badge-pill-orange mb-2 d-inline-block">
              <Award size={14} className="me-1" /> Pelacak Kemajuan Belajar
            </span>
            <h2 className="fw-bold mb-2 text-white">Status Kurikulum Data Science & AI</h2>
            <p className="text-white-subtle mb-0" style={{ maxWidth: '520px' }}>
              Pantau penyelesaian modul dari 3 Fase: Fondasi Data, Machine Learning prediktif, hingga Modern AI.
            </p>
          </div>

          <div className="progress-stat-box text-center p-3 rounded-4">
            <div className="progress-stat-percent">{completionPercentage}%</div>
            <div className="text-xs text-white-subtle fw-semibold mt-1">
              {completedCount} dari {totalMeetings} Selesai
            </div>
            <div className="progress-stat-bar mt-2">
              <div
                className="progress-stat-fill"
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Phases Milestone Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-4">
          <div className="phase-progress-card p-3 rounded-4 border">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <div className="d-flex align-items-center gap-2">
                <div className="phase-icon-circle phase-data">
                  <Database size={16} />
                </div>
                <div>
                  <h6 className="fw-bold mb-0">Fase 1: Data</h6>
                  <span className="text-xs text-secondary">P1 - P3 (Ingestion & EDA)</span>
                </div>
              </div>
              <span className="badge-count">{phase1Done}/3</span>
            </div>
            <div className="progress-mini-track">
              <div
                className="progress-mini-fill bg-info"
                style={{ width: `${(phase1Done / 3) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="phase-progress-card p-3 rounded-4 border">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <div className="d-flex align-items-center gap-2">
                <div className="phase-icon-circle phase-ml">
                  <Cpu size={16} />
                </div>
                <div>
                  <h6 className="fw-bold mb-0">Fase 2: ML</h6>
                  <span className="text-xs text-secondary">P4 - P6 (Text & Modeling)</span>
                </div>
              </div>
              <span className="badge-count">{phase2Done}/3</span>
            </div>
            <div className="progress-mini-track">
              <div
                className="progress-mini-fill bg-purple"
                style={{ width: `${(phase2Done / 3) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="phase-progress-card p-3 rounded-4 border">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <div className="d-flex align-items-center gap-2">
                <div className="phase-icon-circle phase-ai">
                  <Sparkles size={16} />
                </div>
                <div>
                  <h6 className="fw-bold mb-0">Fase 3: AI</h6>
                  <span className="text-xs text-secondary">P7 - P9 (LLM & LoRA)</span>
                </div>
              </div>
              <span className="badge-count">{phase3Done}/3</span>
            </div>
            <div className="progress-mini-track">
              <div
                className="progress-mini-fill bg-pink"
                style={{ width: `${(phase3Done / 3) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Checklist of 9 Meetings */}
      <div className="card-custom p-4 rounded-4 border">
        <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
          <BookOpen size={18} className="text-primary-color" />
          <span>Daftar Checklist 9 Pertemuan Praktikum</span>
        </h5>
        <div className="d-flex flex-column gap-2">
          {Object.values(meetingsData).map((m) => {
            const isDone = isMeetingCompleted(m.id);
            return (
              <div
                key={m.id}
                className={`progress-meeting-row p-3 rounded-3 d-flex align-items-center justify-content-between ${
                  isDone ? 'is-completed' : ''
                }`}
              >
                <div className="d-flex align-items-center gap-3">
                  <button
                    className="btn-checkbox"
                    onClick={() => toggleMeetingCompletion(m.id)}
                    aria-label={`Tandai Pertemuan ${m.id} ${isDone ? 'belum selesai' : 'selesai'}`}
                  >
                    {isDone ? (
                      <CheckCircle2 size={22} className="text-success" />
                    ) : (
                      <Circle size={22} className="text-muted" />
                    )}
                  </button>
                  <div>
                    <div className="d-flex align-items-center gap-2">
                      <span className="badge-week-tag">P{m.weekNumber}</span>
                      <h6 className="fw-bold mb-0 text-primary-color">{m.title}</h6>
                    </div>
                    <p className="text-secondary text-xs mb-0 mt-1 d-none d-sm-block">{m.subtitle}</p>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <button
                    className="btn-open-link text-xs fw-bold d-flex align-items-center gap-1"
                    onClick={() => onSelectMeeting(m.id)}
                  >
                    <span>Buka Materi</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
