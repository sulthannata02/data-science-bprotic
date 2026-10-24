# BPROTIC - Data Science & AI Course Platform 🚀

Portal Pembelajaran & Silabus Resmi Divisi Data Science & AI BPROTIC 2026.
Dibangun menggunakan **Next.js (App Router)**, **TypeScript**, dan **Vanilla CSS Modules** tanpa ketergantungan database eksternal sehingga 100% siap di-deploy secara instan ke **Vercel**.

---

## 🌟 Fitur Utama
- **Struktur 3 Fase (Total 9 Pertemuan)**:
  - **Fase 1: Data** (Pertemuan 1 - 3: Setup & NumPy, Pandas Data Wrangling, EDA & Visualisasi)
  - **Fase 2: Machine Learning** (Pertemuan 4 - 6: Regresi Linier, Klasifikasi Random Forest & Evaluasi, K-Means Clustering)
  - **Fase 3: Artificial Intelligence** (Pertemuan 7 - 9: Neural Networks MLP, NLP Text Sentiment Analysis, Capstone & LLM Integration)
- **100% Hardcoded Tanpa Database**: Seluruh materi, kode praktikum, studi kasus, dan rubrik tugas tersimpan rapi di dalam kode `src/data/courseData.ts`.
- **Interaktif Modern**:
  - Tombol **Salin Kode (Copy to Clipboard)** dengan umpan balik visual animasi.
  - **Simulasi Output Terminal / Jupyter**: Menampilkan hasil eksekusi kode langsung di halaman.
  - **Checkpoint Kuis Interaktif**: Kuis pilihan ganda dengan validasi instan dan pembahasan.
  - **Progress Tracker ("Tandai Selesai")**: Menyimpan riwayat progres belajar per pertemuan ke `localStorage`.
  - **Pencarian Cerdas (⌘K / Ctrl+K)**: Cari materi, topik, atau kata kunci kode secara instan.
  - **Mode Gelap / Terang (Dark / Light Theme)**: Transisi mulus yang tersimpan di browser.
  - **Modal Download Materi**: Tombol untuk mengunduh slide presentasi (PDF) dan Starter Notebook (`.ipynb`).

---

## 🚀 Cara Menjalankan Secara Lokal

1. **Clone repository ini** (atau pastikan kamu berada di direktori project):
   ```bash
   cd "c:\FILE DLL\Ayas\BPROTIK'\Data Science\data-science-bprotic"
   ```

2. **Jalankan development server**:
   ```bash
   npm run dev
   ```

3. **Buka di browser**:
   Kunjungi [http://localhost:3000](http://localhost:3000)

---

## ☁️ Panduan Deploy ke Vercel

Karena aplikasi ini tidak memerlukan konfigurasi database eksternal, proses deploy ke Vercel sangat cepat:

### Opsi 1: Lewat Dashboard Vercel (Rekomendasi)
1. Push project ini ke GitHub / GitLab:
   ```bash
   git add .
   git commit -m "feat: complete data science course portal"
   git push origin master
   ```
2. Buka [https://vercel.com/new](https://vercel.com/new).
3. Import repository GitHub kamu (`data-science-bprotic`).
4. Pada bagian **Framework Preset**, pilih **Next.js**.
5. Klik tombol **Deploy**. Dalam 1 menit, web kamu sudah live dengan URL resmi Vercel!

### Opsi 2: Lewat Vercel CLI
```bash
npx vercel
```
Ikuti instruksi prompt dan website akan langsung terpublikasi.

---

## 📁 Panduan Update Materi (PDF & Starter Code)
User dapat memperbarui materi slide atau starter code secara berkala:
1. Simpan file PDF atau file notebook `.ipynb` ke dalam folder `public/materials/`.
2. Buka file `src/data/courseData.ts` dan perbarui nama file atau URL link Google Drive / Colab pada properti `pdfResource` dan `codeResource` di pertemuan yang diinginkan.
3. Commit dan push ke repository, Vercel akan otomatis melakukan auto-deploy perubahan.

---

© 2026 **BPROTIC** - Badan Pengembangan Riset & Organisasi Teknologi Informasi Komputer
