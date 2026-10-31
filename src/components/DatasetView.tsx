'use client';

import React from 'react';
import { Database, Download, ExternalLink, FileSpreadsheet, BookOpen, Sparkles, CheckCircle2 } from 'lucide-react';
import { CodeBlock } from '@/components/CodeBlock';

interface DatasetViewProps {
  onSelectMeeting: (id: number) => void;
}

export function DatasetView({ onSelectMeeting }: DatasetViewProps) {
  const datasetSnippet = `import pandas as pd
import numpy as np

# 1. Load dataset nasabah kredit mentah
url = 'data_nasabah_kredit.csv'
df = pd.read_csv(url)

# 2. Periksa dimensi dan 5 baris pertama
print("Dimensi Data:", df.shape)
print("\\n5 Baris Pertama:")
print(df.head())

# 3. Cek missing values dan tipe data
print("\\nCek Nilai Kosong (Missing Values):")
print(df.isnull().sum())`;

  const datasetOutput = `Dimensi Data: (500, 10)

5 Baris Pertama:
   ID  Usia  Pendapatan_Bulanan  Jumlah_Pinjaman  Skor_Kredit Status_Kredit
0   1  28.0            8500000.0       25000000.0        650.0      Disetujui
1   2  35.0           14200000.0       60000000.0        710.0      Disetujui
2   3   NaN            5200000.0       15000000.0        580.0        Ditolak
3   4  42.0                  NaN       40000000.0        620.0      Disetujui
4   5  23.0            4100000.0       10000000.0          NaN        Ditolak

Cek Nilai Kosong (Missing Values):
Usia: 18 missing
Pendapatan_Bulanan: 24 missing
Skor_Kredit: 15 missing`;

  return (
    <div className="dataset-view-container animate-fade-in">
      {/* Banner */}
      <div className="dataset-hero-banner p-4 p-md-5 rounded-4 mb-4">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
          <div>
            <span className="badge-pill-orange mb-2 d-inline-block">
              <Database size={14} className="me-1" /> Dataset Praktikum Resmi
            </span>
            <h2 className="fw-bold mb-2 text-white">data_nasabah_kredit.csv</h2>
            <p className="text-white-subtle mb-0" style={{ maxWidth: '520px' }}>
              Dataset perbankan mentah dengan missing values dan outliers nyata untuk latihan data preprocessing, imputation, dan klasifikasi kredit.
            </p>
          </div>

          <div className="d-flex flex-column gap-2 flex-shrink-0">
            <a
              href="/materials/dataset/data_nasabah_kredit.csv"
              download="data_nasabah_kredit.csv"
              className="btn-primary-orange d-inline-flex align-items-center justify-content-center gap-2"
            >
              <Download size={18} />
              <span>Download Dataset (.CSV)</span>
            </a>
            <a
              href="https://colab.research.google.com/"
              target="_blank"
              rel="noreferrer"
              className="btn-outline-white d-inline-flex align-items-center justify-content-center gap-2"
            >
              <ExternalLink size={16} />
              <span>Buka Google Colab</span>
            </a>
          </div>
        </div>
      </div>

      {/* Dataset Meta Information */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-4">
          <div className="card-custom p-3 rounded-4 border h-100">
            <div className="text-xs text-secondary fw-semibold mb-1">FORMAT FILE</div>
            <h5 className="fw-bold mb-1">CSV (Comma Separated)</h5>
            <p className="text-secondary text-xs mb-0">Kompatibel dengan pandas.read_csv(), Excel, dan Google Sheets.</p>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="card-custom p-3 rounded-4 border h-100">
            <div className="text-xs text-secondary fw-semibold mb-1">STUDI KASUS UTAMA</div>
            <h5 className="fw-bold mb-1">Pertemuan 2: Data Preprocessing</h5>
            <p className="text-secondary text-xs mb-0">Pembersihan outlier IQR, KNN Imputer, dan Min-Max Scaling.</p>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="card-custom p-3 rounded-4 border h-100">
            <div className="text-xs text-secondary fw-semibold mb-1">TARGET VARIABEL</div>
            <h5 className="fw-bold mb-1">Status_Kredit (Disetujui / Ditolak)</h5>
            <p className="text-secondary text-xs mb-0">Label klasifikasi biner untuk evaluasi pemodelan Machine Learning.</p>
          </div>
        </div>
      </div>

      {/* Code Snippet Box */}
      <div className="card-custom p-4 rounded-4 border mb-4">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div>
            <h5 className="fw-bold mb-1">Pratinjau Kode Pemeriksaan Data</h5>
            <p className="text-secondary text-xs mb-0">Gunakan kode ini di Jupyter Notebook atau Google Colab untuk memuat dataset.</p>
          </div>
          <button className="btn-outline-primary text-xs fw-bold px-3 py-2 rounded-3" onClick={() => onSelectMeeting(2)}>
            <BookOpen size={14} className="me-1" /> Lihat Materi P2
          </button>
        </div>

        <CodeBlock
          language="python"
          filename="01_inspect_dataset_kredit.py"
          code={datasetSnippet}
          output={datasetOutput}
          explanation="Dataset ini sengaja dirancang memiliki missing values (NaN) pada Usia, Pendapatan, dan Skor Kredit agar mahasiswa terlatih menguji algoritma KNN Imputer dan SimpleImputer."
        />
      </div>
    </div>
  );
}
