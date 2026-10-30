'use client';

import React from 'react';
import { useProgress } from '@/context/ProgressContext';
import { Database, Cpu, Sparkles, BookOpen, Compass, CheckCircle2, ArrowRight, Zap, Radio } from 'lucide-react';
import { HologramCore } from '@/components/HologramCore';

interface HeroProps {
  onStartLearning: () => void;
  onExploreRoadmap: () => void;
  onOpenSearch: () => void;
}

export function Hero({ onStartLearning, onExploreRoadmap, onOpenSearch }: HeroProps) {
  const { completedCount, totalMeetings, completionPercentage } = useProgress();

  return (
    <section className="hero-section text-center position-relative" id="hero">
      {/* Sci-fi Hologram Ambient Grid & Beam */}
      <div className="holo-grid-background"></div>
      <div className="hero-glow hero-glow-1"></div>
      <div className="hero-glow hero-glow-2"></div>

      <div className="container position-relative z-1 px-3 px-lg-4">
        {/* Hologram System Badge */}
        <div className="d-inline-flex align-items-center gap-2 hero-badge mb-3 text-start text-sm-center">
          <span className="holo-badge-dot flex-shrink-0"></span>
          <span className="font-monospace text-xs tracking-wider d-none d-sm-inline">
            [ HOLO_INTERFACE :: BPROTIC DATA SCIENCE 2026 // 3 PHASES • 9 SECTORS ]
          </span>
          <span className="font-monospace text-xs tracking-wider d-inline d-sm-none">
            [ HOLO_INTERFACE :: BPROTIC DS 2026 ]
          </span>
        </div>

        {/* Main Title */}
        <h1 className="hero-title fw-extrabold mb-3">
          SISTEM KOMPUTASI DATA <br />
          <span className="hero-title-accent">MACHINE LEARNING & ARTIFICIAL INTELLIGENCE</span>
        </h1>

        {/* Subtitle */}
        <p className="hero-subtitle mx-auto mb-4">
          Kurikulum laboratorium praktikum futuristik tanpa latensi server: kuasai pembersihan dan visualisasi data mentah dengan
          <strong> NumPy & Pandas</strong>, pemodelan prediktif <strong>Machine Learning</strong>, hingga arsitektur
          <strong> Transformer & Modern AI</strong> siap uji.
        </p>

        {/* Interactive Hologram Core Panel (Direct match with reference image) */}
        <div className="my-4 my-md-5">
          <HologramCore />
        </div>

        {/* Progress Tracker Card if user has progress */}
        {completedCount > 0 && (
          <div className="user-progress-card p-3 rounded-4 mb-4 mx-auto border border-subtle">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="d-flex align-items-center gap-2 text-sm fw-semibold">
                <CheckCircle2 size={16} className="text-success" />
                <span className="font-monospace">STATUS MISI PEMBELAJARAN</span>
              </span>
              <span className="badge-progress-percent">{completionPercentage}% Tuntas</span>
            </div>
            <div className="progress-bar-track">
              <div
                className="progress-bar-fill"
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
            <div className="text-xs text-secondary mt-2 text-start font-monospace">
              {completedCount} DARI {totalMeetings} SEKTOR BERHASIL DIVERIFIKASI.
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="d-flex flex-column flex-sm-row flex-wrap justify-content-center align-items-stretch align-items-sm-center gap-3 mb-5 hero-cta-group">
          <button className="btn-hero-primary" onClick={onStartLearning}>
            <Zap size={18} className="me-2" />
            <span>INISIASI PEMBELAJARAN</span>
            <ArrowRight size={16} className="ms-2" />
          </button>

          <button className="btn-hero-secondary" onClick={onExploreRoadmap}>
            <Radio size={18} className="me-2" />
            <span>PETA MISI 9 PERTEMUAN</span>
          </button>
        </div>

        {/* 3 Pillars Summary Cards (Hologram Sub-Systems) */}
        <div className="row g-3 justify-content-center hero-pillars">
          <div className="col-md-4">
            <div className="pillar-card pillar-data h-100 p-3 p-lg-4 text-start rounded-4 position-relative">
              <span className="holo-card-bracket-tl"></span>
              <span className="holo-card-bracket-br"></span>
              <div className="pillar-icon-wrapper mb-3">
                <Database size={22} />
              </div>
              <span className="pillar-step-badge">SEKTOR 1 (P1 - P3)</span>
              <h2 className="pillar-title fw-bold mb-2">Divisi Data: Ingestion to EDA</h2>
              <p className="text-secondary text-sm mb-0">
                Web scraping (BeautifulSoup), SQL database ingestion, penanganan outlier IQR, KNN Imputer, dan Statistical EDA end-to-end.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="pillar-card pillar-ml h-100 p-3 p-lg-4 text-start rounded-4 position-relative">
              <span className="holo-card-bracket-tl"></span>
              <span className="holo-card-bracket-br"></span>
              <div className="pillar-icon-wrapper mb-3">
                <Cpu size={22} />
              </div>
              <span className="pillar-step-badge">SEKTOR 2 (P4 - P6)</span>
              <h2 className="pillar-title fw-bold mb-2">Divisi ML: Text to Modeling</h2>
              <p className="text-secondary text-sm mb-0">
                Pembersihan data teks (tokenisasi & stopwords), rekayasa fitur numerik BoW & TF-IDF, pemodelan Naïve Bayes, dan Confusion Matrix.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="pillar-card pillar-ai h-100 p-3 p-lg-4 text-start rounded-4 position-relative">
              <span className="holo-card-bracket-tl"></span>
              <span className="holo-card-bracket-br"></span>
              <div className="pillar-icon-wrapper mb-3">
                <Sparkles size={22} />
              </div>
              <span className="pillar-step-badge">SEKTOR 3 (P7 - P9)</span>
              <h2 className="pillar-title fw-bold mb-2">Divisi AI: Deep Learning & LLM</h2>
              <p className="text-secondary text-sm mb-0">
                Neural Networks, Word Embeddings semantik, arsitektur Transformer (BERT & GPT), inferensi HuggingFace, hingga Fine-Tuning QLoRA.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
