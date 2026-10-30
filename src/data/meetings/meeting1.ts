import { Meeting } from '@/types/course';

export const meeting1: Meeting = {
  id: 1,
  phaseId: 'data',
  weekNumber: 1,
  phaseMeetingNumber: 1,
  title: 'Data Ingestion & Wrangling',
  subtitle:
    'Ekstraksi data mentah melalui Web Scraping (BeautifulSoup) dan Database SQL ke dalam Pandas DataFrame.',
  duration: '60 – 90 Menit',
  level: 'Pemula',
  pdfResource: {
    title: 'Slide Pertemuan 1 — Data Ingestion & Wrangling',
    filename: 'Materi DS P1 Bprotik.pdf',
    fileSize: '5.0 MB',
    downloadUrl: '/materials/Materi DS P1 Bprotik.pdf',
  },
  codeResource: {
    title: 'Starter Code Minggu 1 — Scraping & SQL Ingestion',
    filename: 'BPROTIC_DS_Minggu_01_Starter.ipynb',
    type: 'ipynb',
    url: 'https://colab.research.google.com/',
  },
  keyTopics: [
    'Web Scraping (BeautifulSoup)',
    'SQL Database Ingestion',
    'Pandas DataFrame Wrangling',
    'Etika Data Ingestion',
    'Export CSV & Parquet',
  ],
  overview:
    'Data Scientist menghabiskan hingga 80% waktunya di fase ini. Jika data yang masuk berkualitas buruk, model analitik dan Machine Learning terbaik di dunia pun akan gagal — Garbage In, Garbage Out. Pertemuan ini fokus pada fondasi awal: menarik data mentah dari web publik dan menstrukturkannya ke format tabular.',
  sections: [
    {
      step: 1,
      title: 'Konsep Dasar Data Ingestion',
      description:
        'Data Ingestion adalah proses menarik (mengambil) data mentah dari berbagai sumber eksternal ke dalam lingkungan kerja kita. Data bisa berasal dari halaman web, API, database SQL, file CSV/Excel, atau bahkan sensor IoT. Tujuan akhirnya: mendapatkan data dalam format yang bisa diolah Python — biasanya Pandas DataFrame.',
      keyPoints: [
        'Data Ingestion: Menarik data mentah dari Web atau sumber lainnya',
        'Data Wrangling: Membersihkan & menstrukturkan data ke format tabular',
        'Target hari ini: Menghasilkan 1 Script Ingestion Python End-to-End',
      ],
    },
    {
      step: 2,
      title: 'Etika dalam Data Ingestion',
      description:
        'Sebelum mulai scraping, kita wajib memahami etika dan legalitas pengambilan data. Tidak semua website mengizinkan scraping. Selalu periksa file robots.txt, hormati rate-limit server, dan jangan mengambil data pribadi tanpa izin. Gunakan data hanya untuk tujuan edukasi dan riset yang bertanggung jawab.',
      keyPoints: [
        'Periksa robots.txt sebelum scraping website manapun',
        'Hormati rate-limit — jangan membanjiri server dengan request',
        'Jangan ambil data pribadi (PII) tanpa izin eksplisit',
        'Gunakan data hanya untuk tujuan yang sah dan etis',
      ],
    },
    {
      step: 3,
      title: 'Web Scraping dengan BeautifulSoup',
      description:
        'Web Scraping adalah teknik mengekstrak informasi dari halaman web secara otomatis. Kita menggunakan library requests untuk mengunduh HTML dan BeautifulSoup untuk mem-parsing struktur DOM lalu mengambil elemen yang kita butuhkan (tabel, teks, link, dll).',
      keyPoints: [
        'requests: mengunduh konten HTML dari URL',
        'BeautifulSoup: mem-parsing HTML dan mencari elemen dengan CSS selector atau tag',
        'Teknik dasar: find(), find_all(), select(), get_text()',
        'Hasil scraping ditampung dalam list of dictionaries lalu dikonversi ke DataFrame',
      ],
      codeSnippet: {
        language: 'python',
        filename: 'scraping_dasar.py',
        code: `import requests
from bs4 import BeautifulSoup
import pandas as pd

# 1. Unduh halaman web
url = "https://example.com/data-tabel"
response = requests.get(url)
response.raise_for_status()  # Pastikan request berhasil

# 2. Parse HTML dengan BeautifulSoup
soup = BeautifulSoup(response.text, "html.parser")

# 3. Cari semua baris tabel
tabel = soup.find("table")
baris_semua = tabel.find_all("tr")

# 4. Ekstrak data ke list of dicts
data = []
for baris in baris_semua[1:]:  # skip header
    kolom = baris.find_all("td")
    data.append({
        "nama":  kolom[0].get_text(strip=True),
        "nilai": kolom[1].get_text(strip=True),
    })

# 5. Konversi ke DataFrame
df = pd.DataFrame(data)
print(df.head())`,
        output: `  nama    nilai
0 Alice   85
1 Bob     92
2 Carol   78`,
        explanation:
          'Langkah dasar scraping: kirim HTTP request → parse HTML → cari elemen target → kumpulkan data → buat DataFrame. Pastikan selalu cek robots.txt dan tambahkan delay antar request.',
      },
    },
    {
      step: 4,
      title: 'Data Wrangling dengan Pandas',
      description:
        'Setelah data berhasil ditarik, tahap selanjutnya adalah Data Wrangling — membersihkan dan menstrukturkan data mentah agar siap dianalisis. Ini termasuk menangani kolom yang salah tipe, menghapus duplikat, memperbaiki format, dan memfilter baris yang tidak valid.',
      keyPoints: [
        'df.info() dan df.describe() untuk inspeksi awal',
        'df.dtypes untuk cek tipe data setiap kolom',
        'df.drop_duplicates() untuk hapus baris duplikat',
        'df.rename() dan astype() untuk standardisasi nama dan tipe kolom',
      ],
      codeSnippet: {
        language: 'python',
        filename: 'wrangling_dasar.py',
        code: `import pandas as pd

# Baca data hasil scraping
df = pd.read_csv("data_mentah.csv")

# Inspeksi awal
print(df.shape)          # (500, 12) — 500 baris, 12 kolom
print(df.info())         # tipe data & missing count
print(df.describe())     # statistik deskriptif

# Hapus duplikat
df = df.drop_duplicates()

# Perbaiki tipe data
df["umur"] = pd.to_numeric(df["umur"], errors="coerce")
df["pendapatan_juta"] = pd.to_numeric(df["pendapatan_juta"], errors="coerce")

# Standardisasi nama kolom (lowercase, underscore)
df.columns = df.columns.str.lower().str.replace(" ", "_")

# Cek missing values
print(df.isnull().sum())`,
        output: `(500, 12)
id_nasabah             0
umur                  15
pendapatan_juta        8
lama_bekerja_tahun    12
...
gagal_bayar            0`,
        explanation:
          'Wrangling dimulai dari inspeksi (shape, info, describe), lalu bersihkan duplikat dan perbaiki tipe data. Cek missing values untuk mengetahui kolom mana yang perlu di-handle pada pertemuan selanjutnya.',
      },
    },
    {
      step: 5,
      title: 'Export Data ke CSV',
      description:
        'Langkah terakhir dari pipeline ingestion adalah menyimpan DataFrame yang sudah dibersihkan ke file output. Format CSV paling umum dipakai karena mudah dibaca dan universal. Untuk dataset besar, bisa gunakan Parquet yang lebih efisien.',
      keyPoints: [
        'df.to_csv() untuk export ke format CSV',
        'Gunakan index=False agar tidak menyimpan index baris',
        'Format Parquet (df.to_parquet()) untuk dataset besar dan efisien',
        'File output ini menjadi input untuk proses Preprocessing di Pertemuan 2',
      ],
      codeSnippet: {
        language: 'python',
        filename: 'export_data.py',
        code: `# Export ke CSV
df.to_csv("data_bersih.csv", index=False)
print("Data berhasil disimpan! Shape:", df.shape)

# Alternatif: export ke Parquet (lebih efisien)
# df.to_parquet("data_bersih.parquet", index=False)`,
        output: `Data berhasil disimpan! Shape: (498, 12)`,
        explanation:
          'File CSV ini menjadi "bahan baku" untuk Pertemuan 2 (Preprocessing). Selalu gunakan index=False agar tidak ada kolom index tambahan.',
      },
    },
  ],
};
