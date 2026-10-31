'use client';

import React, { useState } from 'react';
import { Meeting, PhaseId } from '@/types/course';
import { meetingsData } from '@/data/courseData';
import {
  ArrowRight,
  Database,
  Download,
  BookOpen,
  Map,
  Sparkles,
  Cpu,
  Layers,
  Code2,
  ExternalLink,
  CheckCircle2,
  Clock,
  BarChart2,
  ShieldCheck,
  Globe,
} from 'lucide-react';

interface EduSphereBentoProps {
  onSelectMeeting: (id: number) => void;
  onOpenMateri: (id: number) => void;
  onOpenRoadmap: () => void;
  onOpenDataset: () => void;
  onOpenResource: (resource: {
    title: string;
    filename: string;
    type: 'pdf' | 'code';
    fileSize?: string;
    downloadUrl?: string;
  }) => void;
}

export function EduSphereBento({
  onSelectMeeting,
  onOpenMateri,
  onOpenRoadmap,
  onOpenDataset,
  onOpenResource,
}: EduSphereBentoProps) {
  const [bentoFilter, setBentoFilter] = useState<PhaseId | 'all'>('all');

  const filteredMeetings = Object.values(meetingsData).filter((m) => {
    if (bentoFilter === 'all') return true;
    return m.phaseId === bentoFilter;
  });

  return (
    <div className="edusphere-bento-container animate-fade-in">
      {/* =========================================================================
          ROW 1: HERO CARD (LEFT ~60%) + LEARN WITHOUT LIMITS CARD (RIGHT ~40%)
          Matches top half of EduSphere reference image
          ========================================================================= */}
      <div className="row g-4 mb-4">
        {/* Top-Left: Main Hero Bento Card */}
        <div className="col-12 col-lg-7">
          <div className="edusphere-glass-card hero-glass-card p-4 p-md-5 h-100 position-relative overflow-hidden d-flex flex-column justify-content-between">
            {/* Ambient Violet Glow */}
            <div className="ambient-violet-orb"></div>

            <div className="z-1">
              <span className="bento-kicker-badge mb-3 d-inline-block">
                KURIKULUM RESMI 2026 // DATA SCIENCE & AI
              </span>

              <h1 className="hero-bento-title mb-3">
                Kuasai Data Science.<br />
                Wujudkan Solusi AI.
              </h1>

              <p className="hero-bento-desc mb-4">
                Portal silabus dan materi praktikum resmi Divisi Data Science & AI BPROTIC. Dirancang berjenjang dalam 3 Fase & 9 Sesi: dari scraping dan pembersihan data mentah, pemodelan Machine Learning prediktif, hingga implementasi Modern AI siap demo.
              </p>

              {/* Action Buttons */}
              <div className="d-flex flex-wrap align-items-center gap-3 mb-4 hero-cta-group">
                <button
                  type="button"
                  className="btn-edusphere-primary d-inline-flex align-items-center gap-2"
                  onClick={() => onOpenMateri(1)}
                >
                  <span>Jelajahi 9 Pertemuan</span>
                  <ArrowRight size={16} />
                </button>

                <a
                  href="/materials/dataset/data_nasabah_kredit.csv"
                  download="data_nasabah_kredit.csv"
                  className="btn-glass-secondary d-inline-flex align-items-center gap-2"
                >
                  <Database size={16} className="text-info" />
                  <span>Download Dataset (.csv)</span>
                </a>
              </div>
            </div>

            {/* Bottom: Floating Phone/Card Preview + Tech Logos */}
            <div className="z-1 mt-auto pt-3 border-top-glass">
              <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                <div className="d-flex align-items-center gap-2 text-xs text-muted">
                  <span className="fw-bold text-secondary">TEKNOLOGI KELAS:</span>
                  <div className="d-flex flex-wrap gap-2 text-secondary fw-semibold">
                    <span className="tech-badge">Python</span>
                    <span className="tech-badge">Pandas</span>
                    <span className="tech-badge">Scikit-Learn</span>
                    <span className="tech-badge">PyTorch</span>
                    <span className="tech-badge">Colab</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-text-link text-xs fw-bold text-secondary d-flex align-items-center gap-1"
                  onClick={onOpenRoadmap}
                >
                  <span>Peta 3 Fase</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Top-Right: "Learn without limits / Belajar Terstruktur 3 Fase" */}
        <div className="col-12 col-lg-5">
          <div className="edusphere-glass-card p-4 p-md-5 h-100 position-relative overflow-hidden d-flex flex-column justify-content-between">
            <div className="ambient-blue-orb"></div>

            <div className="z-1">
              <span className="bento-kicker-badge mb-3 d-inline-block">
                3 FASE BERJENJANG
              </span>

              <h2 className="bento-card-title mb-2">Belajar Terstruktur Tanpa Batas.</h2>

              <p className="bento-card-desc mb-4">
                Disusun berjenjang untuk memastikan mahasiswa memahami keterkaitan antara pengolahan data mentah, machine learning prediktif, dan model bahasa besar (LLM).
              </p>

              {/* 3 Phases Mini Highlights */}
              <div className="d-flex flex-column gap-2 mb-4">
                <div className="phase-mini-box d-flex align-items-center justify-content-between p-2 px-3 rounded-3">
                  <div className="d-flex align-items-center gap-2">
                    <div className="phase-dot-indicator bg-info"></div>
                    <span className="text-sm fw-bold">Fase 1: Data Engineering & EDA</span>
                  </div>
                  <span className="text-xs text-secondary font-monospace">P1 - P3</span>
                </div>

                <div className="phase-mini-box d-flex align-items-center justify-content-between p-2 px-3 rounded-3">
                  <div className="d-flex align-items-center gap-2">
                    <div className="phase-dot-indicator bg-purple"></div>
                    <span className="text-sm fw-bold">Fase 2: Machine Learning & NLP</span>
                  </div>
                  <span className="text-xs text-secondary font-monospace">P4 - P6</span>
                </div>

                <div className="phase-mini-box d-flex align-items-center justify-content-between p-2 px-3 rounded-3">
                  <div className="d-flex align-items-center gap-2">
                    <div className="phase-dot-indicator bg-pink"></div>
                    <span className="text-sm fw-bold">Fase 3: Modern AI & Transformer</span>
                  </div>
                  <span className="text-xs text-secondary font-monospace">P7 - P9</span>
                </div>
              </div>
            </div>

            <div className="z-1 pt-3 border-top-glass mt-auto d-flex align-items-center justify-content-between">
              <span className="text-xs text-muted">9 Sesi Terintegrasi 2026</span>
              <button
                type="button"
                className="btn-glass-secondary d-inline-flex align-items-center gap-1 text-xs py-2 px-3"
                onClick={onOpenRoadmap}
              >
                <span>Lihat Roadmap</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          ROW 2: "WHY BPROTIC DATA SCIENCE" (MIDDLE FULL CARD / BENTO 4-GRID)
          Matches middle-right card in EduSphere reference image
          ========================================================================= */}
      <div className="row g-4 mb-4">
        <div className="col-12">
          <div className="edusphere-glass-card p-4 p-md-5">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 mb-4">
              <div>
                <span className="bento-kicker-badge mb-2 d-inline-block">
                  FITUR PRAKTIKUM KELAS
                </span>
                <h2 className="bento-card-title mb-1">
                  Segala yang Dibutuhkan untuk Mahir Data & AI.
                </h2>
                <p className="bento-card-desc mb-0">
                  Portal ini berfungsi ganda: media presentasi dosen/fasilitator di kelas dan sarana ulas materi mahasiswa pasca kelas.
                </p>
              </div>

              <button
                type="button"
                className="btn-text-link text-xs fw-bold text-secondary d-flex align-items-center gap-1 flex-shrink-0"
                onClick={() => onOpenMateri(1)}
              >
                <span>Mulai Presentasi Sesi 1</span>
                <ArrowRight size={14} />
              </button>
            </div>

            {/* 4 Bento Mini Cards Grid */}
            <div className="row g-3">
              <div className="col-12 col-sm-6 col-lg-3">
                <div className="feature-bento-box p-3 rounded-4 h-100">
                  <div className="feature-icon-wrapper mb-3 bg-mint-glass">
                    <BookOpen size={20} className="text-success" />
                  </div>
                  <h6 className="fw-bold mb-1">9 Pertemuan Intensif</h6>
                  <p className="text-muted text-xs mb-0">
                    Silabus terstruktur dari web scraping BeautifulSoup, EDA statistik, hingga deep learning.
                  </p>
                </div>
              </div>

              <div className="col-12 col-sm-6 col-lg-3">
                <div className="feature-bento-box p-3 rounded-4 h-100">
                  <div className="feature-icon-wrapper mb-3 bg-violet-glass">
                    <Database size={20} className="text-purple" />
                  </div>
                  <h6 className="fw-bold mb-1">Dataset Kasus Nyata</h6>
                  <p className="text-muted text-xs mb-0">
                    File CSV <code>data_nasabah_kredit.csv</code> dengan missing values dan outliers riil perbankan.
                  </p>
                </div>
              </div>

              <div className="col-12 col-sm-6 col-lg-3">
                <div className="feature-bento-box p-3 rounded-4 h-100">
                  <div className="feature-icon-wrapper mb-3 bg-amber-glass">
                    <Code2 size={20} className="text-warning" />
                  </div>
                  <h6 className="fw-bold mb-1">Kode Python Interaktif</h6>
                  <p className="text-muted text-xs mb-0">
                    Setiap bagian materi dilengkapi blok kode berwarna dan output simulasi terminal yang siap disalin.
                  </p>
                </div>
              </div>

              <div className="col-12 col-sm-6 col-lg-3">
                <div className="feature-bento-box p-3 rounded-4 h-100">
                  <div className="feature-icon-wrapper mb-3 bg-blue-glass">
                    <Sparkles size={20} className="text-info" />
                  </div>
                  <h6 className="fw-bold mb-1">Slide PDF & Google Colab</h6>
                  <p className="text-muted text-xs mb-0">
                    Unduh slide PDF resmi atau buka template starter code di Google Colab hanya dengan satu klik.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          ROW 3: BOTTOM-LEFT (KATALOG 9 PERTEMUAN) + BOTTOM-RIGHT (LAB DATASET)
          Matches bottom 2 cards in EduSphere reference image
          ========================================================================= */}
      <div className="row g-4">
        {/* Bottom-Left: Meeting Catalog Grid */}
        <div className="col-12 col-lg-7">
          <div className="edusphere-glass-card p-4 p-md-5 h-100 d-flex flex-column justify-content-between">
            <div>
              <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-3">
                <div>
                  <span className="bento-kicker-badge mb-1 d-inline-block">
                    KATALOG KURIKULUM
                  </span>
                  <h2 className="bento-card-title mb-0">Pilih Pertemuan Praktikum</h2>
                </div>

                <button
                  type="button"
                  className="btn-text-link text-xs fw-bold text-secondary d-flex align-items-center gap-1"
                  onClick={onOpenRoadmap}
                >
                  <span>Matriks Komparasi</span>
                  <ArrowRight size={13} />
                </button>
              </div>

              {/* Filter Chips (Matches EduSphere category pills) */}
              <div className="bento-filter-pills-row d-flex flex-wrap gap-2 mb-4">
                <button
                  type="button"
                  className={`bento-category-pill ${bentoFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setBentoFilter('all')}
                >
                  Semua Sesi (1 - 9)
                </button>
                <button
                  type="button"
                  className={`bento-category-pill pill-data ${bentoFilter === 'data' ? 'active' : ''}`}
                  onClick={() => setBentoFilter('data')}
                >
                  Fase 1: Data (1-3)
                </button>
                <button
                  type="button"
                  className={`bento-category-pill pill-ml ${bentoFilter === 'ml' ? 'active' : ''}`}
                  onClick={() => setBentoFilter('ml')}
                >
                  Fase 2: ML (4-6)
                </button>
                <button
                  type="button"
                  className={`bento-category-pill pill-ai ${bentoFilter === 'ai' ? 'active' : ''}`}
                  onClick={() => setBentoFilter('ai')}
                >
                  Fase 3: AI (7-9)
                </button>
              </div>

              {/* Grid of Meeting Bento Cards */}
              <div className="row g-3">
                {filteredMeetings.map((m) => (
                  <div key={m.id} className="col-12 col-sm-6">
                    <div
                      className={`meeting-bento-tile p-3 rounded-4 cursor-pointer phase-border-${m.phaseId}`}
                      onClick={() => onOpenMateri(m.id)}
                    >
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <span className="meeting-tile-num">P{m.weekNumber}</span>
                        <span className={`badge-phase-tag phase-${m.phaseId}`}>
                          Fase {m.phaseId.toUpperCase()}
                        </span>
                      </div>

                      <h6 className="meeting-tile-title fw-bold text-white mb-1">
                        {m.title}
                      </h6>
                      <p className="meeting-tile-sub text-muted text-xs mb-3">
                        {m.subtitle}
                      </p>

                      <div className="d-flex align-items-center justify-content-between pt-2 border-top-glass">
                        <span className="text-xs text-muted d-flex align-items-center gap-1">
                          <Clock size={12} /> {m.duration}
                        </span>
                        <span className="btn-open-tile text-xs fw-bold d-flex align-items-center gap-1">
                          <span>Buka Sesi</span>
                          <ArrowRight size={13} />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-top-glass mt-4 text-center">
              <span className="text-xs text-muted">
                Klik salah satu pertemuan untuk membuka slide presentasi dan materi lengkap.
              </span>
            </div>
          </div>
        </div>

        {/* Bottom-Right: Dataset & Practical Lab Bento */}
        <div className="col-12 col-lg-5">
          <div className="edusphere-glass-card p-4 p-md-5 h-100 d-flex flex-column justify-content-between">
            <div>
              <span className="bento-kicker-badge mb-3 d-inline-block">
                LABORATORIUM & DATASET
              </span>

              <h2 className="bento-card-title mb-2">
                Siap Praktik di Google Colab.
              </h2>

              <p className="bento-card-desc mb-4">
                Dataset nasabah kredit perbankan disiapkan khusus untuk kurikulum BPROTIC. Berlatih menangani missing values, deteksi outlier, dan modeling klasifikasi kredit.
              </p>

              {/* Dataset Quick Box */}
              <div className="dataset-quick-box p-3 rounded-4 mb-4">
                <div className="d-flex align-items-center gap-3 mb-2">
                  <div className="dataset-file-icon">
                    <Database size={22} className="text-warning" />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-0 text-white font-monospace">data_nasabah_kredit.csv</h6>
                    <span className="text-xs text-muted">500 Baris • 10 Kolom • Missing Values Riil</span>
                  </div>
                </div>

                <div className="d-flex gap-2 mt-3">
                  <a
                    href="/materials/dataset/data_nasabah_kredit.csv"
                    download="data_nasabah_kredit.csv"
                    className="btn-edusphere-primary flex-grow-1 text-center justify-content-center text-xs py-2"
                  >
                    <Download size={14} className="me-1" />
                    <span>Download CSV</span>
                  </a>

                  <button
                    type="button"
                    className="btn-glass-secondary text-xs py-2 px-3"
                    onClick={onOpenDataset}
                  >
                    Detail Skema
                  </button>
                </div>
              </div>
            </div>

            {/* Footer Credits */}
            <div className="pt-3 border-top-glass mt-auto d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 text-xs text-muted">
              <span>© 2026 BPROTIC - Data Science Track</span>
              <div className="d-flex gap-3">
                <button type="button" className="footer-mini-link" onClick={onOpenRoadmap}>Roadmap</button>
                <button type="button" className="footer-mini-link" onClick={() => onOpenMateri(1)}>Materi P1</button>
                <button type="button" className="footer-mini-link" onClick={onOpenDataset}>Dataset</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
