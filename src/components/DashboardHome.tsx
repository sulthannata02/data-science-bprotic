'use client';

import React, { useRef } from 'react';
import { Meeting } from '@/types/course';
import { meetingsData } from '@/data/courseData';
import {
  BookOpen,
  Clock,
  ChevronRight,
  ChevronLeft,
  FileText,
  Code2,
  Database,
  ArrowRight,
  MoreHorizontal,
  Sparkles,
} from 'lucide-react';

interface DashboardHomeProps {
  activeMeeting: Meeting;
  onSelectMeeting: (id: number) => void;
  onNavigateToTab: (tab: 'materi' | 'roadmap' | 'dataset') => void;
  onOpenResource: (resource: {
    title: string;
    filename: string;
    type: 'pdf' | 'code';
    fileSize?: string;
    downloadUrl?: string;
  }) => void;
}

export function DashboardHome({
  activeMeeting,
  onSelectMeeting,
  onNavigateToTab,
  onOpenResource,
}: DashboardHomeProps) {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = direction === 'left' ? -260 : 260;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // 2 Featured Cards: Card 1 is active meeting; Card 2 is meeting 4 (ML) or meeting 7 (AI)
  const featuredMeeting1 = activeMeeting;
  const featuredMeeting2 = activeMeeting.id === 4 ? meetingsData[7] : meetingsData[4];

  return (
    <div className="dashboard-home animate-fade-in">
      {/* =========================================================================
          SECTION 1: Sesi Materi & Presentasi Utama
          ========================================================================= */}
      <section className="mb-5">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h2 className="section-title-edu fw-bold mb-0">Materi & Sesi Utama</h2>
          <button className="btn-icon-subtle" title="Opsi" aria-label="Opsi">
            <MoreHorizontal size={20} />
          </button>
        </div>

        <div className="row g-3 g-lg-4">
          {/* Featured Card 1 */}
          <div className="col-12 col-md-6">
            <div
              className="featured-course-card card-dark-purple h-100 p-4 rounded-4 cursor-pointer position-relative d-flex flex-column justify-content-between"
              onClick={() => {
                onSelectMeeting(featuredMeeting1.id);
                onNavigateToTab('materi');
              }}
            >
              {/* Decorative Subtle Overlay */}
              <div className="card-ambient-shape shape-purple"></div>

              {/* Top Row: Mentor Pill & Duration Badge */}
              <div className="d-flex align-items-center justify-content-between z-1 mb-4">
                <div className="d-flex align-items-center gap-2 mentor-pill">
                  <div className="mentor-avatar-circle">
                    <span>DS</span>
                  </div>
                  <div className="d-flex flex-column">
                    <span className="mentor-name">BPROTIC Lab</span>
                    <span className="mentor-handle">@datascience</span>
                  </div>
                </div>

                <span className="badge-duration-orange">
                  {featuredMeeting1.duration.replace(' Menit', ' min')}
                </span>
              </div>

              {/* Bottom Row: Title & Subtitle */}
              <div className="z-1 mt-auto">
                <span className="badge-phase-tag mb-2 d-inline-block">
                  Pertemuan {featuredMeeting1.weekNumber} • Fase {featuredMeeting1.phaseId.toUpperCase()}
                </span>
                <h3 className="course-card-title fw-bold text-white mb-2">
                  {featuredMeeting1.title}
                </h3>
                <p className="course-card-desc text-white-subtle text-xs mb-3">
                  {featuredMeeting1.subtitle}
                </p>

                <div className="d-flex align-items-center justify-content-between pt-2 border-top-white-subtle">
                  <span className="text-xs text-white-subtle">
                    {featuredMeeting1.sections.length} Bagian Materi Praktikum
                  </span>
                  <span className="btn-card-action d-inline-flex align-items-center gap-1 text-xs fw-bold">
                    <span>Buka Materi</span>
                    <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Featured Card 2 */}
          <div className="col-12 col-md-6">
            <div
              className="featured-course-card card-dark-magenta h-100 p-4 rounded-4 cursor-pointer position-relative d-flex flex-column justify-content-between"
              onClick={() => {
                onSelectMeeting(featuredMeeting2.id);
                onNavigateToTab('materi');
              }}
            >
              {/* Decorative Subtle Overlay */}
              <div className="card-ambient-shape shape-magenta"></div>

              {/* Top Row: Mentor Pill & Duration Badge */}
              <div className="d-flex align-items-center justify-content-between z-1 mb-4">
                <div className="d-flex align-items-center gap-2 mentor-pill">
                  <div className="mentor-avatar-circle bg-magenta">
                    <span>ML</span>
                  </div>
                  <div className="d-flex flex-column">
                    <span className="mentor-name">Machine Learning</span>
                    <span className="mentor-handle">@bprotic</span>
                  </div>
                </div>

                <span className="badge-duration-orange">
                  {featuredMeeting2.duration.replace(' Menit', ' min')}
                </span>
              </div>

              {/* Bottom Row: Title & Subtitle */}
              <div className="z-1 mt-auto">
                <span className="badge-phase-tag mb-2 d-inline-block">
                  Pertemuan {featuredMeeting2.weekNumber} • Fase {featuredMeeting2.phaseId.toUpperCase()}
                </span>
                <h3 className="course-card-title fw-bold text-white mb-2">
                  {featuredMeeting2.title}
                </h3>
                <p className="course-card-desc text-white-subtle text-xs mb-3">
                  {featuredMeeting2.subtitle}
                </p>

                <div className="d-flex align-items-center justify-content-between pt-2 border-top-white-subtle">
                  <span className="text-xs text-white-subtle">
                    {featuredMeeting2.sections.length} Bagian Materi Praktikum
                  </span>
                  <span className="btn-card-action d-inline-flex align-items-center gap-1 text-xs fw-bold">
                    <span>Buka Materi</span>
                    <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: "Live lessons" / Sesi Praktikum 9 Pertemuan
          Matches bottom horizontal cards from EduEra reference image
          ========================================================================= */}
      <section className="mb-5">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div className="d-flex align-items-center gap-2">
            <h2 className="section-title-edu fw-bold mb-0">Sesi Praktikum 9 Pertemuan</h2>
            <span className="text-xs text-secondary d-none d-sm-inline">(Fase 1, Fase 2, Fase 3)</span>
          </div>

          <div className="d-flex align-items-center gap-2">
            <button
              className="btn-carousel-nav"
              onClick={() => scrollCarousel('left')}
              title="Geser Kiri"
              aria-label="Scroll left"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              className="btn-carousel-nav"
              onClick={() => scrollCarousel('right')}
              title="Geser Kanan"
              aria-label="Scroll right"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Track */}
        <div className="live-lessons-track d-flex gap-3 overflow-x-auto pb-2" ref={carouselRef}>
          {Object.values(meetingsData).map((m) => {
            const isCurrent = m.id === activeMeeting.id;
            return (
              <div
                key={m.id}
                className={`live-lesson-card rounded-4 p-3 cursor-pointer d-flex flex-column justify-content-between flex-shrink-0 ${
                  isCurrent ? 'is-active' : ''
                } phase-bg-${m.phaseId}`}
                onClick={() => {
                  onSelectMeeting(m.id);
                  onNavigateToTab('materi');
                }}
              >
                {/* Top Badge: SESI AKTIF or Phase Tag */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="lesson-number-pill">P{m.weekNumber}</span>
                  {isCurrent ? (
                    <span className="badge-live-tag">SESI AKTIF</span>
                  ) : (
                    <span className="badge-phase-small">{m.phaseId.toUpperCase()}</span>
                  )}
                </div>

                {/* Avatar Icon */}
                <div className="lesson-center-avatar mx-auto my-2">
                  <div className={`avatar-mini phase-${m.phaseId}`}>
                    {m.phaseId === 'data' && '📊'}
                    {m.phaseId === 'ml' && '🤖'}
                    {m.phaseId === 'ai' && '✨'}
                  </div>
                </div>

                {/* Card Title & Meta */}
                <div className="mt-auto text-center pt-2">
                  <h6 className="lesson-card-title fw-bold text-white mb-1 text-truncate">
                    {m.title}
                  </h6>
                  <span className="lesson-card-sub text-white-subtle text-xs d-block">
                    {m.duration}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: Quick Meeting Preview Deck
          Allows immediate access to current active syllabus without leaving dashboard
          ========================================================================= */}
      <section className="card-custom p-4 rounded-4 border">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-3">
          <div>
            <div className="d-flex align-items-center gap-2 mb-1">
              <span className={`badge-phase-outline phase-${activeMeeting.phaseId}`}>
                Fase {activeMeeting.phaseId.toUpperCase()}
              </span>
              <span className="badge-week-tag">Pertemuan {activeMeeting.weekNumber}</span>
              <span className="text-xs text-secondary d-flex align-items-center gap-1">
                <Clock size={13} /> {activeMeeting.duration}
              </span>
            </div>
            <h4 className="fw-bold text-primary-color mb-1">{activeMeeting.title}</h4>
            <p className="text-secondary text-sm mb-0">{activeMeeting.subtitle}</p>
          </div>

          <div className="d-flex flex-wrap gap-2 flex-shrink-0">
            <button
              className="btn-primary-orange d-inline-flex align-items-center gap-2"
              onClick={() => onNavigateToTab('materi')}
            >
              <BookOpen size={16} />
              <span>Buka Materi Lengkap</span>
            </button>

            {activeMeeting.pdfResource && (
              <button
                className="btn-outline-primary d-inline-flex align-items-center gap-2"
                onClick={() =>
                  onOpenResource({
                    title: activeMeeting.pdfResource!.title,
                    filename: activeMeeting.pdfResource!.filename,
                    type: 'pdf',
                    fileSize: activeMeeting.pdfResource!.fileSize,
                    downloadUrl: activeMeeting.pdfResource!.downloadUrl,
                  })
                }
              >
                <FileText size={16} className="text-danger" />
                <span>PDF Slide</span>
              </button>
            )}

            {activeMeeting.codeResource && (
              <button
                className="btn-outline-primary d-inline-flex align-items-center gap-2"
                onClick={() =>
                  onOpenResource({
                    title: activeMeeting.codeResource!.title,
                    filename: activeMeeting.codeResource!.filename,
                    type: 'code',
                  })
                }
              >
                <Code2 size={16} className="text-info" />
                <span>Starter Code</span>
              </button>
            )}

            {activeMeeting.id === 2 && (
              <a
                href="/materials/dataset/data_nasabah_kredit.csv"
                download="data_nasabah_kredit.csv"
                className="btn-outline-primary d-inline-flex align-items-center gap-2"
              >
                <Database size={16} className="text-warning" />
                <span>Dataset (.csv)</span>
              </a>
            )}
          </div>
        </div>

        {/* Key Topics List */}
        <div className="pt-3 border-top d-flex flex-wrap align-items-center gap-2">
          <span className="text-xs fw-bold text-secondary text-uppercase">Topik Pembelajaran:</span>
          {activeMeeting.keyTopics.map((topic, i) => (
            <span key={i} className="topic-pill-clean">
              {topic}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
