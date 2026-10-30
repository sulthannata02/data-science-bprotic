'use client';

import React, { useState, useEffect } from 'react';
import { meetingsData } from '@/data/courseData';
import { PhaseId } from '@/types/course';
import { useProgress } from '@/context/ProgressContext';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Roadmap } from '@/components/Roadmap';
import { MeetingViewer } from '@/components/MeetingViewer';
import { SearchModal } from '@/components/SearchModal';
import { ResourceModal } from '@/components/ResourceModal';
import { Footer } from '@/components/Footer';
import { Sparkles, X } from 'lucide-react';

export default function HomePage() {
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

  const { celebrationTriggered, clearCelebration } = useProgress();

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
    const elem = document.getElementById('materi');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleStartLearning = () => {
    handleSelectMeeting(1);
  };

  const handleExploreRoadmap = () => {
    const elem = document.getElementById('roadmap');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentMeeting = meetingsData[activeMeetingId] || meetingsData[1];

  return (
    <main className="main-layout position-relative">
      {/* Toast Notification Celebration */}
      {celebrationTriggered && (
        <aside
          aria-label="Notifikasi progres"
          className="celebration-toast d-flex align-items-center justify-content-between p-3 rounded-4 shadow-lg border"
        >
          <div className="d-flex align-items-center gap-2">
            <span className="toast-icon">🎉</span>
            <div>
              <div className="fw-bold text-sm">Hebat! Pertemuan Ditandai Selesai!</div>
              <div className="text-xs text-secondary">Progres belajarmu telah tersimpan secara otomatis.</div>
            </div>
          </div>
          <button className="btn-close-toast ms-3" onClick={clearCelebration}>
            <X size={16} />
          </button>
        </aside>
      )}

      {/* Navigation Bar */}
      <Navbar
        activeMeetingId={activeMeetingId}
        onSelectMeeting={handleSelectMeeting}
        selectedPhaseFilter={selectedPhaseFilter}
        onSelectPhaseFilter={setSelectedPhaseFilter}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Hero Section */}
      <Hero
        onStartLearning={handleStartLearning}
        onExploreRoadmap={handleExploreRoadmap}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Roadmap Section */}
      <Roadmap
        onSelectMeeting={handleSelectMeeting}
        selectedPhaseFilter={selectedPhaseFilter}
        onSelectPhaseFilter={setSelectedPhaseFilter}
      />

      {/* Main Content Area: Meeting Details */}
      <section className="container py-4 py-md-5 px-3 px-lg-4">
        <MeetingViewer
          meeting={currentMeeting}
          onSelectMeeting={handleSelectMeeting}
          onOpenResource={(res) => setActiveResource(res)}
        />
      </section>

      {/* Footer */}
      <Footer
        onSelectMeeting={handleSelectMeeting}
        onSelectPhaseFilter={setSelectedPhaseFilter}
      />

      {/* Modals */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectMeeting={handleSelectMeeting}
      />

      <ResourceModal
        isOpen={activeResource !== null}
        onClose={() => setActiveResource(null)}
        resource={activeResource}
        weekNumber={currentMeeting.weekNumber}
      />
    </main>
  );
}
