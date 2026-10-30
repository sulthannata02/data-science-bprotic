import { Meeting } from '@/types/course';

export const meeting4: Meeting = {
  id: 4,
  phaseId: 'ml',
  weekNumber: 4,
  phaseMeetingNumber: 1,
  title: 'Machine Learning Fundamentals & NLP Basic',
  subtitle:
    'Pengenalan supervised vs unsupervised learning, alur pipeline ML, text cleaning, dan tokenisasi bahasa Indonesia.',
  duration: '60 – 90 Menit',
  level: 'Menengah',
  pdfResource: {
    title: 'Slide Pertemuan 4 — ML Fundamentals & NLP Basics',
    filename: 'Materi_Data Science_P4.pdf',
    fileSize: '265 KB',
    downloadUrl: '/materials/Materi_Data Science_P4.pdf',
  },
  codeResource: {
    title: 'Starter Code Minggu 4 — Text Cleaning & Tokenisasi Sastrawi',
    filename: 'BPROTIC_DS_Minggu_04_Starter.ipynb',
    type: 'ipynb',
    url: 'https://colab.research.google.com/',
  },
  keyTopics: [
    'Supervised vs Unsupervised ML',
    'Klasifikasi vs Regresi',
    'Pipeline Machine Learning',
    'Text Cleaning & Tokenisasi',
    'Stopwords & Preprocessing NLP',
  ],
  overview:
    'Memasuki Fase Machine Learning: memahami gambaran besar ML, membedakan supervised vs unsupervised learning, klasifikasi vs regresi, mengenal alur pipeline ML, serta menjalankan praktik NLP dasar — mengubah teks mentah menjadi teks bersih menggunakan Python.',
  sections: [
    {
      step: 1,
      title: 'Apa itu Machine Learning?',
      description:
        'Machine Learning adalah pendekatan yang membuat komputer mempelajari pola dari data untuk menghasilkan prediksi atau keputusan, tanpa kita menulis semua aturan satu per satu. Berbeda dengan pemrograman tradisional di mana kita menulis aturan eksplisit, ML membiarkan komputer "belajar" dari contoh-contoh data.',
      keyPoints: [
        'Contoh ML: memprediksi harga rumah dari luas dan lokasi',
        'Contoh ML: mengelompokkan pelanggan berdasarkan perilaku',
        'Contoh ML: mengklasifikasikan ulasan menjadi positif atau negatif',
        'Inti ML: data → pola → prediksi',
      ],
    },
    {
      step: 2,
      title: 'Supervised vs Unsupervised Learning',
      description:
        'Kuncinya ada satu pertanyaan: apakah data memiliki label target? Supervised learning memiliki target/label yang ingin diprediksi, sedangkan unsupervised learning tidak — model mencari pola atau kelompok sendiri dari data.',
      keyPoints: [
        'Supervised Learning: data memiliki target/label — contoh: prediksi harga, klasifikasi spam',
        'Unsupervised Learning: data tanpa label target — contoh: segmentasi pelanggan dengan clustering',
        'Supervised = "guru memberi jawaban benar", Unsupervised = "cari pola sendiri"',
        'Mayoritas proyek ML di industri menggunakan supervised learning',
      ],
      alertBox: {
        type: 'tip',
        title: 'Cara Mudah Membedakan',
        message:
          'Kalau dataset kamu punya kolom "jawaban benar" yang ingin diprediksi (misal: gagal_bayar, sentimen, harga), itu Supervised. Kalau tidak ada target dan hanya ingin mengelompokkan data, itu Unsupervised.',
      },
    },
    {
      step: 3,
      title: 'Klasifikasi vs Regresi',
      description:
        'Keduanya adalah supervised learning, tapi jenis output-nya yang berbeda. Klasifikasi memprediksi kategori (diskrit), sedangkan regresi memprediksi angka kontinu.',
      keyPoints: [
        'Klasifikasi: memprediksi kategori — contoh: positif/negatif, spam/bukan spam, gagal bayar/lancar',
        'Regresi: memprediksi angka kontinu — contoh: harga rumah, suhu, jumlah penjualan',
        'Pertanyaan cepat: prediksi jumlah penjualan besok → Regresi (angka kontinu)',
        'Pertanyaan cepat: prediksi apakah email ini spam → Klasifikasi (kategori)',
      ],
    },
    {
      step: 4,
      title: 'Gambaran Pipeline Machine Learning',
      description:
        'Setiap proyek ML mengikuti alur yang sama: Masalah → Data → Preprocessing → Fitur → Model → Evaluasi. Kita sudah menguasai tiga langkah pertama di Fase Data (Pertemuan 1–3). Sekarang kita mulai masuk ke tahap fitur dan model.',
      keyPoints: [
        'Data: contoh yang dipakai untuk belajar',
        'Preprocessing: merapikan data agar lebih siap diproses (sudah dipelajari di P1–P2)',
        'Fitur: representasi informasi yang digunakan model (akan dipelajari di P5: BoW & TF-IDF)',
        'Model: pola yang dipelajari dari data (akan dipelajari di P6: Naïve Bayes)',
        'Evaluasi: mengukur apakah hasil model cukup baik (Confusion Matrix, F1-Score)',
      ],
      codeSnippet: {
        language: 'python',
        filename: 'pipeline_overview.py',
        code: `# Gambaran besar pipeline ML yang akan kita bangun
# ================================================
# P1-P3 (Fase Data)     → Data + Preprocessing ✅
# P4    (Hari ini)       → NLP Text Cleaning
# P5    (Minggu depan)   → Feature Extraction (BoW, TF-IDF)
# P6    (2 minggu lagi)  → Model Training + Evaluasi

# Alur lengkap:
# Teks Mentah
#   → Text Cleaning (P4)
#     → Tokenisasi (P4)
#       → Vektorisasi / BoW / TF-IDF (P5)
#         → Model Naïve Bayes (P6)
#           → Evaluasi: Accuracy, F1, Confusion Matrix (P6)`,
        explanation:
          'Setiap langkah pipeline saling bergantung. Kualitas cleaning menentukan kualitas fitur, kualitas fitur menentukan kualitas model. Itulah mengapa 80% waktu dihabiskan di preprocessing.',
      },
    },
    {
      step: 5,
      title: 'Kenapa Teks Perlu Diproses?',
      description:
        'Komputer tidak otomatis memahami teks seperti manusia. Pada tahap awal, kita merapikan teks agar lebih konsisten sebelum diubah menjadi angka. Proses ini disebut Text Preprocessing — dan langkah-langkahnya bergantung pada bahasa, dataset, dan tujuan analisis.',
      keyPoints: [
        'Text Cleaning: ubah huruf kecil (lowercase), hapus tanda baca/karakter tidak dibutuhkan',
        'Tokenization: memecah teks menjadi token/kata-kata individu',
        'Stopwords Removal: hapus kata umum yang tidak informatif (yang, dan, di, ke, dll)',
        'Penting: jangan asal menghapus kata — "tidak bagus" berbeda makna dari "bagus"',
      ],
    },
    {
      step: 6,
      title: 'Contoh Text Preprocessing',
      description:
        'Mari lihat contoh nyata bagaimana teks mentah diproses tahap demi tahap. Perhatikan bahwa setiap langkah punya tujuan spesifik dan urutan langkahnya penting.',
      keyPoints: [
        'Teks mentah: "PENGIRIMAN-nya LAMA!!! Barang kurang bagus :("',
        'Lowercase → "pengiriman-nya lama!!! barang kurang bagus :("',
        'Cleaning → "pengiriman nya lama barang kurang bagus"',
        'Tokenisasi → ["pengiriman", "nya", "lama", "barang", "kurang", "bagus"]',
      ],
      codeSnippet: {
        language: 'python',
        filename: 'text_preprocessing.py',
        code: `import re

# Teks mentah contoh
teks = "PENGIRIMAN-nya LAMA!!! Barang kurang bagus :("

# Step 1: Lowercase
teks = teks.lower()
print("Lowercase :", teks)

# Step 2: Hapus karakter non-alfanumerik (tanda baca, emotikon)
teks = re.sub(r"[^a-z0-9\\s]", " ", teks)
print("Cleaning  :", teks)

# Step 3: Hapus spasi berlebih
teks = re.sub(r"\\s+", " ", teks).strip()
print("Trimmed   :", teks)

# Step 4: Tokenisasi (pecah jadi list kata)
tokens = teks.split()
print("Tokens    :", tokens)`,
        output: `Lowercase : pengiriman-nya lama!!! barang kurang bagus :(
Cleaning  : pengiriman nya lama    barang kurang bagus
Trimmed   : pengiriman nya lama barang kurang bagus
Tokens    : ['pengiriman', 'nya', 'lama', 'barang', 'kurang', 'bagus']`,
        explanation:
          'Setiap langkah punya tujuan: lowercase menyamakan huruf, regex membersihkan karakter non-alfanumerik, tokenisasi memecah kalimat jadi kata-kata individu yang siap diproses lebih lanjut.',
      },
    },
    {
      step: 7,
      title: 'Praktik: Analisis Sentimen Sederhana',
      description:
        'Kita memakai dataset mini buatan sendiri agar praktik bisa langsung jalan tanpa mengunduh file. Langkah-langkahnya: baca data → periksa distribusi label → bersihkan teks → tokenisasi → bandingkan teks mentah dengan hasil preprocessing.',
      keyPoints: [
        'Dataset mini: 6 ulasan dengan label positif/negatif',
        'Baca data menggunakan pandas',
        'Periksa jumlah data dan distribusi label',
        'Bersihkan teks dan lakukan tokenisasi sederhana',
        'Latihan: tambahkan 2 ulasan baru dan tentukan labelnya',
      ],
      codeSnippet: {
        language: 'python',
        filename: 'praktik_sentimen.py',
        code: `import pandas as pd
import re

# Dataset mini (langsung di notebook, tanpa file)
data = {
    "ulasan": [
        "Produk BAGUS sekali!! Recommended 👍",
        "Barang jelek, RUSAK pas sampai!!",
        "Pengiriman cepat, packing rapi.",
        "TIDAK sesuai deskripsi, kecewa berat.",
        "Harga murah kualitas ok lah~",
        "Seller slow respon, barang LAMA datangnya >:(",
    ],
    "sentimen": ["positif", "negatif", "positif",
                 "negatif", "positif", "negatif"]
}
df = pd.DataFrame(data)

# Distribusi label
print(df["sentimen"].value_counts())

# Fungsi cleaning
def bersihkan_teks(teks):
    teks = teks.lower()
    teks = re.sub(r"[^a-z0-9\\s]", " ", teks)
    teks = re.sub(r"\\s+", " ", teks).strip()
    return teks

# Terapkan cleaning
df["ulasan_bersih"] = df["ulasan"].apply(bersihkan_teks)

# Tokenisasi
df["tokens"] = df["ulasan_bersih"].apply(lambda x: x.split())

# Bandingkan sebelum vs sesudah
print(df[["ulasan", "ulasan_bersih"]].head(3))`,
        output: `positif    3
negatif    3
Name: sentimen, dtype: int64

                                     ulasan                       ulasan_bersih
0  Produk BAGUS sekali!! Recommended 👍  produk bagus sekali recommended
1  Barang jelek, RUSAK pas sampai!!       barang jelek rusak pas sampai
2  Pengiriman cepat, packing rapi.        pengiriman cepat packing rapi`,
        explanation:
          'Dataset mini memungkinkan kita fokus ke konsep tanpa repot download file. Perhatikan: emotikon, tanda baca, dan huruf kapital sudah dihilangkan. Teks jadi konsisten dan siap diproses lebih lanjut.',
      },
    },
    {
      step: 8,
      title: 'Apa yang Belum Kita Lakukan?',
      description:
        'Pertemuan ini belum melatih model Machine Learning. Kita baru menyiapkan teks mentah menjadi teks bersih. Langkah selanjutnya: mengubah teks bersih menjadi fitur numerik (Pertemuan 5) dan melatih model klasifikasi (Pertemuan 6).',
      keyPoints: [
        'Belum dilakukan: mengubah teks menjadi fitur numerik (vektor)',
        'Belum dilakukan: training dan evaluasi model ML',
        'Minggu 5: Bag of Words (BoW) dan TF-IDF — mengubah teks ke angka',
        'Minggu 6: Baseline model Naïve Bayes dan evaluasi (Confusion Matrix, F1-Score)',
      ],
      alertBox: {
        type: 'note',
        title: 'Cek Pemahaman Kamu',
        message:
          '1) Kalau targetnya "positif" atau "negatif", itu klasifikasi atau regresi? 2) Apa perbedaan supervised dan unsupervised? 3) Kenapa kata "tidak" tidak boleh sembarang dihapus? 4) Apa langkah berikutnya setelah teks dibersihkan?',
      },
    },
    {
      step: 9,
      title: 'Takeaway & Penutup',
      description:
        'Fondasi yang kuat bukan berarti teori panjang. Kita cukup memahami konsep yang dibutuhkan, lalu mengujinya lewat praktik. Simpan notebook sebagai bagian dari portofolio belajarmu.',
      keyPoints: [
        'Pahami masalah dan jenis output (klasifikasi/regresi) sebelum mulai coding',
        'Ikuti pipeline ML secara bertahap — jangan langsung loncat ke model',
        'Periksa hasil preprocessing, jangan hanya percaya kode — selalu validasi output',
        'Simpan notebook sebagai bagian dari portofolio',
      ],
    },
  ],
};
