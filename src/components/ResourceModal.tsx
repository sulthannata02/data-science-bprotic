'use client';

import React from 'react';
import { X, FileText, Download, ExternalLink, Sparkles, FolderArchive } from 'lucide-react';

interface ResourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  resource: {
    title: string;
    filename: string;
    type: 'pdf' | 'code';
    fileSize?: string;
    downloadUrl?: string;
  } | null;
  weekNumber: number;
}

export function ResourceModal({ isOpen, onClose, resource, weekNumber }: ResourceModalProps) {
  if (!isOpen || !resource) return null;

  const isPdf = resource.type === 'pdf';

  const handleDownload = () => {
    if (resource.downloadUrl) {
      // Download the actual file from public/materials
      const a = document.createElement('a');
      a.href = resource.downloadUrl;
      a.download = resource.filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } else {
      // Fallback: generate a placeholder if file not yet provided
      const content = `# BPROTIC DATA SCIENCE - PERTEMUAN ${weekNumber}\n\nFile: ${resource.filename}\nStatus: Materi belum tersedia.\n\nSilakan tunggu update dari fasilitator.`;
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = resource.filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container p-4 rounded-4" onClick={(e) => e.stopPropagation()}>
        <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom border-subtle">
          <div className="d-flex align-items-center gap-2">
            {isPdf ? (
              <FileText className="text-danger" size={24} />
            ) : (
              <FolderArchive className="text-info" size={24} />
            )}
            <h5 className="mb-0 fw-bold">{isPdf ? 'Download Slide Presentasi' : 'Download Starter Code'}</h5>
          </div>
          <button className="btn-close-modal" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body my-3">
          <div className="resource-meta-card p-3 rounded-3 mb-3">
            <h6 className="fw-bold mb-1">{resource.title}</h6>
            <div className="d-flex gap-3 text-secondary text-sm">
              <span>File: <code>{resource.filename}</code></span>
              {resource.fileSize && <span>Ukuran: {resource.fileSize}</span>}
            </div>
          </div>

          <div className="info-box p-3 rounded-3 mb-4">
            <div className="d-flex gap-2">
              <Sparkles size={18} className="text-accent flex-shrink-0 mt-1" />
              <div className="text-sm">
                <strong>Catatan Materi BPROTIC:</strong>
                <p className="mb-0 mt-1 text-secondary">
                  Materi slide dan starter code ini disiapkan khusus untuk kurikulum 3 Fase Data Science.
                  Kamu dapat langsung mengunduh template materi atau membukanya di Google Colab.
                </p>
              </div>
            </div>
          </div>

          <div className="d-flex flex-column flex-sm-row gap-2">
            <button className="btn-download-primary flex-grow-1" onClick={handleDownload}>
              <Download size={18} className="me-2" />
              <span>Download File ({resource.filename.split('.').pop()?.toUpperCase()})</span>
            </button>
            {!isPdf && (
              <a
                href="https://colab.research.google.com/"
                target="_blank"
                rel="noreferrer"
                className="btn-colab-secondary"
              >
                <ExternalLink size={16} className="me-2" />
                <span>Buka di Google Colab</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
