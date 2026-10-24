'use client';

import React, { useState, useMemo } from 'react';
import { Search, X, ArrowRight, BookOpen, Layers } from 'lucide-react';
import { meetingsData } from '@/data/courseData';
import { Meeting } from '@/types/course';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMeeting: (meetingId: number) => void;
}

export function SearchModal({ isOpen, onClose, onSelectMeeting }: SearchModalProps) {
  const [query, setQuery] = useState('');

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();

    const matches: { meeting: Meeting; matchedIn: string }[] = [];

    Object.values(meetingsData).forEach((m) => {
      if (m.title.toLowerCase().includes(q)) {
        matches.push({ meeting: m, matchedIn: 'Judul Pertemuan' });
      } else if (m.subtitle.toLowerCase().includes(q)) {
        matches.push({ meeting: m, matchedIn: 'Deskripsi Subtitle' });
      } else if (m.keyTopics.some((t) => t.toLowerCase().includes(q))) {
        matches.push({ meeting: m, matchedIn: 'Topik Kunci' });
      } else if (
        m.sections.some(
          (s) =>
            s.title.toLowerCase().includes(q) ||
            s.description.toLowerCase().includes(q) ||
            (s.codeSnippet && s.codeSnippet.code.toLowerCase().includes(q))
        )
      ) {
        matches.push({ meeting: m, matchedIn: 'Materi / Kode Program' });
      } else if (
        m.caseStudy &&
        (m.caseStudy.title.toLowerCase().includes(q) ||
          m.caseStudy.description.toLowerCase().includes(q))
      ) {
        matches.push({ meeting: m, matchedIn: 'Studi Kasus' });
      }
    });

    return matches;
  }, [query]);

  if (!isOpen) return null;

  const handleSelect = (meetingId: number) => {
    onSelectMeeting(meetingId);
    onClose();
    setQuery('');
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="search-modal-container p-4 rounded-4" onClick={(e) => e.stopPropagation()}>
        {/* Search Input Bar */}
        <div className="search-input-wrapper d-flex align-items-center gap-2 mb-3 pb-3 border-bottom border-subtle">
          <Search size={20} className="text-accent flex-shrink-0" />
          <input
            type="text"
            className="search-input-field flex-grow-1"
            placeholder="Cari materi (misal: numpy, eda, linear regression, confusion matrix, nlp)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          {query && (
            <button className="btn-clear-query" onClick={() => setQuery('')}>
              <X size={16} />
            </button>
          )}
          <button className="btn-close-modal ms-2" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Results */}
        <div className="search-results-list">
          {query.trim() === '' ? (
            <div className="search-empty-state text-center py-4 text-secondary">
              <BookOpen size={36} className="mb-2 opacity-50" />
              <p className="mb-1 fw-semibold">Ketik kata kunci untuk mencari materi</p>
              <div className="d-flex flex-wrap gap-2 justify-content-center mt-3">
                <span className="search-tag" onClick={() => setQuery('NumPy')}>NumPy</span>
                <span className="search-tag" onClick={() => setQuery('Pandas')}>Pandas</span>
                <span className="search-tag" onClick={() => setQuery('Matplotlib')}>Matplotlib</span>
                <span className="search-tag" onClick={() => setQuery('Regression')}>Regression</span>
                <span className="search-tag" onClick={() => setQuery('Classification')}>Classification</span>
                <span className="search-tag" onClick={() => setQuery('Clustering')}>Clustering</span>
                <span className="search-tag" onClick={() => setQuery('Neural Networks')}>Neural Networks</span>
                <span className="search-tag" onClick={() => setQuery('NLP')}>NLP</span>
              </div>
            </div>
          ) : searchResults.length === 0 ? (
            <div className="text-center py-4 text-secondary">
              <p className="mb-0">Tidak ada materi yang cocok dengan pencarian &quot;{query}&quot;.</p>
            </div>
          ) : (
            <div className="d-flex flex-column gap-2">
              <span className="text-secondary text-xs px-2 mb-1">
                Ditemukan {searchResults.length} pertemuan yang relevan:
              </span>
              {searchResults.map(({ meeting, matchedIn }) => (
                <div
                  key={meeting.id}
                  className="search-result-item p-3 rounded-3 d-flex align-items-center justify-content-between"
                  onClick={() => handleSelect(meeting.id)}
                >
                  <div>
                    <div className="d-flex align-items-center gap-2 mb-1">
                      <span className={`phase-tag-mini phase-${meeting.phaseId}`}>
                        Fase {meeting.phaseId.toUpperCase()}
                      </span>
                      <span className="fw-bold text-accent">Pertemuan {meeting.weekNumber}</span>
                      <span className="matched-in-tag">• Ditemukan di {matchedIn}</span>
                    </div>
                    <h6 className="mb-1 fw-semibold text-primary-text">{meeting.title}</h6>
                    <p className="mb-0 text-secondary text-xs text-truncate" style={{ maxWidth: '480px' }}>
                      {meeting.subtitle}
                    </p>
                  </div>
                  <div className="d-flex align-items-center text-accent">
                    <ArrowRight size={18} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
