import { Meeting } from '@/types/course';

export const meeting2: Meeting = {
  id: 2,
  phaseId: 'data',
  weekNumber: 2,
  phaseMeetingNumber: 2,
  title: 'Data Preprocessing & Feature Engineering',
  subtitle:
    'Pembersihan outlier metode IQR, penanganan missing values (KNN Imputer), scaling, dan feature encoding.',
  duration: '60 – 90 Menit',
  level: 'Pemula',
  pdfResource: {
    title: 'Slide Pertemuan 2 — Preprocessing & Feature Engineering',
    filename: 'Materi Bprotik P2 Data.pdf',
    fileSize: '1.1 MB',
    downloadUrl: '/materials/Materi Bprotik P2 Data.pdf',
  },
  codeResource: {
    title: 'Starter Code Minggu 2 — IQR Outlier & KNN Imputer',
    filename: 'BPROTIC_DS_Minggu_02_Starter.ipynb',
    type: 'ipynb',
    url: 'https://colab.research.google.com/',
  },
  keyTopics: [
    'Deteksi Outlier IQR & Z-Score',
    'KNN Imputer Missing Values',
    'StandardScaler vs MinMaxScaler',
    'One-Hot & Ordinal Encoding',
    'Studi Kasus: Data Nasabah Kredit',
  ],
  overview:
    'Di dalam Data Science ada istilah "Garbage In, Garbage Out" — model sebagus apapun akan menghasilkan prediksi buruk jika datanya kotor. Dalam proyek nyata, sekitar 60–80% waktu data scientist dihabiskan untuk menyiapkan data. Preprocessing adalah tahap mengubah data mentah menjadi format yang bersih, terstruktur, dan siap dianalisis.',
  sections: [
    {
      step: 1,
      title: 'Kenapa Harus Preprocessing?',
      description:
        'Preprocessing data (pra-pemrosesan data) adalah tahap awal dalam pengolahan data atau machine learning untuk mengubah data mentah (raw data) menjadi format yang bersih, terstruktur, dan siap dianalisis. Model sebagus apapun akan menghasilkan prediksi buruk jika datanya kotor — ini prinsip fundamental "Garbage In, Garbage Out".',
      keyPoints: [
        '60–80% waktu data scientist dihabiskan di tahap ini',
        'Data mentah biasanya mengandung outlier, missing value, dan format tidak konsisten',
        'Tujuan: menghasilkan dataset bersih yang siap masuk ke algoritma Machine Learning',
        'Pipeline: Outlier Handling → Missing Value Imputation → Scaling → Encoding',
      ],
    },
    {
      step: 2,
      title: 'Penanganan Outlier',
      description:
        'Outlier adalah nilai yang jauh berbeda dari mayoritas data. Penyebabnya bisa kesalahan input (misal umur 150), kesalahan sistem, atau memang nilai ekstrem yang valid (misal gaji direktur). Jangan langsung dibuang — tanya dulu: ini error atau memang nyata? Ada dua metode utama: IQR dan Z-Score.',
      keyPoints: [
        'Metode IQR: Q1 = persentil 25, Q3 = persentil 75, IQR = Q3 − Q1',
        'Batas bawah = Q1 − 1.5 × IQR, Batas atas = Q3 + 1.5 × IQR',
        'Metode Z-Score: z = (x − mean) / std, biasanya |z| > 3 dianggap outlier',
        'IQR lebih tangguh untuk data miring; Z-Score cocok untuk distribusi normal',
      ],
      codeSnippet: {
        language: 'python',
        filename: 'outlier_iqr.py',
        code: `import pandas as pd
import numpy as np

df = pd.read_csv("data_nasabah_kredit.csv")

# --- Metode IQR ---
def hapus_outlier_iqr(df, kolom):
    Q1 = df[kolom].quantile(0.25)
    Q3 = df[kolom].quantile(0.75)
    IQR = Q3 - Q1
    batas_bawah = Q1 - 1.5 * IQR
    batas_atas  = Q3 + 1.5 * IQR
    
    mask = (df[kolom] >= batas_bawah) & (df[kolom] <= batas_atas)
    print(f"{kolom}: {(~mask).sum()} outlier ditemukan")
    return df[mask]

# Terapkan ke kolom numerik
kolom_numerik = ["umur", "pendapatan_juta", "skor_kredit", "jumlah_pinjaman_juta"]
for kol in kolom_numerik:
    df = hapus_outlier_iqr(df, kol)

print(f"Shape setelah hapus outlier: {df.shape}")`,
        output: `umur: 3 outlier ditemukan
pendapatan_juta: 7 outlier ditemukan
skor_kredit: 2 outlier ditemukan
jumlah_pinjaman_juta: 5 outlier ditemukan
Shape setelah hapus outlier: (483, 12)`,
        explanation:
          'IQR cocok untuk data yang distribusinya tidak harus normal. Nilai di luar rentang Q1−1.5×IQR sampai Q3+1.5×IQR dianggap outlier dan dibuang.',
      },
    },
    {
      step: 3,
      title: 'Imputasi Missing Value',
      description:
        'Missing Value adalah kondisi ketika suatu data tidak tersimpan / kosong pada kolom tertentu. Biasanya diwakili oleh NaN, None, null, atau sel kosong. Sebagian besar algoritma ML tidak bisa menerima nilai kosong — ada dua pilihan: hapus baris/kolom, atau isi (impute). Menghapus baris berisiko membuang banyak data.',
      keyPoints: [
        'Mean: isi dengan rata-rata — sensitif terhadap outlier',
        'Median: isi dengan nilai tengah — aman untuk data miring',
        'Modus (most_frequent): untuk kolom kategorikal',
        'KNN Imputer: cari k baris paling mirip lalu rata-ratakan — memanfaatkan hubungan antar kolom',
      ],
      alertBox: {
        type: 'tip',
        title: 'KNN Imputer vs Metode Sederhana',
        message:
          'KNN Imputer mengisi missing value berdasarkan kemiripan antar baris data menggunakan jarak Euclidean, sehingga hasilnya jauh lebih akurat dibanding mean/median karena memperhitungkan konteks spesifik setiap sampel.',
      },
    },
    {
      step: 4,
      title: 'Cara Kerja KNN Imputer',
      description:
        'KNN Imputer (K-Nearest Neighbors Imputer) adalah teknik imputasi canggih yang mengisi nilai hilang berdasarkan kemiripan karakteristik antara satu baris data dengan baris lainnya. Dibandingkan metode sederhana seperti mean atau median, KNN Imputer memanfaatkan informasi dari fitur-fitur lain yang ada pada dataset.',
      keyPoints: [
        'Langkah 1: Menghitung jarak/kemiripan menggunakan rumus Euclidean',
        'Langkah 2: Memilih K tetangga terdekat (misal K=3 atau K=5)',
        'Langkah 3: Rata-ratakan nilai dari K tetangga untuk mengisi yang kosong',
        'Nilai yang diisikan lebih akurat karena memperhitungkan konteks spesifik sampel',
      ],
      codeSnippet: {
        language: 'python',
        filename: 'knn_imputer.py',
        code: `from sklearn.impute import KNNImputer, SimpleImputer
import pandas as pd

df = pd.read_csv("data_nasabah_kredit.csv")

# Cek missing values
print(df.isnull().sum())

# --- KNN Imputer untuk kolom numerik ---
kolom_numerik = ["umur", "pendapatan_juta", "lama_bekerja_tahun",
                 "jumlah_tanggungan", "skor_kredit", "jumlah_pinjaman_juta"]

knn_imp = KNNImputer(n_neighbors=5)
df[kolom_numerik] = knn_imp.fit_transform(df[kolom_numerik])

# --- Modus untuk kolom kategorikal ---
kolom_kategori = ["pendidikan", "kota", "status_pekerjaan", "tipe_rumah"]

modus_imp = SimpleImputer(strategy="most_frequent")
df[kolom_kategori] = modus_imp.fit_transform(df[kolom_kategori])

print("Missing setelah imputasi:")
print(df.isnull().sum().sum())  # Harus 0`,
        output: `umur                  15
pendapatan_juta        8
lama_bekerja_tahun    12
jumlah_tanggungan      5
skor_kredit            6
jumlah_pinjaman_juta   4
pendidikan            20
kota                   0
status_pekerjaan       3
tipe_rumah             2

Missing setelah imputasi:
0`,
        explanation:
          'KNN Imputer dengan K=5 mencari 5 baris data paling mirip berdasarkan fitur numerik yang tersedia, lalu rata-ratakan nilainya. Untuk kolom kategorikal, gunakan SimpleImputer dengan strategy most_frequent (modus).',
      },
    },
    {
      step: 5,
      title: 'Scaling / Normalisasi',
      description:
        'Scaling (Penykalaan Fitur) adalah proses menyamakan rentang nilai dari fitur-fitur numerik agar berada dalam skala yang setara. Sebagian besar algoritma ML menghitung jarak antar-titik data (KNN, SVM) atau menggunakan optimasi gradien (Regresi Linear, Neural Networks). Jika satu kolom bernilai 1–10 dan kolom lain 100 juta–1 miliar, algoritma akan menganggap kolom besar lebih dominan padahal belum tentu demikian.',
      keyPoints: [
        'StandardScaler: ubah ke Z-score (mean=0, std=1) — cocok untuk algoritma berbasis jarak',
        'MinMaxScaler: ubah ke rentang 0–1 — cocok jika ingin mempertahankan bentuk distribusi',
        'Arti Z-score: 0 = sama dengan rata-rata, positif = di atas rata-rata, negatif = di bawah rata-rata',
        'Scaling hanya diterapkan ke fitur numerik, bukan ke kolom target',
      ],
      codeSnippet: {
        language: 'python',
        filename: 'scaling.py',
        code: `from sklearn.preprocessing import StandardScaler, MinMaxScaler

# --- StandardScaler ---
scaler = StandardScaler()
df[kolom_numerik] = scaler.fit_transform(df[kolom_numerik])

print(df[kolom_numerik].describe().round(2))

# Cek: mean harus mendekati 0, std mendekati 1
# Nilai positif = di atas rata-rata
# Nilai negatif = di bawah rata-rata

# --- Alternatif: MinMaxScaler (range 0-1) ---
# scaler_mm = MinMaxScaler()
# df[kolom_numerik] = scaler_mm.fit_transform(df[kolom_numerik])`,
        output: `        umur  pendapatan_juta  skor_kredit
count 483.00           483.00       483.00
mean    0.00             0.00         0.00
std     1.00             1.00         1.00
min    -1.82            -1.95        -2.41
max     1.76             2.34         1.98`,
        explanation:
          'Setelah StandardScaler, semua nilai berubah jadi desimal positif/negatif — ini normal. Nilai 0 artinya sama dengan rata-rata. Ini membantu algoritma ML memproses data secara lebih optimal karena semua fitur punya skala setara.',
      },
    },
    {
      step: 6,
      title: 'Encoding Kategorikal',
      description:
        'Encoding Categorical adalah proses mengubah data berbentuk teks atau kategori (nama kota, jenis kelamin, tingkat pendidikan) menjadi format numerik. Komputer dan algoritma ML bekerja menggunakan perhitungan matematika — tidak dapat memproses teks secara langsung.',
      keyPoints: [
        'Ordinal / Label Encoding: untuk kategori yang punya urutan (SMA=0, D3=1, S1=2, S2=3)',
        'One-Hot Encoding: untuk kategori tanpa urutan (kota_Jakarta, kota_Bekasi, dst)',
        'Kesalahan umum: memakai Label Encoding untuk kota — model akan mengira Bandung "lebih besar" dari Jakarta',
        'Gunakan One-Hot untuk nominal, Ordinal untuk data berurutan',
      ],
      codeSnippet: {
        language: 'python',
        filename: 'encoding.py',
        code: `from sklearn.preprocessing import OrdinalEncoder
import pandas as pd

# --- Ordinal Encoding: pendidikan (ada urutan) ---
urutan_pendidikan = [["SMA", "D3", "S1", "S2"]]
ord_enc = OrdinalEncoder(categories=urutan_pendidikan)
df["pendidikan"] = ord_enc.fit_transform(df[["pendidikan"]])
# SMA=0, D3=1, S1=2, S2=3

# --- One-Hot Encoding: kota, status_pekerjaan, tipe_rumah ---
df = pd.get_dummies(df, columns=["kota", "status_pekerjaan", "tipe_rumah"],
                    drop_first=True)

print(f"Shape setelah encoding: {df.shape}")
print(df.columns.tolist())`,
        output: `Shape setelah encoding: (483, 18)
['id_nasabah', 'umur', 'pendapatan_juta', ..., 'kota_Jakarta',
 'kota_Medan', 'kota_Surabaya', 'status_pekerjaan_Tetap',
 'status_pekerjaan_Wiraswasta', 'tipe_rumah_Milik Sendiri',
 'tipe_rumah_Sewa']`,
        explanation:
          'Ordinal Encoding digunakan untuk "pendidikan" karena ada urutan jelas (SMA < D3 < S1 < S2). One-Hot Encoding digunakan untuk "kota" karena tidak ada urutan — drop_first=True menghindari dummy variable trap.',
      },
    },
    {
      step: 7,
      title: 'Studi Kasus: Dataset Nasabah Kredit',
      description:
        'Saatnya praktik end-to-end menggunakan dataset nyata: data_nasabah_kredit.csv (500 baris, 12 kolom). Tim diminta menyiapkan data sebelum dipakai untuk membuat model prediksi risiko kredit. Target kolom: gagal_bayar (1 = Gagal Bayar, 0 = Lancar). Tujuan: menghasilkan cleaned & engineered dataset yang siap masuk ke algoritma Machine Learning.',
      keyPoints: [
        'Dataset: 500 nasabah dengan 12 kolom (numerik + kategorikal)',
        'Target: gagal_bayar (0 = Lancar, 1 = Gagal Bayar)',
        'Pipeline lengkap: Outlier IQR → KNN Imputer → Scaling → Encoding → Train/Test Split',
        'Output final: data_nasabah_clean.csv siap untuk modelling',
      ],
      codeSnippet: {
        language: 'python',
        filename: 'studi_kasus_kredit.py',
        code: `import pandas as pd
from sklearn.model_selection import train_test_split

# Baca dataset
df = pd.read_csv("data_nasabah_kredit.csv")
print(f"Shape awal: {df.shape}")  # (500, 12)

# (Setelah semua preprocessing di atas...)
# Pisahkan fitur dan target
X = df.drop(columns=["id_nasabah", "gagal_bayar"])
y = df["gagal_bayar"]

# Bagi data: 80% training, 20% testing
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

print(f"Training set: {X_train.shape}")
print(f"Testing set:  {X_test.shape}")

# Simpan data bersih
df.to_csv("data_nasabah_clean.csv", index=False)
print("Dataset bersih berhasil disimpan!")`,
        output: `Shape awal: (500, 12)
Training set: (386, 16)
Testing set:  (97, 16)
Dataset bersih berhasil disimpan!`,
        explanation:
          'Pipeline preprocessing lengkap: dari 500 baris × 12 kolom menjadi dataset bersih dengan 16 fitur (setelah encoding). Dibagi 80/20 untuk training dan testing. File ini siap digunakan di Fase Machine Learning.',
      },
    },
    {
      step: 8,
      title: 'Kesimpulan & Hasil Preprocessing',
      description:
        'Setelah seluruh pipeline selesai, data kita sudah bersih dan siap digunakan. Kenapa hasil data cleaned terlihat "berantakan" dengan angka desimal negatif? Karena data telah melalui Feature Scaling menggunakan StandardScaler — nilai asli diubah menjadi Z-score agar memiliki skala seragam. Ini justru format yang bagus untuk proyek selanjutnya seperti prediksi risiko gagal bayar.',
      keyPoints: [
        'Kualitas data meningkat: outlier ditangani dengan IQR, missing value diatasi dengan KNN Imputer',
        'Feature Engineering berhasil: fitur rasio_pinjaman memiliki korelasi 0.174 terhadap gagal_bayar',
        'Data kategori di-encoding dan fitur numerik di-standardisasi',
        'Dataset siap dibagi menjadi 80% training dan 20% testing',
      ],
      alertBox: {
        type: 'note',
        title: 'Mengapa Nilai Data Jadi Minus dan Desimal?',
        message:
          'Data telah melalui StandardScaler — nilai 0 berarti sama dengan rata-rata, positif (+) berarti di atas rata-rata, negatif (−) berarti di bawah rata-rata. Ini membantu algoritma ML seperti KNN, SVM, dan Regresi Logistik memproses data secara lebih optimal.',
      },
    },
  ],
};
