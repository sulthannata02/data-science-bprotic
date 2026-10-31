'use client';

import React, { useState } from 'react';
import { GraduationCap, Search, Menu, X, ArrowRight, Database, BookOpen, Map, Sparkles } from 'lucide-react';

export type EduSphereTab = 'beranda' | 'materi' | 'roadmap' | 'dataset';

interface EduSphereNavbarProps {
  activeTab: EduSphereTab;
  onSelectTab: (tab: EduSphereTab) => void;
  onOpenSearch: () => void;
  onSelectMeeting: (id: number) => void;
}

export function EduSphereNavbar({
  activeTab,
  onSelectTab,
  onOpenSearch,
  onSelectMeeting,
}: EduSphereNavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (tab: EduSphereTab) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="edusphere-navbar-wrapper">
      <nav className="edusphere-navbar d-flex align-items-center justify-content-between">
        {/* Brand Logo & Name */}
        <div
          className="d-flex align-items-center gap-2 brand-logo-group cursor-pointer min-w-0"
          onClick={() => handleNav('beranda')}
        >
          <div className="brand-icon-crystal flex-shrink-0">
            <GraduationCap size={20} className="text-white" />
          </div>
          <div className="d-flex flex-column min-w-0">
            <span className="brand-name-text text-truncate">BPROTIC</span>
            <span className="brand-tag-text text-truncate">Data Science & AI</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div className="edusphere-nav-links d-none d-md-flex align-items-center gap-1">
          <button
            type="button"
            className={`nav-glass-link ${activeTab === 'beranda' ? 'active' : ''}`}
            onClick={() => handleNav('beranda')}
          >
            Beranda
          </button>

          <button
            type="button"
            className={`nav-glass-link ${activeTab === 'materi' ? 'active' : ''}`}
            onClick={() => handleNav('materi')}
          >
            Materi (9 Sesi)
          </button>

          <button
            type="button"
            className={`nav-glass-link ${activeTab === 'roadmap' ? 'active' : ''}`}
            onClick={() => handleNav('roadmap')}
          >
            Roadmap 3 Fase
          </button>

          <button
            type="button"
            className={`nav-glass-link ${activeTab === 'dataset' ? 'active' : ''}`}
            onClick={() => handleNav('dataset')}
          >
            Dataset & Colab
          </button>
        </div>

        {/* Right Tools & Action Button */}
        <div className="d-flex align-items-center gap-2 gap-sm-3">
          {/* Search Trigger */}
          <button
            type="button"
            className="btn-glass-icon"
            onClick={onOpenSearch}
            title="Cari Materi (Ctrl + K)"
            aria-label="Cari Materi"
          >
            <Search size={17} />
          </button>

          {/* Glowing Primary Action Button (Matches EduSphere "Get started") */}
          <button
            type="button"
            className="btn-edusphere-primary d-none d-sm-inline-flex align-items-center gap-2"
            onClick={() => handleNav('materi')}
          >
            <span>Mulai Belajar</span>
            <ArrowRight size={15} />
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            className="btn-glass-icon d-inline-flex d-md-none"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Menu navigasi"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-glass-drawer d-md-none animate-fade-in p-3 rounded-4 mt-2 border">
          <div className="d-flex flex-column gap-2">
            <button
              type="button"
              className={`mobile-drawer-btn ${activeTab === 'beranda' ? 'active' : ''}`}
              onClick={() => handleNav('beranda')}
            >
              <Sparkles size={16} className="me-2 text-violet" />
              <span>Beranda Kurikulum</span>
            </button>

            <button
              type="button"
              className={`mobile-drawer-btn ${activeTab === 'materi' ? 'active' : ''}`}
              onClick={() => handleNav('materi')}
            >
              <BookOpen size={16} className="me-2 text-violet" />
              <span>Materi & Slide (9 Sesi)</span>
            </button>

            <button
              type="button"
              className={`mobile-drawer-btn ${activeTab === 'roadmap' ? 'active' : ''}`}
              onClick={() => handleNav('roadmap')}
            >
              <Map size={16} className="me-2 text-violet" />
              <span>Roadmap 3 Fase</span>
            </button>

            <button
              type="button"
              className={`mobile-drawer-btn ${activeTab === 'dataset' ? 'active' : ''}`}
              onClick={() => handleNav('dataset')}
            >
              <Database size={16} className="me-2 text-violet" />
              <span>Dataset Nasabah (.csv)</span>
            </button>

            <div className="pt-2 border-top">
              <button
                type="button"
                className="btn-edusphere-primary w-100 justify-content-center"
                onClick={() => handleNav('materi')}
              >
                <span>Mulai Belajar</span>
                <ArrowRight size={15} className="ms-2" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
