'use client';

import React from 'react';
import {
  LayoutGrid,
  BookOpen,
  Map,
  Database,
  X,
  Code2,
} from 'lucide-react';

export type DashboardTab = 'home' | 'materi' | 'roadmap' | 'dataset';

interface SidebarProps {
  activeTab: DashboardTab;
  onSelectTab: (tab: DashboardTab) => void;
  mobileMenuOpen?: boolean;
  onCloseMobileMenu?: () => void;
}

export function Sidebar({
  activeTab,
  onSelectTab,
  mobileMenuOpen,
  onCloseMobileMenu,
}: SidebarProps) {
  const handleNav = (tab: DashboardTab) => {
    onSelectTab(tab);
    if (onCloseMobileMenu) {
      onCloseMobileMenu();
    }
  };

  return (
    <aside className={`edu-sidebar ${mobileMenuOpen ? 'mobile-open' : ''}`}>
      {/* Brand Header */}
      <div className="sidebar-brand-header d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center gap-3">
          <div className="sidebar-brand-icon-box">
            <span className="brand-letter">B</span>
          </div>
          <div className="d-flex flex-column">
            <span className="sidebar-brand-name">BPROTIC</span>
            <span className="sidebar-brand-sub">Data Science</span>
          </div>
        </div>

        {/* Mobile Close Button */}
        {mobileMenuOpen && (
          <button
            className="btn-close-sidebar d-lg-none"
            onClick={onCloseMobileMenu}
            aria-label="Tutup menu"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Navigation Menu List */}
      <nav className="sidebar-nav-menu">
        <button
          type="button"
          className={`sidebar-nav-item ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => handleNav('home')}
        >
          <LayoutGrid size={18} className="nav-icon" />
          <span className="nav-label">Home</span>
        </button>

        <button
          type="button"
          className={`sidebar-nav-item ${activeTab === 'materi' ? 'active' : ''}`}
          onClick={() => handleNav('materi')}
        >
          <BookOpen size={18} className="nav-icon" />
          <span className="nav-label">Materi (9 Sesi)</span>
        </button>

        <button
          type="button"
          className={`sidebar-nav-item ${activeTab === 'roadmap' ? 'active' : ''}`}
          onClick={() => handleNav('roadmap')}
        >
          <Map size={18} className="nav-icon" />
          <span className="nav-label">Roadmap 3 Fase</span>
        </button>

        <button
          type="button"
          className={`sidebar-nav-item ${activeTab === 'dataset' ? 'active' : ''}`}
          onClick={() => handleNav('dataset')}
        >
          <Database size={18} className="nav-icon" />
          <span className="nav-label">Dataset & Tools</span>
        </button>
      </nav>

      {/* Support / Lab Bottom Card (From Reference Image) */}
      <div className="sidebar-support-card p-3 rounded-4 mt-auto">
        <div className="support-illustration-box mb-2">
          <div className="coder-badge">
            <Code2 size={24} className="text-white" />
          </div>
        </div>
        <h6 className="support-title fw-bold text-white mb-1">Support 24/7</h6>
        <p className="support-desc text-xs text-white-subtle mb-3">
          Laboratorium BPROTIC siap membimbing praktikum data & AI.
        </p>
        <button
          type="button"
          className="btn-support-start w-100"
          onClick={() => handleNav('dataset')}
        >
          Buka Dataset (.CSV)
        </button>
      </div>
    </aside>
  );
}
