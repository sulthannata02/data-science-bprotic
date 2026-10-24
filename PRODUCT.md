# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 (App Router), TypeScript, Vanilla CSS Modules, Vercel zero-config deploy.

## Users

Mahasiswa & Anggota UKM BPROTIC (Departemen Data Science), Universitas Buana Perjuangan Karawang, serta siapa saja yang mempelajari Data Science, Machine Learning, dan Generative AI dari nol sampai siap industri.

## Product Purpose

Platform pembelajaran komprehensif tanpa ketergantungan database (zero-database / client-side state) yang menyajikan Silabus Resmi 2026 (9 Pertemuan):
1. **Divisi Data (P1 - P3)**: Data Ingestion & Web Scraping (BeautifulSoup & SQL), Preprocessing & Outlier (IQR, KNN, Scaler), Statistical EDA & Master Pipeline.
2. **Divisi Machine Learning (P4 - P6)**: ML Fundamentals & NLP Basics, Feature Engineering (BoW & TF-IDF), Baseline Modeling (Naïve Bayes & Confusion Matrix).
3. **Divisi AI (P7 - P9)**: Deep Learning & Word Embedding, Transformer & LLM (BERT, GPT, HuggingFace), Fine-Tuning & Deployment (LoRA/QLoRA & Gradio Demo).

Menyediakan potongan kode interaktif yang siap disalin, visualisasi output simulasi, kuis checkpoint per materi, studi kasus industri, serta akses download materi presentasi dan notebook.

## Positioning

Satu-satunya portal silabus resmi BPROTIC dengan materi yang langsung siap dipraktikkan, loading instan tanpa backend query, dan desain kelas dunia yang bersih dari AI cliché.

## Operating Context

- Dioperasikan oleh mahasiswa di laptop maupun smartphone (responsif penuh).
- Berfungsi offline-friendly untuk membaca materi dan mengerjakan kuis interaktif dengan skor yang tersimpan di browser localStorage.

## Capabilities and Constraints

- Hardcoded curriculum di `src/data/courseData.ts` untuk portabilitas dan reliabilitas tinggi tanpa latensi API server.
- Interaktif: Switcher ribbon pertemuan, toggle tema (dark/light), search modal materi (`Ctrl+K`), progress checklist otomatis.
- Vercel ready: Zero external DB dependency.

## Brand Commitments

- Nama: UKM BPROTIC - Departemen Data Science (UBP Karawang).
- Logo: Official UKM BPROTIC logo.
- Identitas warna: Deep slate, cyan/indigo tech accents, clean typography, tanpa elemen visual AI murahan (no lazy gradient text, no thick side-border alert tells).

## Product Principles

1. **Curriculum Integrity**: Materi 100% presisi mengikuti silabus resmi UKM BPROTIC 2026.
2. **Practical First**: Setiap teori didampingi implementasi kode nyata yang bisa disalin dan dipelajari outputnya.
3. **Zero Friction**: Buka langsung jalan, tanpa login, tanpa database delay, progress tersimpan otomatis di device lokal.
4. **Impeccable Craft**: Tipografi hierarkis tajam, kontras aksesibilitas tinggi, dan ritme visual profesional.
