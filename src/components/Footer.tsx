'use client';

import React from 'react';
import { Database, Heart, ExternalLink, ShieldCheck } from 'lucide-react';
import { PhaseId } from '@/types/course';

interface FooterProps {
  onSelectMeeting: (id: number) => void;
  onSelectPhaseFilter: (phase: PhaseId | 'all') => void;
}

export function Footer({ onSelectMeeting, onSelectPhaseFilter }: FooterProps) {
  return (
    <footer className="site-footer border-top border-subtle py-5">
      <div className="container px-3 px-lg-4">
        <div className="row g-4 justify-content-between mb-4">
          {/* Brand Info */}
          <div className="col-lg-5">
            <div className="d-flex align-items-center gap-2 mb-3">
              <img
                src="/logo.jpeg"
                alt="BPROTIC Logo"
                className="brand-logo-img shadow-sm"
                style={{
                  height: '38px',
                  width: 'auto',
                  borderRadius: '8px',
                  objectFit: 'contain',
                  backgroundColor: '#ffffff',
                  padding: '3px 6px',
                }}
              />
              <span className="brand-title fs-5">BPROTIC COURSE</span>
            </div>
            <p className="text-secondary text-sm mb-3" style={{ maxWidth: '420px' }}>
              Portal Silabus & Materi Praktikum Resmi Divisi Data Science & AI BPROTIC 2026.
              Dirancang untuk membimbing mahasiswa menguasai keterampilan komputasi data, pemodelan prediktif, hingga implementasi kecerdasan buatan.
            </p>
            <div className="d-flex align-items-center gap-2 text-xs text-secondary">
              <ShieldCheck size={14} className="text-success" />
              <span>Tanpa Database Server Eksternal • Siap Deploy Instan ke Vercel</span>
            </div>
          </div>

          {/* 3 Phases Quick Links */}
          <div className="col-sm-6 col-lg-3">
            <h6 className="fw-bold mb-3 text-sm text-uppercase">Jalur 3 Fase</h6>
            <ul className="footer-links-list list-unstyled text-sm">
              <li className="mb-2">
                <button
                  className="footer-link-btn"
                  onClick={() => {
                    onSelectPhaseFilter('data');
                    onSelectMeeting(1);
                  }}
                >
                  Fase 1: Data (P1 - P3)
                </button>
              </li>
              <li className="mb-2">
                <button
                  className="footer-link-btn"
                  onClick={() => {
                    onSelectPhaseFilter('ml');
                    onSelectMeeting(4);
                  }}
                >
                  Fase 2: Machine Learning (P4 - P6)
                </button>
              </li>
              <li className="mb-2">
                <button
                  className="footer-link-btn"
                  onClick={() => {
                    onSelectPhaseFilter('ai');
                    onSelectMeeting(7);
                  }}
                >
                  Fase 3: Artificial Intelligence (P7 - P9)
                </button>
              </li>
            </ul>
          </div>

          {/* Pertemuan Shortcuts */}
          <div className="col-sm-6 col-lg-3">
            <h6 className="fw-bold mb-3 text-sm text-uppercase">Navigasi Langsung</h6>
            <div className="d-flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                <button
                  key={num}
                  className="footer-meeting-chip"
                  onClick={() => {
                    onSelectMeeting(num);
                    window.scrollTo({ top: 400, behavior: 'smooth' });
                  }}
                >
                  P{num}
                </button>
              ))}
            </div>
            <div className="mt-3">
              <a
                href="https://bprotic-online-course.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-accent text-decoration-none d-flex align-items-center gap-1"
              >
                <span>Lihat Referensi Web & Mobile Track</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center pt-4 border-top border-subtle text-secondary text-xs text-center text-md-start gap-2">
          <p className="mb-2 mb-md-0">
            © 2026 BPROTIC - Badan Pengembangan Riset & Organisasi Teknologi Informasi Komputer. All rights reserved.
          </p>
          <p className="mb-0 d-flex align-items-center gap-1">
            Dibuat untuk pembelajaran bersama BPROTIC
          </p>
        </div>
      </div>
    </footer>
  );
}
