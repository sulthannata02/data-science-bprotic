'use client';

import React, { useState, useEffect } from 'react';
import { meetingsData } from '@/data/courseData';
import { PhaseId } from '@/types/course';
import { EduSphereNavbar, EduSphereTab } from '@/components/EduSphereNavbar';
import { EduSphereBento } from '@/components/EduSphereBento';
import { MeetingViewer } from '@/components/MeetingViewer';
import { Roadmap } from '@/components/Roadmap';
import { DatasetView } from '@/components/DatasetView';
import { SearchModal } from '@/components/SearchModal';
import { ResourceModal } from '@/components/ResourceModal';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<EduSphereTab>('beranda');
  const [activeMeetingId, setActiveMeetingId] = useState<number>(1);
  const [selectedPhaseFilter, setSelectedPhaseFilter] = useState<PhaseId | 'all'>('all');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [activeResource, setActiveResource] = useState<{
    title: string;
    filename: string;
    type: 'pdf' | 'code';
    fileSize?: string;
    downloadUrl?: string;
  } | null>(null);

  // Keyboard shortcut: Ctrl+K or Cmd+K to open search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelectMeeting = (id: number) => {
    setActiveMeetingId(id);
    const meeting = meetingsData[id];
    if (meeting && selectedPhaseFilter !== 'all' && selectedPhaseFilter !== meeting.phaseId) {
      setSelectedPhaseFilter(meeting.phaseId);
    }
  };

  const handleOpenMateri = (id: number) => {
    handleSelectMeeting(id);
    setActiveTab('materi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenRoadmap = () => {
    setActiveTab('roadmap');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDataset = () => {
    setActiveTab('dataset');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentMeeting = meetingsData[activeMeetingId] || meetingsData[1];

  return (
    <div className="edusphere-viewport-canvas">
      {/* Background Decorative Mesh Glows */}
      <div className="edusphere-mesh-glow glow-top-center"></div>
      <div className="edusphere-mesh-glow glow-bottom-left"></div>
      <div className="edusphere-mesh-glow glow-bottom-right"></div>

      <div className="container-fluid edusphere-main-container">
        {/* Top Navbar */}
        <EduSphereNavbar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onOpenSearch={() => setIsSearchOpen(true)}
          onSelectMeeting={handleOpenMateri}
        />

        {/* Dynamic Views */}
        <main className="edusphere-view-content my-4">
          {activeTab === 'beranda' && (
            <EduSphereBento
              onSelectMeeting={handleSelectMeeting}
              onOpenMateri={handleOpenMateri}
              onOpenRoadmap={handleOpenRoadmap}
              onOpenDataset={handleOpenDataset}
              onOpenResource={(res) => setActiveResource(res)}
            />
          )}

          {activeTab === 'materi' && (
            <div className="edusphere-glass-card p-4 p-md-5 animate-fade-in">
              <div className="d-flex align-items-center justify-content-between mb-4 pb-3 border-bottom-glass">
                <button
                  type="button"
                  className="btn-glass-secondary d-inline-flex align-items-center gap-2 text-xs py-2 px-3"
                  onClick={() => setActiveTab('beranda')}
                >
                  <span>← Kembali ke Beranda</span>
                </button>
                <span className="text-xs text-muted">
                  Mode Presentasi Silabus & Praktikum // Pertemuan {currentMeeting.weekNumber}
                </span>
              </div>

              <MeetingViewer
                meeting={currentMeeting}
                onSelectMeeting={handleSelectMeeting}
                onOpenResource={(res) => setActiveResource(res)}
              />
            </div>
          )}

          {activeTab === 'roadmap' && (
            <div className="edusphere-glass-card p-4 p-md-5 animate-fade-in">
              <div className="d-flex align-items-center justify-content-between mb-4 pb-3 border-bottom-glass">
                <button
                  type="button"
                  className="btn-glass-secondary d-inline-flex align-items-center gap-2 text-xs py-2 px-3"
                  onClick={() => setActiveTab('beranda')}
                >
                  <span>← Kembali ke Beranda</span>
                </button>
                <span className="text-xs text-muted">Peta Kurikulum 3 Fase (Data, ML, AI)</span>
              </div>

              <Roadmap
                onSelectMeeting={handleOpenMateri}
                selectedPhaseFilter={selectedPhaseFilter}
                onSelectPhaseFilter={setSelectedPhaseFilter}
              />
            </div>
          )}

          {activeTab === 'dataset' && (
            <div className="edusphere-glass-card p-4 p-md-5 animate-fade-in">
              <div className="d-flex align-items-center justify-content-between mb-4 pb-3 border-bottom-glass">
                <button
                  type="button"
                  className="btn-glass-secondary d-inline-flex align-items-center gap-2 text-xs py-2 px-3"
                  onClick={() => setActiveTab('beranda')}
                >
                  <span>← Kembali ke Beranda</span>
                </button>
                <span className="text-xs text-muted">Dokumentasi & Download Dataset Praktikum</span>
              </div>

              <DatasetView onSelectMeeting={handleOpenMateri} />
            </div>
          )}
        </main>
      </div>

      {/* Global Search & Resource Modals */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectMeeting={(id) => {
          handleSelectMeeting(id);
          setActiveTab('materi');
        }}
      />

      <ResourceModal
        isOpen={activeResource !== null}
        onClose={() => setActiveResource(null)}
        resource={activeResource}
        weekNumber={currentMeeting.weekNumber}
      />
    </div>
  );
}
