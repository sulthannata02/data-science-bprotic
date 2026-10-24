'use client';

import React from 'react';
import { useProgress } from '@/context/ProgressContext';
import { Database, Cpu, Sparkles, BookOpen, Compass, CheckCircle2, ArrowRight } from 'lucide-react';

interface HeroProps {
  onStartLearning: () => void;
  onExploreRoadmap: () => void;
  onOpenSearch: () => void;
}

export function Hero({ onStartLearning, onExploreRoadmap, onOpenSearch }: HeroProps) {
  const { completedCount, totalMeetings, completionPercentage } = useProgress();

  return (
    <section className="hero-section text-center position-relative" id="hero">
      {/* Background glow orbs */}
      <div className="hero-glow hero-glow-1"></div>
      <div className="hero-glow hero-glow-2"></div>

      <div className="container position-relative z-1 px-4">
        {/* Badge */}
        <div className="d-inline-flex align-items-center gap-2 hero-badge mb-3">
          <Sparkles size={14} className="text-accent" />
          <span>Kurikulum Resmi BPROTIC 2026 • 3 Fase & 9 Pertemuan</span>
        </div>

        {/* Main Title */}
        <h1 className="hero-title fw-extrabold mb-3">
          Jalur Belajar Terpadu <br />
          <span className="hero-title-gradient">Data Science, Machine Learning & AI</span>
        </h1>

        {/* Subtitle */}
        <p className="hero-subtitle mx-auto mb-4">
          Kurikulum praktikum intensif tanpa database eksternal: kuasai pembersihan dan visualisasi data mentah dengan
          <strong> NumPy & Pandas</strong>, pemodelan prediktif <strong>Machine Learning</strong>, hingga penerapan
          <strong> Deep Learning & Modern AI</strong> siap pakai.
        </p>

        {/* Progress Tracker Card if user has progress */}
        {completedCount > 0 && (
          <div className="user-progress-card p-3 rounded-4 mb-4 mx-auto">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="d-flex align-items-center gap-2 text-sm fw-semibold">
                <CheckCircle2 size={16} className="text-success" />
                Progress Belajar Kamu
              </span>
              <span className="badge-progress-percent">{completionPercentage}% Selesai</span>
            </div>
            <div className="progress-bar-track">
              <div
                className="progress-bar-fill"
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
            <div className="text-xs text-secondary mt-2 text-start">
              {completedCount} dari {totalMeetings} pertemuan telah kamu selesaikan. Lanjutkan langkahmu!
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="d-flex flex-wrap justify-content-center gap-3 mb-5">
          <button className="btn-hero-primary" onClick={onStartLearning}>
            <Compass size={18} className="me-2" />
            <span>Mulai Pembelajaran</span>
            <ArrowRight size={16} className="ms-2" />
          </button>

          <button className="btn-hero-secondary" onClick={onExploreRoadmap}>
            <BookOpen size={18} className="me-2" />
            <span>Lihat Roadmap 9 Pertemuan</span>
          </button>
        </div>

        {/* 3 Pillars Summary Cards */}
        <div className="row g-3 justify-content-center hero-pillars">
          <div className="col-md-4">
            <div className="pillar-card pillar-data h-100 p-3 p-lg-4 text-start rounded-4">
              <div className="pillar-icon-wrapper mb-3">
                <Database size={22} />
              </div>
              <span className="pillar-step-badge">Fase 1 (Pertemuan 1 - 3)</span>
              <h5 className="fw-bold mb-2 text-white">Fondasi Data & EDA</h5>
              <p className="text-secondary text-sm mb-0">
                Setup lingkungan kerja, komputasi numerik array NumPy, pembersihan data tabular Pandas, dan eksplorasi visual grafik dengan Matplotlib & Seaborn.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="pillar-card pillar-ml h-100 p-3 p-lg-4 text-start rounded-4">
              <div className="pillar-icon-wrapper mb-3">
                <Cpu size={22} />
              </div>
              <span className="pillar-step-badge">Fase 2 (Pertemuan 4 - 6)</span>
              <h5 className="fw-bold mb-2 text-white">Machine Learning</h5>
              <p className="text-secondary text-sm mb-0">
                Pemodelan prediktif Supervised Regresi & Klasifikasi (Random Forest), evaluasi Confusion Matrix & F1-Score, hingga Unsupervised K-Means Clustering.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="pillar-card pillar-ai h-100 p-3 p-lg-4 text-start rounded-4">
              <div className="pillar-icon-wrapper mb-3">
                <Sparkles size={22} />
              </div>
              <span className="pillar-step-badge">Fase 3 (Pertemuan 7 - 9)</span>
              <h5 className="fw-bold mb-2 text-white">Artificial Intelligence</h5>
              <p className="text-secondary text-sm mb-0">
                Arsitektur Jaringan Saraf Tiruan Deep Learning (MLP), Natural Language Processing (NLP Text Sentiment), pemanfaatan LLM modern, dan Web Capstone Showcase.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
