'use client';

import React, { useState } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { useProgress } from '@/context/ProgressContext';
import { meetingsData } from '@/data/courseData';
import { PhaseId } from '@/types/course';
import {
  Sun,
  Moon,
  Search,
  CheckCircle2,
  Menu,
  X,
  Map,
  BookOpen,
  Radio,
  Activity,
} from 'lucide-react';

interface NavbarProps {
  activeMeetingId: number;
  onSelectMeeting: (id: number) => void;
  selectedPhaseFilter: PhaseId | 'all';
  onSelectPhaseFilter: (phase: PhaseId | 'all') => void;
  onOpenSearch: () => void;
}

export function Navbar({
  activeMeetingId,
  onOpenSearch,
}: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { completedCount, totalMeetings, completionPercentage } = useProgress();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeMeeting = meetingsData[activeMeetingId] || meetingsData[1];

  const handleNavClick = (sectionId: string) => {
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="site-header fixed-top">
      <nav className="site-navbar">
        <div className="container-fluid px-3 px-lg-4">
          <div className="navbar-inner d-flex align-items-center justify-content-between">
            {/* Brand Logo & Title */}
            <a href="#hero" className="navbar-brand d-flex align-items-center text-decoration-none flex-shrink-1 min-w-0">
              <img
                src="/logo.jpeg"
                alt="BPROTIC Logo"
                className="brand-logo-img shadow-sm me-2 flex-shrink-0"
              />
              <div className="d-flex flex-column brand-text-group min-w-0">
                <div className="d-flex align-items-center gap-1 gap-sm-2">
                  <span className="brand-title text-truncate">BPROTIC COURSE</span>
                  <span className="brand-track-tag d-none d-sm-inline-block">DATA SCIENCE</span>
                </div>
                <span className="brand-subtitle d-none d-xs-block d-sm-block">Kurikulum Resmi 2026</span>
              </div>
            </a>

            {/* Right Side Unified Controls */}
            <div className="d-flex align-items-center gap-1 gap-sm-2 gap-lg-3 flex-shrink-0">
              {/* Desktop Nav Link: Roadmap */}
              <button
                type="button"
                className="nav-link-btn d-none d-md-inline-flex"
                onClick={() => handleNavClick('roadmap')}
              >
                <Map size={15} className="me-1" />
                <span>Roadmap 3 Fase</span>
              </button>

              {/* Desktop Nav Link: Active Meeting */}
              <button
                type="button"
                className="nav-link-btn nav-link-active-meeting d-none d-md-inline-flex"
                onClick={() => handleNavClick('materi')}
              >
                <BookOpen size={15} className="me-1 text-accent" />
                <span>Materi: <strong>P{activeMeeting.weekNumber}</strong></span>
              </button>

              {/* Search Trigger (Always visible on all screens) */}
              <button
                type="button"
                className="nav-btn-icon nav-btn-search"
                onClick={onOpenSearch}
                title="Cari Materi (Ctrl + K)"
                aria-label="Cari Materi"
              >
                <Search size={16} />
                <span className="d-none d-lg-inline text-xs">Cari</span>
                <kbd className="search-kbd-tag d-none d-lg-inline">⌘K</kbd>
              </button>

              {/* Progress Chip (Visible on Tablet and Desktop) */}
              <div
                className="nav-progress-chip d-none d-sm-inline-flex"
                title={`${completedCount} dari ${totalMeetings} pertemuan selesai`}
              >
                <CheckCircle2 size={14} className="text-success" />
                <span className="fw-bold">{completionPercentage}%</span>
                <span className="text-secondary text-xs d-none d-lg-inline">({completedCount}/9 Selesai)</span>
              </div>

              {/* Holographic HUD System Trigger */}
              <button
                type="button"
                className="nav-btn-icon holo-nav-btn"
                onClick={() => {
                  document.body.classList.toggle('holo-overdrive');
                }}
                title="Hologram Overdrive FX Mode"
                aria-label="Toggle Hologram FX"
              >
                <Radio size={16} className="text-accent holo-spin-slow" />
              </button>

              {/* Mobile Hamburger Toggle (Visible ONLY on small mobile screens) */}
              <button
                type="button"
                className="nav-btn-icon btn-hamburger d-inline-flex d-md-none"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Menu navigasi"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Collapsible Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-drawer-menu border-top border-subtle p-3 animate-fade-in d-md-none">
            <div className="d-flex flex-column gap-2 mb-3">
              <button
                type="button"
                className="mobile-menu-item text-start p-2 rounded-3"
                onClick={() => handleNavClick('roadmap')}
              >
                <Map size={16} className="me-2 text-accent" />
                <span>Lihat Roadmap 3 Fase</span>
              </button>
              <button
                type="button"
                className="mobile-menu-item text-start p-2 rounded-3"
                onClick={() => handleNavClick('materi')}
              >
                <BookOpen size={16} className="me-2 text-accent" />
                <span>Buka Materi Saat Ini (Pertemuan {activeMeeting.weekNumber})</span>
              </button>
            </div>

            <div className="d-flex align-items-center justify-content-between pt-2 border-top border-subtle">
              <div className="d-flex align-items-center gap-2">
                <CheckCircle2 size={16} className="text-success" />
                <span className="text-xs fw-semibold">
                  Progress: {completedCount} dari {totalMeetings} Selesai ({completionPercentage}%)
                </span>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
