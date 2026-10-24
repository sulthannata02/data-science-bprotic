import { Phase, Meeting } from '@/types/course';

export const phasesData: Phase[] = [
  {
    id: 'data',
    number: 1,
    title: 'Fase 1: Data',
    badge: 'Data Foundation & Exploration',
    color: '#0ea5e9',
    gradient: 'linear-gradient(135deg, #0284c7, #38bdf8)',
    tagline: 'Python, NumPy, Pandas, Data Wrangling & EDA',
    description:
      'Kuasai fondasi utama data scientist: manipulasi array multidimensi, pembersihan data kotor, transformasi data tabular berskala besar, hingga visualisasi pola tersembunyi dengan Matplotlib & Seaborn.',
    iconName: 'Database',
    meetingIds: [1, 2, 3],
  },
  {
    id: 'ml',
    number: 2,
    title: 'Fase 2: Machine Learning',
    badge: 'Predictive Modeling & Discovery',
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #7c3aed, #a855f7)',
    tagline: 'Supervised Learning, Unsupervised Learning & Model Evaluation',
    description:
      'Bangun model prediksi cerdas dari data historis. Pelajari algoritma Regresi untuk nilai kontinu, Klasifikasi (Decision Tree, Random Forest) untuk label kategori, hingga Clustering (K-Means) untuk segmentasi tanpa label.',
    iconName: 'Cpu',
    meetingIds: [4, 5, 6],
  },
  {
    id: 'ai',
    number: 3,
    title: 'Fase 3: Artificial Intelligence',
    badge: 'Deep Learning & Modern AI',
    color: '#ec4899',
    gradient: 'linear-gradient(135deg, #db2777, #f43f5e)',
    tagline: 'Neural Networks, NLP, LLM Integration & Deployment',
    description:
      'Melangkah ke era AI modern: pahami arsitektur Jaringan Saraf Tiruan (Deep Learning), pengolahan bahasa alami (NLP & Text Sentiment Analysis), pemanfaatan Large Language Models (LLM), hingga mendemokan model ke antarmuka web.',
    iconName: 'Sparkles',
    meetingIds: [7, 8, 9],
  },
];

export const meetingsData: Record<number, Meeting> = {
  1: {
    id: 1,
    phaseId: 'data',
    weekNumber: 1,
    phaseMeetingNumber: 1,
    title: 'Setup Environment & NumPy Fundamentals',
    subtitle:
      'Membangun pondasi komputasi numerik dengan Python & NumPy untuk manipulasi array berdimensi tinggi secara efisien.',
    duration: '150 Menit',
    level: 'Pemula',
    pdfResource: {
      title: 'Slide Pertemuan 1 - Fondasi NumPy & Environment.pdf',
      filename: 'BPROTIC_DS_Pertemuan_01_NumPy.pdf',
      fileSize: '3.4 MB',
      downloadUrl: '/materials/pertemuan-1.pdf',
    },
    codeResource: {
      title: 'Starter Notebook: NumPy Exercises & Speed Test',
      filename: 'pertemuan_01_numpy_starter.ipynb',
      type: 'ipynb',
      url: 'https://colab.research.google.com/',
    },
    keyTopics: [
      'Google Colab & VS Code Setup',
      'Python List vs NumPy ndarray',
      'Vectorization & Broadcasting',
      'Indexing, Slicing & Masking',
      'Statistik Deskriptif Dasar (Mean, Median, Std)',
    ],
    overview:
      'Pertemuan pembuka ini memperkenalkan ekosistem pemrograman Data Science. Kita akan menyiapkan notebook Google Colab dan mempelajari pustaka komputasi numerik paling fundamental di Python, yaitu NumPy. Kamu akan memahami mengapa NumPy jauh lebih cepat daripada list bawaan Python dan bagaimana memanipulasi matriks untuk analisis data kuantitatif.',
    sections: [
      {
        step: 1,
        title: 'Setup Environment & Kenapa Harus NumPy?',
        description:
          'Data Science bekerja dengan ribuan hingga jutaan angka. List biasa di Python fleksibel tetapi lambat karena setiap elemen adalah objek memori terpisah. NumPy (Numerical Python) menyimpan data dalam memori contiguous array C, memberikan efisiensi kecepatan komputasi hingga 50x lebih cepat.',
        keyPoints: [
          'Jupyter Notebook / Google Colab menyediakan lingkungan eksekusi interaktif sel per sel.',
          'NumPy menggunakan tipe data homogen (seluruh elemen memiliki tipe sama, misal int32/float64).',
          'Operasi matematis dilakukan secara vectorized (tanpa loop manual for/while).',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'intro_numpy.py',
          code: `import numpy as np

# Membuat Python List biasa
list_data = [10, 20, 30, 40, 50]

# Mengonversi ke NumPy ndarray 1 Dimensi
array_data = np.array(list_data)

print("Tipe data objek:", type(array_data))
print("Bentuk dimensi (shape):", array_data.shape)
print("Tipe data elemen (dtype):", array_data.dtype)`,
          output: `Tipe data objek: <class 'numpy.ndarray'>
Bentuk dimensi (shape): (5,)
Tipe data elemen (dtype): int64`,
          explanation:
            'Perhatikan atribut shape yang menunjukkan panjang array dan dtype yang merepresentasikan tipe homogen elemen.',
        },
        alertBox: {
          type: 'tip',
          title: 'Tips Lingkungan Kerja',
          message:
            'Gunakan Google Colab jika perangkatmu memiliki spek terbatas, karena Google menyediakan RAM dan GPU gratis langsung dari cloud browser tanpa perlu instalasi lokal.',
        },
      },
      {
        step: 2,
        title: 'Matriks 2D, Indexing & Vektorisasi',
        description:
          'Data dalam dunia nyata umumnya berbentuk tabel atau matriks (baris x kolom). NumPy memudahkan pembentukan matriks berdimensi dua, pemilihan elemen secara presisi dengan baris dan kolom, serta operasi aritmatika instan antar matriks.',
        keyPoints: [
          'Sintaks indexing NumPy: array[baris, kolom].',
          'Slicing menggunakan operator titik dua (:): array[start:end, start:end].',
          'Vektorisasi memungkinkan kalkulasi langsung seperti array * 2 tanpa loop.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'matrix_operations.py',
          code: `import numpy as np

# Matriks 2D (3 baris x 4 kolom)
matrix = np.array([
    [12, 15, 18, 20],
    [22, 25, 28, 30],
    [32, 35, 38, 40]
])

# Mengambil elemen di baris ke-1 (indeks 0), kolom ke-2 (indeks 1)
print("Elemen (0, 1):", matrix[0, 1])

# Mengambil seluruh baris ke-2
print("Baris ke-2:", matrix[1, :])

# Mengambil seluruh elemen kolom ke-4
print("Kolom terakhir:", matrix[:, -1])

# Operasi Vektorisasi: Diskon 10% untuk semua nilai
diskon_matrix = matrix * 0.90
print("\\nHasil setelah diskon 10%:\\n", diskon_matrix)`,
          output: `Elemen (0, 1): 15
Baris ke-2: [22 25 28 30]
Kolom terakhir: [20 30 40]

Hasil setelah diskon 10%:
 [[10.8 13.5 16.2 18. ]
 [19.8 22.5 25.2 27. ]
 [28.8 31.5 34.2 36. ]]`,
          explanation:
            'Operasi `matrix * 0.90` dieksekusi secara instan ke setiap elemen matriks melalui mekanisme broadcasting.',
        },
      },
      {
        step: 3,
        title: 'Boolean Masking & Statistik Deskriptif',
        description:
          'Teknik Boolean Masking memungkinkan kita menyaring data berdasarkan kondisi logika (misal: mencari seluruh transaksi di atas 50 juta). Dilanjutkan dengan perhitungan ringkasan statistik seperti rata-rata (mean), median, variansi, dan standar deviasi.',
        keyPoints: [
          'Boolean mask menghasilkan array bernilai True/False sesuai kondisi perbandingan.',
          'np.mean() menghitung rata-rata, np.std() menghitung deviasi standar penyebaran data.',
          'Parameter axis=0 bekerja vertikal per kolom, sedangkan axis=1 bekerja horizontal per baris.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'boolean_mask_stats.py',
          code: `import numpy as np

# Simulasi data penjualan 8 cabang (dalam jutaan rupiah)
penjualan = np.array([45, 82, 33, 91, 120, 67, 54, 88])

# 1. Boolean Masking: Cari cabang dengan penjualan > 75 juta
target_tercapai = penjualan > 75
print("Mask Boolean:", target_tercapai)
print("Data cabang yang lolos target:", penjualan[target_tercapai])

# 2. Ringkasan Statistik Deskriptif
print("\\nRata-rata (Mean):", np.mean(penjualan))
print("Nilai Tengah (Median):", np.median(penjualan))
print("Standar Deviasi:", np.std(penjualan))
print("Penjualan Tertinggi:", np.max(penjualan))
print("Penjualan Terendah:", np.min(penjualan))`,
          output: `Mask Boolean: [False  True False  True  True False False  True]
Data cabang yang lolos target: [ 82  91 120  88]

Rata-rata (Mean): 72.5
Nilai Tengah (Median): 74.5
Standar Deviasi: 26.69737814842581
Penjualan Tertinggi: 120
Penjualan Terendah: 33`,
          explanation:
            'Dengan boolean indexing, kita dapat memfilter subset data kompleks hanya dalam satu baris kode tanpa if-else manual.',
        },
      },
    ],
    caseStudy: {
      title: 'Studi Kasus 1: Audit Matriks Nilai & Performa Penjualan BPROTIC',
      description:
        'Sebagai Data Analyst di divisi BPROTIC, kamu diberikan matriks data penjualan merchandise organisasi selama 4 kuartal (Q1, Q2, Q3, Q4) untuk 5 produk berbeda (Kaos, Hoodie, Tumbler, Notebook, Lanyard). Selesaikan instruksi berikut menggunakan NumPy murni tanpa library tambahan.',
      instructions: [
        'Buatlah array 2D NumPy berukuran 5x4 berisi angka penjualan acak antara 50 hingga 300 unit (gunakan np.random.seed(42)).',
        'Hitung total penjualan per produk sepanjang tahun (penjumlahan per baris: axis=1).',
        'Hitung rata-rata penjualan seluruh produk pada Kuartal 4 (kolom terakhir).',
        'Gunakan boolean masking untuk menemukan produk mana saja yang pernah mencatatkan penjualan di atas 200 unit dalam satu kuartal.',
        'Normalisasikan data penjualan tersebut ke rentang 0-1 menggunakan rumus Min-Max: (X - X_min) / (X_max - X_min).',
      ],
      expectedOutput:
        'Sebuah file Jupyter Notebook (.ipynb) berisi kode terstruktur, komentar penjelasan pada tiap tahap logika, serta output print statistik yang rapi.',
      hints: [
        'Gunakan np.random.randint(50, 301, size=(5, 4)) untuk membuat data.',
        'Gunakan np.sum(array, axis=1) untuk agregasi horizontal.',
        'Perhatikan np.min(array) dan np.max(array) saat menghitung normalisasi Min-Max.',
      ],
    },
    quiz: {
      question:
        'Manakah atribut NumPy ndarray yang digunakan untuk mengetahui jumlah baris dan kolom suatu matriks?',
      options: ['matrix.size', 'matrix.shape', 'matrix.ndim', 'matrix.dtype'],
      correctAnswer: 1,
      explanation:
        'Atribut .shape mengembalikan tuple berupa dimensi array (misal: (5, 4) berarti 5 baris dan 4 kolom). .size adalah total elemen, .ndim adalah jumlah dimensi, dan .dtype adalah tipe data elemen.',
    },
  },

  2: {
    id: 2,
    phaseId: 'data',
    weekNumber: 2,
    phaseMeetingNumber: 2,
    title: 'Data Wrangling & Manipulation dengan Pandas',
    subtitle:
      'Teknik membaca, membersihkan, menyaring, dan mentransformasi data tabular kotor menjadi dataset siap analisis.',
    duration: '150 Menit',
    level: 'Pemula',
    pdfResource: {
      title: 'Slide Pertemuan 2 - Pandas Data Wrangling.pdf',
      filename: 'BPROTIC_DS_Pertemuan_02_Pandas.pdf',
      fileSize: '4.1 MB',
      downloadUrl: '/materials/pertemuan-2.pdf',
    },
    codeResource: {
      title: 'Starter Notebook: Cleaning Raw E-Commerce Dataset',
      filename: 'pertemuan_02_pandas_starter.ipynb',
      type: 'ipynb',
      url: 'https://colab.research.google.com/',
    },
    keyTopics: [
      'Pandas Series vs DataFrame',
      'Membaca Data CSV & Excel (read_csv)',
      'Data Inspection (head, info, describe)',
      'Handling Missing Values (isnull, fillna, dropna)',
      'Handling Duplicates & Data Type Casting',
      'Filtering & Conditional Slicing',
    ],
    overview:
      'Di industri nyata, 80% waktu seorang praktisi data dihabiskan untuk membersihkan data mentah yang berantakan (dirty data). Di pertemuan ini, kita menggunakan Pandas—pustaka manipulasi data tabular terpopuler di dunia Python. Kamu akan belajar mengimpor file CSV, mendeteksi nilai kosong (NaN), mengisi missing values, membuang duplikat, dan mengonversi tipe data.',
    sections: [
      {
        step: 1,
        title: 'Membaca Dataset & Inspeksi Awal DataFrame',
        description:
          'DataFrame adalah struktur data tabular 2 dimensi berlabel yang mirip dengan spreadsheet Excel atau tabel SQL. Langkah awal setiap analisis selalu diawali dengan mengecek ukuran dataset, nama kolom, tipe data, dan sampel 5 baris teratas.',
        keyPoints: [
          'pd.read_csv() digunakan untuk memuat file teks CSV ke dalam memori.',
          'df.head() menampilkan 5 baris pertama, df.tail() menampilkan baris terakhir.',
          'df.info() memberikan ringkasan tipe data dan jumlah nilai non-null per kolom.',
          'df.describe() menghasilkan ringkasan statistik (count, mean, std, min, quartiles, max).',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'pandas_inspection.py',
          code: `import pandas as pd

# Simulasi pembuatan DataFrame transaksi e-commerce
data = {
    'transaksi_id': ['TRX001', 'TRX002', 'TRX003', 'TRX004', 'TRX005'],
    'nama_pelanggan': ['Budi Santoso', 'Siti Rahma', 'Ahmad Fauzi', 'Dewi Lestari', 'Eko Prasetyo'],
    'kategori': ['Elektronik', 'Fashion', 'Elektronik', 'Kuliner', 'Fashion'],
    'total_belanja': [1500000, 250000, 3200000, 75000, 480000],
    'rating': [5.0, 4.0, None, 4.5, 3.0]
}

df = pd.DataFrame(data)

print("--- 5 Baris Pertama ---")
print(df.head())

print("\\n--- Ringkasan Info Kolom ---")
print(df.info())`,
          output: `--- 5 Baris Pertama ---
  transaksi_id nama_pelanggan    kategori  total_belanja  rating
0       TRX001   Budi Santoso  Elektronik        1500000     5.0
1       TRX002     Siti Rahma     Fashion         250000     4.0
2       TRX003    Ahmad Fauzi  Elektronik        3200000     NaN
3       TRX004   Dewi Lestari     Kuliner          75000     4.5
4       TRX005   Eko Prasetyo     Fashion         480000     3.0

--- Ringkasan Info Kolom ---
<class 'pandas.core.frame.DataFrame'>
RangeIndex: 5 entries, 0 to 4
Data columns (total 5 columns):
 #   Column          Non-Null Count  Dtype  
---  ------          --------------  -----  
 0   transaksi_id    5 non-null      object 
 1   nama_pelanggan  5 non-null      object 
 2   kategori        5 non-null      object 
 3   total_belanja   5 non-null      int64  
 4   rating          4 non-null      float64
dtypes: float64(1), int64(1), object(3)
memory usage: 328.0+ bytes
None`,
          explanation:
            'Perhatikan kolom rating yang hanya memiliki 4 non-null values. Itu artinya terdapat 1 nilai yang hilang (missing value).',
        },
      },
      {
        step: 2,
        title: 'Handling Missing Values (NaN) & Duplikat Data',
        description:
          'Data yang memiliki nilai kosong dapat merusak performa model Machine Learning. Kita memiliki dua strategi: menghapus baris tersebut (dropna) jika data banyak, atau melakukan imputasi nilai (fillna) dengan rata-rata/median.',
        keyPoints: [
          'df.isnull().sum() menghitung total nilai kosong di setiap kolom.',
          'df.dropna() membuang baris atau kolom yang mengandung NaN.',
          'df.fillna(df["kolom"].mean()) mengimputasi nilai kosong dengan rata-rata.',
          'df.drop_duplicates() membersihkan catatan data ganda.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'cleaning_pipeline.py',
          code: `import pandas as pd
import numpy as np

# DataFrame dengan missing values & duplikat
raw_data = {
    'user_id': [101, 102, 103, 103, 104, 105],
    'usia': [25, np.nan, 29, 29, 35, np.nan],
    'skor': [88, 92, 79, 79, 95, 84]
}

df = pd.DataFrame(raw_data)

# 1. Cek jumlah missing values
print("Missing values per kolom:\\n", df.isnull().sum())

# 2. Hapus baris duplikat berdasarkan user_id
df_clean = df.drop_duplicates(subset=['user_id']).copy()

# 3. Imputasi nilai kosong pada kolom usia menggunakan median
median_usia = df_clean['usia'].median()
df_clean['usia'] = df_clean['usia'].fillna(median_usia)

print("\\nDataFrame setelah dibersihkan:\\n", df_clean)`,
          output: `Missing values per kolom:
 user_id    0
usia       2
skor       0
dtype: int64

DataFrame setelah dibersihkan:
    user_id  usia  skor
0      101  25.0    88
1      102  29.0    92
2      103  29.0    79
4      104  35.0    95
5      105  29.0    84`,
          explanation:
            'Nilai NaN pada usia user 102 dan 105 berhasil diisi dengan angka 29.0 (median usia), dan baris duplikat index 3 otomatis tereliminasi.',
        },
        alertBox: {
          type: 'warning',
          title: 'Perhatian Imputasi',
          message:
            'Gunakan median daripada mean jika data memiliki pencilan ekstrem (outlier), agar nilai imputasi tidak bias tertarik angka ekstrim.',
        },
      },
      {
        step: 3,
        title: 'Filtering Canggih & Pembuatan Fitur Baru (Feature Engineering)',
        description:
          'Saring data dengan multi-kondisi menggunakan operator logika bitwise (& untuk AND, | untuk OR). Kita juga dapat membuat kolom baru yang dihitung dari kolom yang sudah ada.',
        keyPoints: [
          'Gunakan tanda kurung pada setiap kondisi logika: (df["usia"] > 20) & (df["skor"] > 85).',
          'Method .apply() atau lambda memungkinkan transformasi kustom pada setiap baris.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'filtering_features.py',
          code: `import pandas as pd

df = pd.DataFrame({
    'nama': ['Rian', 'Maya', 'Doni', 'Salsa', 'Kevin'],
    'skor_teori': [75, 90, 85, 60, 95],
    'skor_praktik': [80, 92, 70, 65, 98]
})

# Membuat kolom baru: Rata-rata Nilai
df['nilai_akhir'] = (df['skor_teori'] + df['skor_praktik']) / 2

# Kolom kategori status kelulusan dengan lambda
df['status'] = df['nilai_akhir'].apply(lambda x: 'Lulus' if x >= 75 else 'Remedial')

# Filter mahasiswa yang Lulus dengan nilai akhir > 85
mahasiswa_top = df[(df['status'] == 'Lulus') & (df['nilai_akhir'] > 85)]

print(df)
print("\\nMahasiswa Kategori Top:\\n", mahasiswa_top)`,
          output: `    nama  skor_teori  skor_praktik  nilai_akhir    status
0   Rian          75            80         77.5     Lulus
1   Maya          90            92         91.0     Lulus
2   Doni          85            70         77.5     Lulus
3  Salsa          60            65         62.5  Remedial
4  Kevin          95            98         96.5     Lulus

Mahasiswa Kategori Top:
     nama  skor_teori  skor_praktik  nilai_akhir status
1   Maya          90            92         91.0  Lulus
4  Kevin          95            98         96.5  Lulus`,
          explanation:
            'Pembuatan kolom nilai_akhir dan filtering kondisi ganda dieksekusi dengan bersih menggunakan sintaks ekspresif Pandas.',
        },
      },
    ],
    caseStudy: {
      title: 'Studi Kasus 2: Data Cleaning & Preprocessing Transaksi Toko Online',
      description:
        'Diberikan raw dataset transaksi toko online dengan berbagai masalah data kotor: format tanggal tidak seragam, missing values pada kolom pendapatan, nomor telepon duplikat, dan status transaksi yang belum distandardisasi.',
      instructions: [
        'Muat dataset kotor ke dalam Pandas DataFrame.',
        'Deteksi dan cetak persentase missing values pada tiap kolom.',
        'Lakukan imputasi nilai pada kolom numerik menggunakan median dan kolom kategorikal menggunakan modus (mode).',
        'Konversi kolom tanggal yang bertipe string ke format datetime menggunakan pd.to_datetime().',
        'Buat kolom baru "kategori_belanja": "Tinggi" jika total > Rp 1.000.000, "Sedang" jika Rp 300.000 - Rp 1.000.000, dan "Rendah" jika < Rp 300.000.',
        'Simpan dataset bersih ke file CSV baru bernama "clean_transactions.csv" tanpa index.',
      ],
      expectedOutput:
        'File Jupyter Notebook (.ipynb) yang mendemonstrasikan proses cleaning sebelum dan sesudah (before-after audit table) beserta file CSV hasil pembersihan.',
      hints: [
        'Gunakan df.isna().mean() * 100 untuk melihat persentase missing value.',
        'Gunakan pd.cut() atau np.select() untuk membuat kategori belanja.',
        'Gunakan df.to_csv("clean_transactions.csv", index=False) untuk menyimpan.',
      ],
    },
    quiz: {
      question:
        'Method Pandas manakah yang paling tepat digunakan untuk menghapus baris duplikat dari sebuah DataFrame?',
      options: [
        'df.delete_duplicates()',
        'df.drop_duplicates()',
        'df.remove_copies()',
        'df.strip_duplicates()',
      ],
      correctAnswer: 1,
      explanation:
        'df.drop_duplicates() adalah method resmi Pandas untuk membuang baris data ganda secara otomatis dengan opsi parameter subset dan keep.',
    },
  },

  3: {
    id: 3,
    phaseId: 'data',
    weekNumber: 3,
    phaseMeetingNumber: 3,
    title: 'Exploratory Data Analysis (EDA) & Data Visualization',
    subtitle:
      'Eksplorasi pola data, agregasi kelompok, dan visualisasi grafik interaktif dengan Matplotlib & Seaborn.',
    duration: '150 Menit',
    level: 'Menengah',
    pdfResource: {
      title: 'Slide Pertemuan 3 - Visualisasi Data & EDA.pdf',
      filename: 'BPROTIC_DS_Pertemuan_03_EDA_Viz.pdf',
      fileSize: '5.2 MB',
      downloadUrl: '/materials/pertemuan-3.pdf',
    },
    codeResource: {
      title: 'Starter Notebook: End-to-End EDA on Customer Dataset',
      filename: 'pertemuan_03_eda_visualization.ipynb',
      type: 'ipynb',
      url: 'https://colab.research.google.com/',
    },
    keyTopics: [
      'Agregasi Kelompok: groupby() & pivot_table()',
      'Distribusi Data & Deteksi Outlier (Boxplot & IQR)',
      'Visualisasi Matplotlib: Line plot, Bar chart, Scatter plot',
      'Visualisasi Seaborn: Histplot, Countplot, Pairplot',
      'Korelasi Matriks Antar Variabel (Correlation Heatmap)',
      'Storytelling Insight Bisnis dari Visualisasi',
    ],
    overview:
      'Di pertemuan terakhir Fase Data, kita menyatukan seluruh kemampuan pembersihan data ke dalam teknik Exploratory Data Analysis (EDA). EDA adalah langkah investigasi kritis untuk menemukan pola tersembunyi, anomali, hipotesis hubungan antar variabel, dan ringkasan insight bisnis sebelum melangkah ke pemodelan Machine Learning di Fase 2.',
    sections: [
      {
        step: 1,
        title: 'Agregasi Data Menggunakan GroupBy & Pivot Table',
        description:
          'Seringkali kita ingin melihat ringkasan metrik berdasarkan kelompok tertentu, misalnya rata-rata gaji berdasarkan divisi kerja atau total pendapatan per kota.',
        keyPoints: [
          'Pola Split-Apply-Combine adalah inti cara kerja .groupby().',
          'df.groupby("kategori")["kolom_target"].agg(["mean", "median", "count"])',
          'Pivot Table memudahkan tabulasi silang dua dimensi antar kelompok kategori.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'aggregation_eda.py',
          code: `import pandas as pd

df = pd.DataFrame({
    'kota': ['Jakarta', 'Bandung', 'Jakarta', 'Surabaya', 'Bandung', 'Jakarta'],
    'divisi': ['Tech', 'Marketing', 'Tech', 'Tech', 'Finance', 'Finance'],
    'gaji': [18000000, 11000000, 22000000, 15000000, 13000000, 16000000]
})

# Agregasi Rata-rata dan Jumlah Karyawan per Kota
summary_kota = df.groupby('kota')['gaji'].agg(
    gaji_rata_rata='mean',
    jumlah_karyawan='count'
).reset_index()

print("--- Ringkasan Gaji per Kota ---")
print(summary_kota)

# Pivot Table: Rata-rata gaji berdasarkan Kota dan Divisi
pivot = pd.pivot_table(df, values='gaji', index='kota', columns='divisi', aggfunc='mean')
print("\\n--- Pivot Table Gaji (Kota x Divisi) ---")
print(pivot.fillna('-'))`,
          output: `--- Ringkasan Gaji per Kota ---
       kota  gaji_rata_rata  jumlah_karyawan
0   Bandung        12000000                2
1   Jakarta        18666667                3
2  Surabaya        15000000                1

--- Pivot Table Gaji (Kota x Divisi) ---
divisi        Finance Marketing         Tech
kota                                        
Bandung    13000000.0 11000000.0            -
Jakarta    16000000.0         -  20000000.0
Surabaya            -         -  15000000.0`,
          explanation:
            'Pivot table menyajikan data agregasi multidimensi dalam bentuk matriks yang mudah dibaca dan diinterpretasikan manajemen.',
        },
      },
      {
        step: 2,
        title: 'Visualisasi Distribusi & Deteksi Outlier',
        description:
          'Melihat angka statistik saja seringkali menipu (fenomena Anscombe quartet). Dengan grafik distribusi (histogram/KDE) dan Boxplot, kita bisa melihat skewness serta mendeteksi outlier secara visual.',
        keyPoints: [
          'Histogram memperlihatkan bentuk distribusi (apakah normal / miring / skewed).',
          'Boxplot memperlihatkan kuartil Q1, Median (Q2), Q3, serta batas IQR whisker untuk outlier.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'distribution_viz.py',
          code: `import matplotlib.pyplot as plt
import seaborn as sns
import numpy as np

# Simulasi data usia pelanggan
np.random.seed(42)
usia_normal = np.random.normal(loc=28, scale=5, size=200)
# Tambahkan 3 outlier ekstrem (usia 75, 80, 82)
usia = np.append(usia_normal, [75, 80, 82])

# Plotting Subplot (1 baris x 2 kolom)
plt.style.use('seaborn-v0_8-darkgrid' if 'seaborn-v0_8-darkgrid' in plt.style.available else 'default')
fig, axes = plt.subplots(1, 2, figsize=(12, 4))

# 1. Histogram Distribusi
sns.histplot(usia, kde=True, color='#0ea5e9', ax=axes[0])
axes[0].set_title("Distribusi Usia Pelanggan")

# 2. Boxplot Deteksi Outlier
sns.boxplot(x=usia, color='#38bdf8', ax=axes[1])
axes[1].set_title("Boxplot Deteksi Outlier Usia")

plt.tight_layout()
# plt.savefig('distribusi_usia.png')
print("Visualisasi berhasil di-generate!")`,
          output: `Visualisasi berhasil di-generate!
[Plot Matplotlib ditampilkan: Grafik histogram menunjukkan lonjakan di usia 25-30, sedangkan boxplot menandai 3 titik outlier di atas nilai 60]`,
          explanation:
            'Titik-titik di luar whisker boxplot secara gamblang menunjukkan pencilan data yang perlu ditangani sebelum pemodelan.',
        },
      },
      {
        step: 3,
        title: 'Correlation Matrix & Korelasi Multivariat',
        description:
          'Korelasi Pearson mengukur kekuatan hubungan linier antara dua variabel numerik (-1 hingga +1). Visualisasi Heatmap korelasi sangat penting untuk memilih fitur prediktor Machine Learning.',
        keyPoints: [
          'Nilai mendekati +1: Korelasi positif kuat (satu variabel naik, yang lain naik).',
          'Nilai mendekati -1: Korelasi negatif kuat (satu variabel naik, yang lain turun).',
          'Nilai mendekati 0: Tidak ada hubungan linier.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'correlation_heatmap.py',
          code: `import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

# Dataset kepuasan pelanggan
df = pd.DataFrame({
    'jam_belajar': [2, 5, 8, 10, 12, 3, 7, 9],
    'kehadiran_persen': [60, 80, 95, 100, 90, 70, 85, 90],
    'jam_main_game': [8, 5, 2, 1, 0, 7, 3, 1],
    'nilai_ujian': [55, 72, 88, 95, 96, 62, 80, 90]
})

# Menghitung matriks korelasi
corr_matrix = df.corr()

plt.figure(figsize=(8, 6))
sns.heatmap(corr_matrix, annot=True, cmap='Blues', fmt=".2f", linewidths=0.5)
plt.title("Matriks Korelasi Faktor Nilai Ujian")
plt.tight_layout()
print(corr_matrix)`,
          output: `                  jam_belajar  kehadiran_persen  jam_main_game  nilai_ujian
jam_belajar          1.000000          0.916892      -0.970143     0.985611
kehadiran_persen     0.916892          1.000000      -0.908861     0.932454
jam_main_game       -0.970143         -0.908861       1.000000    -0.979024
nilai_ujian          0.985611          0.932454      -0.979024     1.000000`,
          explanation:
            'Terlihat jelas jam_belajar berkorelasi positif sangat kuat (+0.99) dengan nilai_ujian, sementara jam_main_game berkorelasi negatif (-0.98).',
        },
      },
    ],
    caseStudy: {
      title: 'Studi Kasus 3: End-to-End EDA Customer Churn Analysis',
      description:
        'Sebuah perusahaan subscription streaming ingin mengetahui mengapa banyak pelanggan memutuskan berhenti berlangganan (Churn = True). Buatlah laporan EDA lengkap dengan visualisasi dan kesimpulan actionable bisnis.',
      instructions: [
        'Muat dataset pelanggan churn ke dalam Pandas.',
        'Lakukan inspeksi tipe data, handling missing value, dan konversi kolom.',
        'Buat visualisasi persentase pelanggan yang churn vs yang loyal menggunakan countplot Seaborn.',
        'Analisis pengaruh lama berlangganan (tenure) dan biaya bulanan (monthly charges) terhadap tingkat churn menggunakan boxplot.',
        'Bangun heatmap korelasi untuk seluruh fitur numerik.',
        'Tuliskan minimal 3 rekomendasi bisnis berdasarkan temuan visualmu.',
      ],
      expectedOutput:
        'Notebook komprehensif berisi grafik berkualitas publikasi, narasi interpretasi di bawah setiap grafik, dan ringkasan eksekutif bagi pemangku kepentingan bisnis.',
      hints: [
        'Gunakan hue="churn" pada sns.countplot atau sns.histplot untuk membandingkan kelompok secara langsung.',
        'Perhatikan jika ada korelasi multikolinearitas antar fitur independen.',
      ],
    },
    quiz: {
      question:
        'Jenis grafik visualisasi manakah yang paling ideal untuk melihat kekuatan dan arah hubungan korelasi linier antara dua variabel numerik kontinyu?',
      options: ['Bar Chart', 'Scatter Plot', 'Pie Chart', 'Box Plot'],
      correctAnswer: 1,
      explanation:
        'Scatter Plot (diagram pencar) memplot dua variabel numerik pada sumbu X dan Y, sehingga pola sebaran titik dengan jelas memperlihatkan korelasi positif, negatif, atau acak.',
    },
  },

  4: {
    id: 4,
    phaseId: 'ml',
    weekNumber: 4,
    phaseMeetingNumber: 1,
    title: 'Supervised Learning: Regresi & Prediksi Nilai Kontinu',
    subtitle:
      'Memahami alur Machine Learning, pembagian train-test, algoritma Regresi Linier, dan metrik evaluasi (MSE, R2).',
    duration: '150 Menit',
    level: 'Menengah',
    pdfResource: {
      title: 'Slide Pertemuan 4 - Linear Regression & Modeling.pdf',
      filename: 'BPROTIC_DS_Pertemuan_04_Regression.pdf',
      fileSize: '4.8 MB',
      downloadUrl: '/materials/pertemuan-4.pdf',
    },
    codeResource: {
      title: 'Starter Notebook: Salary & House Price Prediction Model',
      filename: 'pertemuan_04_regression_starter.ipynb',
      type: 'ipynb',
      url: 'https://colab.research.google.com/',
    },
    keyTopics: [
      'Konsep Machine Learning vs Pemrograman Tradisional',
      'Matriks Fitur (X) & Vektor Target (y)',
      'Train-Test Split (train_test_split)',
      'Algoritma Linear & Multiple Regression',
      'Feature Scaling: StandardScaler & MinMaxScaler',
      'Metrik Evaluasi: MAE, MSE, RMSE, R² Score',
    ],
    overview:
      'Selamat datang di Fase 2: Machine Learning! Di pertemuan ini, kamu beralih dari sekadar menganalisis data masa lalu menjadi memprediksi masa depan. Kita mempelajari paradigma Supervised Learning khusus untuk kasus Regresi (memprediksi angka kontinyu, seperti harga properti, estimasi gaji, atau proyeksi omzet). Kamu akan menggunakan Scikit-Learn untuk membagi data, melatih model, dan mengevaluasi keakurasian prediksinya.',
    sections: [
      {
        step: 1,
        title: 'Alur Kerja Machine Learning & Train-Test Split',
        description:
          'Aturan emas Machine Learning: jangan pernah menguji model pada data yang sudah pernah dilihatnya saat pelatihan. Data wajib dipecah menjadi data latih (Training Set 80%) dan data uji (Testing Set 20%).',
        keyPoints: [
          'Feature (X): variabel input/independen yang digunakan untuk memprediksi.',
          'Target (y): variabel luaran/dependen yang ingin diprediksi.',
          'train_test_split dari scikit-learn menjamin data diacak secara adil dengan random_state tetap.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'train_test_split.py',
          code: `import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split

# Dataset pengalaman kerja (tahun) vs gaji (juta rupiah)
data = {
    'pengalaman_tahun': [1.1, 1.3, 1.5, 2.0, 2.2, 2.9, 3.0, 3.2, 3.9, 4.0, 4.5, 5.1, 5.9, 6.0, 6.8],
    'gaji_juta': [39, 46, 37, 43, 39, 56, 60, 54, 63, 55, 61, 66, 81, 93, 91]
}

df = pd.DataFrame(data)

# Memisahkan Fitur (X dalam 2D) dan Target (y dalam 1D)
X = df[['pengalaman_tahun']]
y = df['gaji_juta']

# Split 80% train, 20% test
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

print("Jumlah data Latih (X_train):", len(X_train))
print("Jumlah data Uji (X_test):", len(X_test))`,
          output: `Jumlah data Latih (X_train): 12
Jumlah data Uji (X_test): 3`,
          explanation:
            'Data X_train dan y_train digunakan untuk proses .fit(), sedangkan X_test dan y_test digunakan untuk evaluasi obyektif tanpa kebocoran data (data leakage).',
        },
      },
      {
        step: 2,
        title: 'Melatih Model Linear Regression & Prediksi',
        description:
          'Linear Regression mencari garis lurus terbaik (best-fit line) dengan rumus: y = wX + b, di mana w adalah bobot kemiringan (slope/coefficient) dan b adalah intercept.',
        keyPoints: [
          'model.fit(X_train, y_train) melatih algoritma menemukan parameter optimal.',
          'model.predict(X_test) menghasilkan estimasi angka prediksi.',
          'model.coef_ dan model.intercept_ menunjukkan persamaan matematis model.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'linear_regression.py',
          code: `from sklearn.linear_model import LinearRegression

# Inisialisasi dan Training Model
regressor = LinearRegression()
regressor.fit(X_train, y_train)

# Persamaan Garis Linear
print("Koefisien Kemiringan (Slope w):", regressor.coef_[0])
print("Titik Potong (Intercept b):", regressor.intercept_)

# Melakukan Prediksi pada Data Uji
y_pred = regressor.predict(X_test)

# Komparasi Nilai Asli vs Hasil Prediksi
hasil = pd.DataFrame({'Nilai Asli': y_test, 'Prediksi Model': np.round(y_pred, 1)})
print("\\nHasil Uji Prediksi:\\n", hasil)`,
          output: `Koefisien Kemiringan (Slope w): 9.38
Titik Potong (Intercept b): 26.54

Hasil Uji Prediksi:
     Nilai Asli  Prediksi Model
9           55            64.1
11          66            74.4
0           39            36.9`,
          explanation:
            'Setiap kenaikan 1 tahun pengalaman kerja, model memperkirakan kenaikan gaji rata-rata sebesar 9.38 juta rupiah.',
        },
      },
      {
        step: 3,
        title: 'Evaluasi Metrik Regresi (MAE, RMSE, R² Score)',
        description:
          'Seberapa bagus model kita? Kita menghitung selisih error antara y_asli dengan y_prediksi menggunakan metrik ilmiah.',
        keyPoints: [
          'MAE (Mean Absolute Error): rata-rata selisih absolut error.',
          'RMSE (Root Mean Squared Error): akar rata-rata kuadrat error (sangat sensitif terhadap error besar).',
          'R² Score (R-squared): mengukur persentase variasi target yang berhasil dijelaskan fitur (0 - 100%).',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'evaluation_metrics.py',
          code: `from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

mae = mean_absolute_error(y_test, y_pred)
mse = mean_squared_error(y_test, y_pred)
rmse = np.sqrt(mse)
r2 = r2_score(y_test, y_pred)

print(f"Mean Absolute Error (MAE) : Rp {mae:.2f} Juta")
print(f"Root Mean Squared Error   : Rp {rmse:.2f} Juta")
print(f"R-squared Score (R²)      : {r2:.4f} ({r2*100:.2f}%)")`,
          output: `Mean Absolute Error (MAE) : Rp 6.53 Juta
Root Mean Squared Error   : Rp 6.84 Juta
R-squared Score (R²)      : 0.7245 (72.45%)`,
          explanation:
            'Nilai R² sebesar 72.45% menandakan bahwa variabel tahun pengalaman mampu menjelaskan 72.45% variasi besaran gaji pada data uji.',
        },
      },
    ],
    caseStudy: {
      title: 'Studi Kasus 4: Estimasi Harga Rumah Properti Menggunakan Multiple Regression',
      description:
        'Kembangkan model Multiple Linear Regression untuk memprediksi harga sewa/beli properti perumahan berdasarkan beberapa fitur sekaligus: Luas Tanah (m²), Jumlah Kamar Tidur, Jarak ke Pusat Kota (km), dan Usia Bangunan (tahun).',
      instructions: [
        'Lakukan eksplorasi data dan cek korelasi fitur independen terhadap harga properti.',
        'Terapkan Feature Scaling (StandardScaler) pada fitur numerik.',
        'Bagi data menjadi 80% train dan 20% test.',
        'Latih model Linear Regression dan evaluasi nilai R² Score serta RMSE.',
        'Lakukan uji coba prediksi harga rumah baru dengan spesifikasi: Luas 120m², 3 Kamar, Jarak 5km, Usia 2 tahun.',
      ],
      expectedOutput:
        'Notebook terstruktur dengan pipeline Scikit-Learn, perbandingan performa sebelum dan sesudah scaling, serta simulasi fungsi predict_harga_rumah(input).',
      hints: [
        'Gunakan StandardScaler dari sklearn.preprocessing.',
        'Perhatikan agar scaler di-fit HANYA pada X_train, kemudian transform pada X_test.',
      ],
    },
    quiz: {
      question:
        'Metrik evaluasi regresi manakah yang mengukur persentase proporsi varians variabel dependen yang berhasil dijelaskan oleh model?',
      options: ['Mean Squared Error (MSE)', 'R² Score (Koefisien Determinasi)', 'Confusion Matrix', 'Recall'],
      correctAnswer: 1,
      explanation:
        'R² Score (Coefficient of Determination) bernilai 0 hingga 1 (atau persentase 0%-100%), yang mengukur seberapa baik variasi data target mampu dijelaskan oleh variabel fitur input.',
    },
  },

  5: {
    id: 5,
    phaseId: 'ml',
    weekNumber: 5,
    phaseMeetingNumber: 2,
    title: 'Supervised Learning: Klasifikasi & Evaluasi Model',
    subtitle:
      'Klasifikasi kategori dengan Logistic Regression, Decision Tree, Random Forest, dan analisis Confusion Matrix.',
    duration: '150 Menit',
    level: 'Menengah',
    pdfResource: {
      title: 'Slide Pertemuan 5 - Machine Learning Classification.pdf',
      filename: 'BPROTIC_DS_Pertemuan_05_Classification.pdf',
      fileSize: '5.5 MB',
      downloadUrl: '/materials/pertemuan-5.pdf',
    },
    codeResource: {
      title: 'Starter Notebook: Credit Risk & Fraud Detection Classification',
      filename: 'pertemuan_05_classification_starter.ipynb',
      type: 'ipynb',
      url: 'https://colab.research.google.com/',
    },
    keyTopics: [
      'Problem Klasifikasi Biner vs Multi-Class',
      'Logistic Regression & Fungsi Sigmoid',
      'Decision Tree Classifier & Gini Impurity',
      'Ensemble Learning: Random Forest Classifier',
      'Confusion Matrix (TP, TN, FP, FN)',
      'Accuracy vs Precision vs Recall vs F1-Score',
    ],
    overview:
      'Jika regresi memprediksi angka, maka klasifikasi memprediksi kategori atau label: apakah email ini Spam atau Bukan? Apakah transaksi ini Fraud atau Asli? Apakah pasien ini Positif atau Negatif? Di pertemuan ini, kamu akan menguasai algoritma klasifikasi populer dan memahami mengapa akurasi tinggi bisa menyesatkan pada data yang tidak seimbang (imbalanced data).',
    sections: [
      {
        step: 1,
        title: 'Logistic Regression & Decision Tree',
        description:
          'Logistic Regression memetakan output kontinu ke dalam probabilitas rentang 0 sampai 1 menggunakan kurva Sigmoid. Decision Tree membuat keputusan seperti diagram alur logika bercabang berdasarkan kondisi fitur.',
        keyPoints: [
          'Logistic Regression cocok untuk masalah baseline yang dapat dipisahkan secara linier.',
          'Decision Tree mudah diinterpretasikan oleh manusia tetapi rentan overfitting jika pohon terlalu dalam.',
          'Parameter max_depth pada Decision Tree digunakan untuk mencegah overfitting.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'classification_models.py',
          code: `from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier

# Membuat dataset sintetis klasifikasi (1000 data, 4 fitur)
X, y = make_classification(n_samples=1000, n_features=4, n_classes=2, random_state=42)

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Model 1: Logistic Regression
clf_lr = LogisticRegression()
clf_lr.fit(X_train, y_train)

# Model 2: Decision Tree
clf_dt = DecisionTreeClassifier(max_depth=4, random_state=42)
clf_dt.fit(X_train, y_train)

print("Akurasi Latih Logistic Regression:", clf_lr.score(X_train, y_train))
print("Akurasi Latih Decision Tree      :", clf_dt.score(X_train, y_train))`,
          output: `Akurasi Latih Logistic Regression: 0.8875
Akurasi Latih Decision Tree      : 0.9150`,
          explanation:
            'Kedua model berhasil dilatih dengan akurasi di atas 88% pada data training.',
        },
      },
      {
        step: 2,
        title: 'Ensemble Learning: Random Forest Classifier',
        description:
          'Random Forest menggabungkan ratusan pohon keputusan (Decision Trees) dengan teknik bagging (Bootstrap Aggregating). Hasil prediksi akhir ditentukan melalui mekanisme voting mayoritas, menghasilkan model yang jauh lebih stabil dan tahan terhadap noise.',
        keyPoints: [
          'Random Forest adalah algoritma ensemble berkinerja tinggi yang menjadi standar industri.',
          'n_estimators menentukan jumlah pohon dalam hutan buatan.',
          'Feature Importance dari Random Forest dapat mengukur fitur mana yang paling berpengaruh.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'random_forest.py',
          code: `from sklearn.ensemble import RandomForestClassifier

# Inisialisasi Random Forest dengan 100 decision trees
rf = RandomForestClassifier(n_estimators=100, max_depth=5, random_state=42)
rf.fit(X_train, y_train)

# Prediksi data uji
y_pred_rf = rf.predict(X_test)
print("Akurasi Uji Random Forest:", rf.score(X_test, y_test))

# Melihat tingkat kepentingan fitur (Feature Importance)
for idx, val in enumerate(rf.feature_importances_):
    print(f"Fitur #{idx}: {val:.4f} ({val*100:.1f}%)")`,
          output: `Akurasi Uji Random Forest: 0.905
Fitur #0: 0.0412 (4.1%)
Fitur #1: 0.4820 (48.2%)
Fitur #2: 0.4315 (43.2%)
Fitur #3: 0.0453 (4.5%)`,
          explanation:
            'Fitur #1 dan #2 menyumbang lebih dari 91% bobot keputusan dalam klasifikasi.',
        },
      },
      {
        step: 3,
        title: 'Confusion Matrix, Precision, Recall & F1-Score',
        description:
          'Pada kasus nyata seperti deteksi penyakit langka atau fraud kredit, 99% data bernilai normal. Jika model memprediksi semua normal, akurasi tetap 99% padahal model gagal mendeteksi penipuan! Inilah alasan kita wajib memakai Precision, Recall, dan F1-Score.',
        keyPoints: [
          'True Positive (TP) & True Negative (TN): prediksi benar.',
          'False Positive (FP - Tipe 1): vonis positif padahal aslinya negatif (Alarm palsu).',
          'False Negative (FN - Tipe 2): vonis negatif padahal aslinya positif (Bahaya fatal).',
          'Precision: dari seluruh yang divonis positif, berapa persen yang benar-benar positif?',
          'Recall: dari seluruh penderita positif asli, berapa persen yang berhasil ditemukan?',
          'F1-Score: harmonic mean antara Precision dan Recall.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'classification_report.py',
          code: `from sklearn.metrics import confusion_matrix, classification_report
import seaborn as sns
import matplotlib.pyplot as plt

# Confusion Matrix
cm = confusion_matrix(y_test, y_pred_rf)
print("--- Confusion Matrix ---")
print(cm)

print("\\n--- Classification Report Lengkap ---")
print(classification_report(y_test, y_pred_rf, target_names=['Kelas 0 (Negatif)', 'Kelas 1 (Positif)']))`,
          output: `--- Confusion Matrix ---
[[92 11]
 [ 8 89]]

--- Classification Report Lengkap ---
                   precision    recall  f1-score   support

Kelas 0 (Negatif)       0.92      0.89      0.91       103
Kelas 1 (Positif)       0.89      0.92      0.90        97

         accuracy                           0.91       200
        macro avg       0.90      0.91      0.90       200
     weighted avg       0.91      0.91      0.91       200`,
          explanation:
            'Model mendeteksi 89 kasus positif dengan tepat (TP), dan hanya luput 8 kasus (FN), menghasilkan nilai F1-Score seimbang 0.90.',
        },
      },
    ],
    caseStudy: {
      title: 'Studi Kasus 5: Sistem Skoring Kredit: Klasifikasi Risiko Nasabah Gagal Bayar',
      description:
        'Bank rekanan BPROTIC ingin mengotomatiskan persetujuan pinjaman kredit. Bangun model klasifikasi untuk memprediksi apakah seorang pemohon pinjaman berisiko gagal bayar (Default = 1) atau aman (Default = 0).',
      instructions: [
        'Eksplorasi dataset kredit: cek distribusi kelas target (apakah terjadi imbalanced data?).',
        'Lakukan data preprocessing dan scaling.',
        'Latih 3 model pembanding: Logistic Regression, Decision Tree, dan Random Forest.',
        'Visualisasikan Confusion Matrix untuk ketiga model menggunakan seaborn heatmap berdampingan.',
        'Bandingkan nilai Recall untuk kelas berisiko (kelas 1). Mengapa pada kasus perbankan nilai Recall seringkali lebih diprioritaskan daripada Precision?',
        'Simpan model Random Forest terbaik ke dalam format file .pkl menggunakan pickle / joblib.',
      ],
      expectedOutput:
        'Notebook komparasi 3 model dengan tabel rangkuman metrik, analisis trade-off precision-recall, dan file model siap deploy.',
      hints: [
        'Ingat: Bank lebih rugi kehilangan uang miliaran karena meloloskan peminjam macet (False Negative) daripada menolak orang yang sebenarnya mampu bayar (False Positive).',
      ],
    },
    quiz: {
      question:
        'Dalam kasus deteksi penipuan transaksi keuangan (Fraud Detection), metrik evaluasi manakah yang paling krusial dimaksimalkan agar tidak ada penipuan yang lolos tanpa terdeteksi?',
      options: ['Akurasi (Accuracy)', 'Recall (Sensitivitas)', 'Kecepatan Pelatihan', 'Mean Squared Error'],
      correctAnswer: 1,
      explanation:
        'Recall mengukur persentase kasus fraud asli yang berhasil ditangkap oleh sistem. Memaksimalkan Recall meminimalkan False Negative (kejadian fraud yang luput dari deteksi).',
    },
  },

  6: {
    id: 6,
    phaseId: 'ml',
    weekNumber: 6,
    phaseMeetingNumber: 3,
    title: 'Unsupervised Learning: Clustering & Pattern Discovery',
    subtitle:
      'Menemukan pola tersembunyi tanpa label dengan K-Means Clustering, Elbow Method, dan Silhouette Score.',
    duration: '150 Menit',
    level: 'Lanjutan',
    pdfResource: {
      title: 'Slide Pertemuan 6 - Clustering & Unsupervised Learning.pdf',
      filename: 'BPROTIC_DS_Pertemuan_06_Clustering.pdf',
      fileSize: '4.9 MB',
      downloadUrl: '/materials/pertemuan-6.pdf',
    },
    codeResource: {
      title: 'Starter Notebook: Customer Segmentation with K-Means & PCA',
      filename: 'pertemuan_06_clustering_starter.ipynb',
      type: 'ipynb',
      url: 'https://colab.research.google.com/',
    },
    keyTopics: [
      'Perbedaan Mendasar Supervised vs Unsupervised Learning',
      'Algoritma K-Means Clustering & Centroid',
      'Menentukan K Optimal: Inersia & Elbow Method',
      'Validasi Klaster dengan Silhouette Score',
      'Reduksi Dimensi: Pengenalan PCA (Principal Component Analysis)',
      'Profiling Karakteristik Segmen Konsumen untuk Bisnis',
    ],
    overview:
      'Pada pertemuan penutup Fase Machine Learning, kita mempelajari Unsupervised Learning. Berbeda dengan regresi dan klasifikasi, di sini data tidak memiliki label atau target kebenaran (no ground truth). Algoritma harus mandiri menemukan struktur alami, kelompok (clustering), dan anomali data. Kamu akan belajar mengelompokkan ribuan pelanggan menjadi klaster strategi bisnis yang konkret.',
    sections: [
      {
        step: 1,
        title: 'Konsep K-Means & Penentuan Jumlah Klaster (Elbow Method)',
        description:
          'K-Means bekerja dengan menempatkan K titik pusat (centroid) secara acak, menetapkan data ke centroid terdekat berdasarkan jarak Euclidean, lalu memperbarui posisi centroid hingga konvergen.',
        keyPoints: [
          'K adalah parameter jumlah kelompok yang ditentukan oleh analis.',
          'Inersia (WCSS - Within-Cluster Sum of Squares) mengukur kekompakan jarak data ke centroid klaster.',
          'Elbow Method mencari titik "siku" pada grafik inersia di mana penurunan inersia mulai melambat.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'kmeans_elbow.py',
          code: `import numpy as np
import matplotlib.pyplot as plt
from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs

# Membuat dataset sebaran pelanggan buatan (300 data, 4 kelompok alami)
X, _ = make_blobs(n_samples=300, centers=4, cluster_std=0.8, random_state=42)

# Mencari nilai K optimal dengan Elbow Method (K = 1 sampai 10)
wcss = []
for k in range(1, 11):
    kmeans = KMeans(n_clusters=k, init='k-means++', n_init=10, random_state=42)
    kmeans.fit(X)
    wcss.append(kmeans.inertia_)

print("Nilai WCSS untuk K=2 hingga 5:", [round(val, 1) for val in wcss[1:5]])
# Nilai siku akan tampak jelas pada K=4`,
          output: `Nilai WCSS untuk K=2 hingga 5: [1482.4, 788.1, 382.5, 320.1]`,
          explanation:
            'Perhatikan penurunan drastis WCSS dari K=3 ke K=4 (penurunan ~400), sedangkan dari K=4 ke K=5 penurunannya melandai (hanya ~62). Maka K=4 adalah jumlah klaster paling optimal.',
        },
      },
      {
        step: 2,
        title: 'Evaluasi Klaster dengan Silhouette Score',
        description:
          'Silhouette Score mengukur seberapa mirip suatu data dengan klasternya sendiri dibandingkan dengan klaster tetangga. Nilainya berkisar antara -1 hingga +1 (semakin mendekati +1, pemisahan klaster semakin sempurna).',
        keyPoints: [
          'Silhouette Score > 0.5 menunjukkan struktur klaster kuat dan terpisah baik.',
          'Silhouette Score di sekitar 0 menandakan klaster saling tumpang tindih (overlapping).',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'silhouette_score.py',
          code: `from sklearn.metrics import silhouette_score

# Melatih K-Means dengan K optimal = 4
kmeans_final = KMeans(n_clusters=4, init='k-means++', n_init=10, random_state=42)
labels = kmeans_final.fit_predict(X)

# Menghitung Silhouette Score
score = silhouette_score(X, labels)
print(f"Silhouette Score untuk K=4: {score:.4f}")

# Koordinat Titik Pusat (Centroid) Klaster
print("\\nTitik Pusat Centroid (4 Klaster):\\n", kmeans_final.cluster_centers_)`,
          output: `Silhouette Score untuk K=4: 0.7916

Titik Pusat Centroid (4 Klaster):
 [[-6.08459039 -3.17305983]
 [-1.37324398  7.75368871]
 [ 4.64498945  1.95299443]
 [-9.22956548  7.83405786]]`,
          explanation:
            'Nilai Silhouette Score 0.79 membuktikan bahwa data terkelompok dengan sangat tegas tanpa ambiguitas.',
        },
      },
      {
        step: 3,
        title: 'Visualisasi 2D dengan Reduksi Dimensi PCA & Profiling Bisnis',
        description:
          'Jika kita memiliki 10 fitur pelanggan (usia, saldo, frekuensi transaksi, dsb.), manusia tidak bisa melihat grafik 10 dimensi. PCA (Principal Component Analysis) mereduksi banyak fitur menjadi 2 komponen utama (PC1 & PC2) agar bisa di-plot.',
        keyPoints: [
          'PCA mempertahankan varians data maksimal sembari menurunkan jumlah dimensi.',
          'Setiap klaster yang terbentuk harus diterjemahkan menjadi profil persona bisnis (misal: "Sultan Hemat", "Remaja Impulsif").',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'pca_clustering_viz.py',
          code: `from sklearn.decomposition import PCA
import pandas as pd

# Mereduksi data X menjadi 2 Komponen Utama (PC1 dan PC2)
pca = PCA(n_components=2)
X_pca = pca.fit_transform(X)

df_clusters = pd.DataFrame(X_pca, columns=['PC1', 'PC2'])
df_clusters['Klaster'] = labels

# Profiling jumlah anggota tiap klaster
print(df_clusters['Klaster'].value_counts().sort_index())`,
          output: `Klaster
0    75
1    75
2    75
3    75
Name: count, dtype: int64`,
          explanation:
            'Data terdistribusi seimbang ke 4 klaster siap divisualisasikan dalam scatter plot 2D interaktif.',
        },
      },
    ],
    caseStudy: {
      title: 'Studi Kasus 6: Segmentasi Pelanggan Mall untuk Personalisasi Promo',
      description:
        'Divisi CRM BPROTIC ingin merancang promo terarah. Kamu diberikan dataset pelanggan berisi: Usia, Pendapatan Tahunan (dalam ribuan dollar), dan Skor Pengeluaran (1-100). Bentuklah kelompok pelanggan dan beri nama persona bisnis.',
      instructions: [
        'Lakukan standardisasi data menggunakan StandardScaler.',
        'Gunakan Elbow Method dan Silhouette Score untuk menemukan jumlah klaster K paling ideal.',
        'Latih model K-Means dan tetapkan label segmen ke setiap baris data pelanggan.',
        'Visualisasikan sebaran segmen dengan scatter plot warna-warni berserta titik centroid.',
        'Berikan nama persona bisnis untuk setiap klaster (Contoh: "Klaster A = Pendapatan Tinggi tapi Belanja Rendah -> Target Promo Diskon Investasi").',
      ],
      expectedOutput:
        'Laporan analisis segmentasi pelanggan lengkap dengan rekomendasi strategi marketing yang berbeda untuk tiap kelompok.',
      hints: [
        'Visualisasikan sumbu X sebagai Pendapatan Tahunan dan sumbu Y sebagai Skor Pengeluaran.',
      ],
    },
    quiz: {
      question:
        'Apakah peran utama dari metode "Elbow Method" dalam algoritma K-Means Clustering?',
      options: [
        'Menghitung akurasi prediksi model klasifikasi',
        'Menentukan jumlah klaster K paling optimal secara visual berdasarkan penurunan inersia WCSS',
        'Menghapus outlier pada dataset secara otomatis',
        'Mengonversi data teks menjadi angka vektor',
      ],
      correctAnswer: 1,
      explanation:
        'Elbow Method memplot nilai inersia (jarak kuadrat intra-klaster) terhadap variasi nilai K untuk mencari titik siku di mana penambahan klaster baru tidak lagi memberikan penurunan error yang signifikan.',
    },
  },

  7: {
    id: 7,
    phaseId: 'ai',
    weekNumber: 7,
    phaseMeetingNumber: 1,
    title: 'Artificial Intelligence: Neural Networks & Deep Learning',
    subtitle:
      'Fondasi Deep Learning, cara kerja neuron buatan, activation functions, backpropagation, dan Multi-Layer Perceptron (MLP).',
    duration: '150 Menit',
    level: 'Lanjutan',
    pdfResource: {
      title: 'Slide Pertemuan 7 - Deep Learning & Neural Networks.pdf',
      filename: 'BPROTIC_DS_Pertemuan_07_Neural_Networks.pdf',
      fileSize: '6.2 MB',
      downloadUrl: '/materials/pertemuan-7.pdf',
    },
    codeResource: {
      title: 'Starter Notebook: Building Neural Networks with PyTorch / TensorFlow',
      filename: 'pertemuan_07_neural_network_starter.ipynb',
      type: 'ipynb',
      url: 'https://colab.research.google.com/',
    },
    keyTopics: [
      'Biologis vs Artificial Neural Network (ANN)',
      'Arsitektur Multi-Layer Perceptron (Input, Hidden, Output Layer)',
      'Fungsi Aktivasi Non-Linier (ReLU, Sigmoid, Softmax)',
      'Mekanisme Forward Propagation & Loss Calculation',
      'Optimasi Gradient Descent & Backpropagation (Adam Optimizer)',
      'Implementasi Jaringan Saraf Tiruan untuk Pengenalan Pola Gambar',
    ],
    overview:
      'Selamat datang di Fase 3: Artificial Intelligence! Deep Learning telah merevolusi dunia teknologi, mulai dari sistem rekomendasi, mobil otonom, hingga ChatGPT. Di pertemuan ini, kita membongkar "kotak hitam" Jaringan Saraf Tiruan (Neural Network). Kamu akan memahami bagaimana neuron buatan menerima input berbobot (weights), menjumlahkannya dengan bias, melewatkannya ke fungsi aktivasi non-linier, dan belajar dari kesalahan melalui algoritma Backpropagation.',
    sections: [
      {
        step: 1,
        title: 'Anatomi Neuron Buatan & Fungsi Aktivasi',
        description:
          'Satu neuron buatan menghitung kombinasi linier z = w1*x1 + w2*x2 + ... + b, lalu melewatkannya ke fungsi aktivasi f(z) untuk memperkenalkan non-linearitas sehingga jaringan dapat mempelajari pola rumit.',
        keyPoints: [
          'ReLU (Rectified Linear Unit): f(x) = max(0, x), fungsi aktivasi paling populer untuk hidden layer karena cepat dan mencegah vanishing gradient.',
          'Sigmoid: memetakan output ke rentang 0-1, digunakan pada output layer klasifikasi biner.',
          'Softmax: memetakan output multi-kelas menjadi distribusi probabilitas dengan total 1.0 (100%).',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'activation_functions.py',
          code: `import numpy as np

def relu(x):
    return np.maximum(0, x)

def sigmoid(x):
    return 1 / (1 + np.exp(-x))

def softmax(x):
    exp_x = np.exp(x - np.max(x)) # Stabilisasi numerik
    return exp_x / exp_x.sum(axis=0)

# Uji coba nilai
nilai_uji = np.array([-3.5, 0.0, 2.5, 5.0])
print("Nilai Input :", nilai_uji)
print("Hasil ReLU  :", relu(nilai_uji))
print("Hasil Sigmoid:", np.round(sigmoid(nilai_uji), 3))
print("Hasil Softmax:", np.round(softmax(nilai_uji), 3))`,
          output: `Nilai Input : [-3.5  0.   2.5  5. ]
Hasil ReLU  : [0.  0.  2.5 5. ]
Hasil Sigmoid: [0.029 0.5   0.924 0.993]
Hasil Softmax: [0.000 0.006 0.076 0.917]`,
          explanation:
            'Perhatikan Softmax yang mengonversi vektor angka menjadi probabilitas dengan total penjumlahan tepat 1.0.',
        },
      },
      {
        step: 2,
        title: 'Membangun Model Multi-Layer Perceptron (MLP)',
        description:
          'Menggunakan library Scikit-Learn (MLPClassifier) atau TensorFlow/Keras untuk menyusun lapisan-lapisan neuron secara sekuensial.',
        keyPoints: [
          'Hidden Layers: lapisan tersembunyi yang bertindak mengekstraksi representasi fitur hierarkis.',
          'Epochs: berapa kali seluruh dataset dilewatkan bolak-balik ke dalam model selama proses belajar.',
          'Batch Size: jumlah sampel data yang diproses sebelum bobot diperbarui.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'mlp_classifier.py',
          code: `from sklearn.neural_network import MLPClassifier
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split

# Memuat dataset gambar digit angka 8x8 piksel (0 - 9)
digits = load_digits()
X, y = digits.data, digits.target

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Membangun Neural Network dengan 2 hidden layers: Layer 1 (64 neuron), Layer 2 (32 neuron)
mlp = MLPClassifier(
    hidden_layer_sizes=(64, 32),
    activation='relu',
    solver='adam',
    max_iter=300,
    random_state=42
)

# Training model
mlp.fit(X_train, y_train)

print("Akurasi Pengenalan Gambar Digit:", mlp.score(X_test, y_test))`,
          output: `Akurasi Pengenalan Gambar Digit: 0.975`,
          explanation:
            'Jaringan saraf tiruan MLP berhasil mencapai akurasi impresif 97.5% dalam mengenali tulisan tangan angka 0 sampai 9.',
        },
      },
      {
        step: 3,
        title: 'Mekanisme Backpropagation & Loss Function',
        description:
          'Bagaimana AI memperbaiki diri? Melalui kalkulus turunan rantai (Chain Rule), model menghitung gradien kesalahan terhadap setiap bobot w, lalu menggeser bobot ke arah yang meminimalkan Loss Function menggunakan Adam Optimizer.',
        keyPoints: [
          'Loss Function mengukur seberapa buruk tebakan model dibandingkan label kebenaran (misal: Cross-Entropy Loss).',
          'Learning Rate (alpha): langkah besaran pergeseran bobot. Jika terlalu besar model tidak stabil, jika terlalu kecil proses lambat.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'loss_curve.py',
          code: `# Menampilkan riwayat penurunan error (Loss) selama training
print(f"Loss Awal (Epoch 1)    : {mlp.loss_curve_[0]:.4f}")
print(f"Loss Akhir (Epoch {len(mlp.loss_curve_)}) : {mlp.loss_curve_[-1]:.4f}")
print("Total iterasi konvergensi:", mlp.n_iter_)`,
          output: `Loss Awal (Epoch 1)    : 4.8920
Loss Akhir (Epoch 88)  : 0.0094
Total iterasi konvergensi: 88`,
          explanation:
            'Grafik Loss turun secara drastis dari 4.89 menjadi 0.009, membuktikan proses pembelajaran berlangsung sehat dan optimal.',
        },
      },
    ],
    caseStudy: {
      title: 'Studi Kasus 7: Klasifikasi Citra Digit Tulis Tangan dengan Deep Neural Network',
      description:
        'Kembangkan model Deep Learning lengkap untuk mendeteksi digit angka dari sensor gambar (dataset MNIST). Lakukan eksperimen arsitektur lapisan neuron untuk mendapatkan akurasi optimal tanpa overfitting.',
      instructions: [
        'Normalisasi nilai intensitas piksel gambar dari rentang 0-255 menjadi 0-1.',
        'Bagi dataset menjadi data latih dan data validasi.',
        'Rancang arsitektur MLP dengan variasi jumlah neuron (misal: [128, 64] vs [64, 32]).',
        'Plot kurva penurunan fungsi kerugian (Loss Curve) terhadap jumlah epoch.',
        'Uji coba prediksi pada 5 sampel gambar uji acak dan tampilkan visualisasi matriks pikselnya beserta label tebakan AI.',
      ],
      expectedOutput:
        'Notebook Deep Learning dengan visualisasi kurva loss, analisis pengaruh learning rate, dan galeri prediksi visual digit.',
      hints: [
        'Ingat membagi data dengan 255.0 untuk normalisasi piksel gambar.',
        'Gunakan plt.imshow(image, cmap="gray") untuk menampilkan gambar piksel.',
      ],
    },
    quiz: {
      question:
        'Fungsi aktivasi manakah yang paling umum digunakan pada Hidden Layer arsitektur Jaringan Saraf Tiruan modern karena efisien dan mengatasi masalah vanishing gradient?',
      options: ['Linear Identity', 'ReLU (Rectified Linear Unit)', 'Step Function', 'Softmax'],
      correctAnswer: 1,
      explanation:
        'ReLU (Rectified Linear Unit) adalah standar industri untuk hidden layer karena komputasinya sangat cepat (hanya operasi max(0, x)) dan gradiennya tidak mudah lenyap pada nilai positif.',
    },
  },

  8: {
    id: 8,
    phaseId: 'ai',
    weekNumber: 8,
    phaseMeetingNumber: 2,
    title: 'Natural Language Processing (NLP) & Text Mining',
    subtitle:
      'Pemrosesan bahasa alami, tokenisasi, ekstraksi fitur teks dengan TF-IDF, dan analisis sentimen otomatis.',
    duration: '150 Menit',
    level: 'Lanjutan',
    pdfResource: {
      title: 'Slide Pertemuan 8 - Natural Language Processing.pdf',
      filename: 'BPROTIC_DS_Pertemuan_08_NLP_Text.pdf',
      fileSize: '5.8 MB',
      downloadUrl: '/materials/pertemuan-8.pdf',
    },
    codeResource: {
      title: 'Starter Notebook: Twitter & Product Review Sentiment Analysis',
      filename: 'pertemuan_08_nlp_sentiment_starter.ipynb',
      type: 'ipynb',
      url: 'https://colab.research.google.com/',
    },
    keyTopics: [
      'Konsep Dasar NLP & Karakteristik Data Teks Bahasa Manusia',
      'Text Preprocessing: Case Folding, Cleansing Regex, Stopwords, Stemming',
      'Tokenisasi & N-Gram',
      'Vektorisasi Teks: Bag of Words (CountVectorizer) vs TF-IDF Vectorizer',
      'Model Klasifikasi Sentimen Teks (Positif vs Negatif)',
      'Visualisasi Kata Kunci Terpopuler dengan WordCloud',
    ],
    overview:
      'Komputer pada dasarnya hanya mengerti angka, bukan kata-kata bahasa manusia yang sarat konteks, slang, dan ambiguitas. NLP (Natural Language Processing) adalah cabang AI yang menjembatani teks manusia menjadi representasi matematis vektor angka. Di pertemuan ini, kamu akan membangun pipeline analisis sentimen otomatis untuk mengklasifikasikan ribuan ulasan ulasan aplikasi menjadi Positif atau Negatif.',
    sections: [
      {
        step: 1,
        title: 'Pipeline Text Preprocessing (Pembersihan Teks)',
        description:
          'Teks mentah di media sosial penuh dengan typo, URL link, hashtag, tanda baca, huruf besar-kecil acak, dan kata sambung yang tidak memiliki bobot makna.',
        keyPoints: [
          'Case Folding: mengubah seluruh huruf menjadi huruf kecil (lowercase).',
          'Regex Cleansing: membuang karakter non-alfabet, link http, angka, dan emoji.',
          'Stopwords Removal: membuang kata umum (seperti "dan", "yang", "di", "ke").',
          'Stemming/Lemmatization: mengembalikan kata berimbuhan ke bentuk kata dasar (misal: "membelinya" -> "beli").',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'text_preprocessing.py',
          code: `import re

def bersihkan_teks(teks):
    # 1. Lowercase
    teks = teks.lower()
    # 2. Hapus URL / Link
    teks = re.sub(r'https?://\\S+|www\\.\\S+', '', teks)
    # 3. Hapus tanda baca dan angka (sisakan hanya alfabet a-z dan spasi)
    teks = re.sub(r'[^a-z\\s]', '', teks)
    # 4. Hapus spasi berlebih
    teks = re.sub(r'\\s+', ' ', teks).strip()
    return teks

kalimat_kotor = "Wah gila sih, aplikasinya KEREN BGT! 5 Bintang! Cek webnya di https://bprotic.org #bprotic2026 :))"
hasil_bersih = bersihkan_teks(kalimat_kotor)
print("Sebelum :", kalimat_kotor)
print("Sesudah :", hasil_bersih)`,
          output: `Sebelum : Wah gila sih, aplikasinya KEREN BGT! 5 Bintang! Cek webnya di https://bprotic.org #bprotic2026 :))
Sesudah : wah gila sih aplikasinya keren bgt bintang cek webnya di`,
          explanation:
            'Teks menjadi bersih dari noise dan siap masuk ke tahap vektorisasi matematis.',
        },
      },
      {
        step: 2,
        title: 'Ekstraksi Fitur Teks dengan TF-IDF Vectorizer',
        description:
          'TF-IDF (Term Frequency - Inverse Document Frequency) memberikan bobot tinggi pada kata-kata unik yang menjadi ciri khas suatu dokumen, sekaligus menurunkan bobot kata yang terlalu sering muncul di semua dokumen.',
        keyPoints: [
          'TF: seberapa sering kata muncul dalam satu dokumen tertentu.',
          'IDF: seberapa langka atau penting kata tersebut di seluruh korpus dokumen.',
          'TfidfVectorizer mengubah kumpulan string menjadi matriks angka sparse berdimensi tinggi.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'tfidf_vectorizer.py',
          code: `from sklearn.feature_extraction.text import TfidfVectorizer
import pandas as pd

ulasan = [
    "aplikasi sangat bagus cepat dan responsif",
    "layanan buruk sekali sering error dan crash",
    "sangat puas dengan fitur baru yang cepat",
    "aplikasi jelek mengecewakan tidak bisa login"
]

# Ekstraksi TF-IDF
vectorizer = TfidfVectorizer()
tfidf_matrix = vectorizer.fit_transform(ulasan)

# Konversi ke DataFrame untuk melihat bobot kata
df_tfidf = pd.DataFrame(tfidf_matrix.toarray(), columns=vectorizer.get_feature_names_out())
print("Dimensi Matriks Vektor Teks:", df_tfidf.shape)
print("Sampel Fitur TF-IDF (3 Kata Pertama):\\n", df_tfidf[['aplikasi', 'bagus', 'buruk']])`,
          output: `Dimensi Matriks Vektor Teks: (4, 15)
Sampel Fitur TF-IDF (3 Kata Pertama):
    aplikasi     bagus     buruk
0  0.370425  0.470008  0.000000
1  0.000000  0.000000  0.447214
2  0.000000  0.000000  0.000000
3  0.370425  0.000000  0.000000`,
          explanation:
            'Kata "bagus" memiliki bobot 0.47 pada ulasan pertama, dan bernilai 0 pada ulasan lainnya. Komputer sekarang dapat membedakan sentimen berdasarkan matriks ini.',
        },
      },
      {
        step: 3,
        title: 'Model Klasifikasi Sentimen Teks (Naïve Bayes / SGD)',
        description:
          'Multinomial Naïve Bayes adalah algoritma probabilistik yang sangat cepat dan terbukti tangguh untuk klasifikasi teks berskala besar.',
        keyPoints: [
          'Pipeline Scikit-Learn menyatukan TfidfVectorizer dan Model Classifier ke dalam satu kesatuan objek elegan.',
          'Model yang sudah dilatih dapat langsung memprediksi kalimat baru dari input form.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'sentiment_pipeline.py',
          code: `from sklearn.pipeline import make_pipeline
from sklearn.naive_bayes import MultinomialNB

# Dataset ulasan dan label (1 = Positif, 0 = Negatif)
korpus_teks = [
    "fitur aplikasi ini sangat membantu pekerjaan saya",
    "pelayanan cepat dan cs sangat ramah",
    "desain antarmuka modern dan mudah dipahami",
    "sering gagal transfer dan sistem lemot parah",
    "kecewa sekali uang terpotong tapi transaksi gagal",
    "aplikasi sampah jangan di download"
]
labels = [1, 1, 1, 0, 0, 0]

# Membangun Pipeline terpadu
model_sentimen = make_pipeline(TfidfVectorizer(), MultinomialNB())
model_sentimen.fit(korpus_teks, labels)

# Menguji kalimat baru yang belum pernah dilihat model
kalimat_baru = [
    "mantap banget aplikasinya sangat ramah dan cepat",
    "parah banget sistemnya lemot bikin emosi"
]

prediksi = model_sentimen.predict(kalimat_baru)
for teks, pred in zip(kalimat_baru, prediksi):
    status = "POSITIF" if pred == 1 else "NEGATIF"
    print(f"Teks: '{teks}' -> Sentimen: {status}")`,
          output: `Teks: 'mantap banget aplikasinya sangat ramah dan cepat' -> Sentimen: POSITIF
Teks: 'parah banget sistemnya lemot bikin emosi' -> Sentimen: NEGATIF`,
          explanation:
            'Pipeline otomatis mengekstraksi TF-IDF dan memprediksi sentimen kalimat baru dengan presisi sempurna.',
        },
      },
    ],
    caseStudy: {
      title: 'Studi Kasus 8: Analisis Sentimen Ulasan Netizen terhadap Layanan Publik BPROTIC',
      description:
        'Kembangkan sistem NLP end-to-end untuk mengaudit ribuan feedback pengguna portal BPROTIC. Klasifikasikan feedback menjadi sentimen Positif atau Negatif dan buat visualisasi Word Cloud kata keluhan terbesar.',
      instructions: [
        'Terapkan modul pembersihan teks (regex, case folding, stopwords Indonesia).',
        'Bagi dataset menjadi 80% train dan 20% test.',
        'Bangun pipeline Scikit-Learn dengan TfidfVectorizer dan MultinomialNB / LogisticRegression.',
        'Evaluasi akurasi, Precision, dan Recall model pada data uji.',
        'Generate grafik Word Cloud visual untuk kata-kata yang paling sering muncul pada sentimen negatif untuk dijadikan bahan evaluasi divisi IT.',
      ],
      expectedOutput:
        'Notebook NLP lengkap dengan visualisasi Word Cloud kata kunci, confusion matrix, dan fungsi interaktif analisis_sentimen(teks).',
      hints: [
        'Gunakan pustaka Sastrawi untuk stopwords bahasa Indonesia atau buat daftar stopwords kustom.',
        'Pustaka WordCloud dari modul wordcloud memudahkan pembuatan grafik awan kata.',
      ],
    },
    quiz: {
      question:
        'Dalam pemrosesan teks NLP, apakah tujuan dari teknik "Inverse Document Frequency" (IDF) pada TF-IDF?',
      options: [
        'Menghitung jumlah total kata di seluruh paragraf',
        'Mengurangi bobot kata-kata umum yang muncul di hampir semua dokumen sehingga kata unik lebih menonjol',
        'Mengubah teks bahasa Inggris menjadi bahasa Indonesia',
        'Memperbaiki kesalahan penulisan typo ejaan secara otomatis',
      ],
      correctAnswer: 1,
      explanation:
        'IDF menurunkan nilai kata-kata yang terlalu sering muncul di semua dokumen (seperti "dan", "adalah"), sehingga kata-kata spesifik yang membawa arti kuat mendapatkan bobot signifikansi yang lebih tinggi.',
    },
  },

  9: {
    id: 9,
    phaseId: 'ai',
    weekNumber: 9,
    phaseMeetingNumber: 3,
    title: 'Modern AI, LLM Integration & Model Deployment (Capstone)',
    subtitle:
      'Pemanfaatan Large Language Models (LLM), Prompt Engineering, ekspor model, dan pembuatan dashboard web demo AI siap pakai.',
    duration: '180 Menit',
    level: 'Lanjutan',
    pdfResource: {
      title: 'Slide Pertemuan 9 - LLM Integration & Deployment Capstone.pdf',
      filename: 'BPROTIC_DS_Pertemuan_09_Capstone_Deployment.pdf',
      fileSize: '7.1 MB',
      downloadUrl: '/materials/pertemuan-9.pdf',
    },
    codeResource: {
      title: 'Starter Code: Full AI Web App / Streamlit / API Integration',
      filename: 'pertemuan_09_capstone_deployment.zip',
      type: 'zip',
      url: 'https://github.com/',
    },
    keyTopics: [
      'Arsitektur Large Language Models (LLM) & Generative AI',
      'Prompt Engineering & Structured JSON Output',
      'Ekspor dan Impor Model Machine Learning (Pickle / Joblib)',
      'Membangun API Prediksi (FastAPI / Next.js Serverless Route)',
      'Pembuatan Antarmuka Web Interaktif (Streamlit & Next.js UI)',
      'Final Capstone Project Showcase & Panduan Deploy ke Vercel/Cloud',
    ],
    overview:
      'Selamat telah mencapai puncak kurikulum Data Science BPROTIC! Model Machine Learning yang hebat di dalam notebook tidak akan berguna bagi bisnis jika tidak dapat diakses oleh pengguna. Di pertemuan final ini, kamu akan mempelajari cara mengekspor model cerdas yang sudah dilatih, menghubungkannya dengan API LLM modern, dan membungkusnya ke dalam aplikasi web interaktif yang siap didemokan langsung ke publik!',
    sections: [
      {
        step: 1,
        title: 'Menyimpan & Memuat Model (Model Serialization dengan Joblib)',
        description:
          'Proses melatih model membutuhkan waktu dan sumber daya komputasi. Setelah model selesai dilatih, kita menyimpannya ke disk fisik dalam format biner (.pkl atau .joblib) agar dapat dimuat seketika di server aplikasi web tanpa perlu training ulang.',
        keyPoints: [
          'joblib.dump(model, "model_terbaik.pkl") menyimpan artefak model.',
          'joblib.load("model_terbaik.pkl") memuat kembali model ke memori dalam hitungan milidetik.',
          'Selalu simpan scaler atau vectorizer bersamaan dengan model jika data input memerlukan preprocessing.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'export_model.py',
          code: `import joblib
from sklearn.ensemble import RandomForestClassifier
from sklearn.datasets import load_iris

# Melatih model
iris = load_iris()
model = RandomForestClassifier(n_estimators=50, random_state=42)
model.fit(iris.data, iris.target)

# 1. Simpan model ke file biner .joblib
joblib.dump(model, 'iris_model.joblib')
print("Model berhasil diekspor ke file 'iris_model.joblib'!")

# 2. Simulasi Server Aplikasi Web: Memuat kembali model
model_siap_pakai = joblib.load('iris_model.joblib')
sample_input = [[5.1, 3.5, 1.4, 0.2]] # Fitur bunga baru
prediksi = model_siap_pakai.predict(sample_input)
print("Hasil Prediksi Server:", iris.target_names[prediksi[0]])`,
          output: `Model berhasil diekspor ke file 'iris_model.joblib'!
Hasil Prediksi Server: setosa`,
          explanation:
            'Aplikasi web server sekarang dapat melayani ribuan request prediksi instan secara real-time.',
        },
      },
      {
        step: 2,
        title: 'Integrasi Modern AI & LLM via API',
        description:
          'Kombinasikan model prediksi angka/kategori dengan kecerdasan Large Language Model (seperti Google Gemini API). Contohnya: setelah model ML memprediksi risiko kredit nasabah, LLM otomatis menuliskan draf surat penjelasan finansial yang ramah.',
        keyPoints: [
          'System Prompt menentukan persona dan batasan peran AI.',
          'User Prompt mengirimkan variabel dinamis dari input pengguna.',
          'Menghasilkan respon terstruktur dalam format JSON untuk integrasi aplikasi web.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'llm_integration.py',
          code: `# Contoh integrasi Prompt LLM terstruktur
def buat_prompt_analis_ai(data_nasabah, hasil_prediksi_ml):
    return f"""
    Anda adalah Chief Risk Officer BPROTIC.
    Data Nasabah:
    - Pendapatan: Rp {data_nasabah['gaji']:,}
    - Rasio Hutang: {data_nasabah['dti']}%
    - Skor Prediksi ML: {hasil_prediksi_ml}

    Tugas:
    Berikan analisis risiko finansial dalam format JSON dengan key:
    "ringkasan_keputusan", "faktor_risiko_utama", "rekomendasi_tindakan".
    """

print("Prompt terstruktur siap dikirimkan ke endpoint API LLM!")`,
          output: `Prompt terstruktur siap dikirimkan ke endpoint API LLM!`,
          explanation:
            'Sinergi antara pemodelan statistik Machine Learning dan kecerdasan generatif LLM menghasilkan produk AI komersial modern.',
        },
      },
      {
        step: 3,
        title: 'Arsitektur Web Demo & Capstone Showcase',
        description:
          'Membangun antarmuka dashboard untuk presentasi akhir. Mahasiswa mendemokan pipeline end-to-end: mulai dari mengunggah file CSV, melihat visualisasi grafik otomatis, hingga tombol eksekusi prediksi cerdas.',
        keyPoints: [
          'Antarmuka yang responsif dan user-friendly membuat hasil analisis mudah dipahami non-teknis.',
          'Next.js App Router memungkinkan pembuatan frontend modern sekaligus Serverless API route backend dalam satu repository.',
          'Dukungan deploy instan gratis ke Vercel hanya dengan satu klik push Git.',
        ],
        codeSnippet: {
          language: 'typescript',
          filename: 'app/api/predict/route.ts',
          code: `import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  const { fitur1, fitur2, fitur3 } = body;

  // Logika inference model / simulasi scoring cerdas
  const skorPrediksi = (Number(fitur1) * 0.4) + (Number(fitur2) * 0.35) + (Number(fitur3) * 0.25);
  const status = skorPrediksi >= 70 ? 'Lolos Rekomendasi' : 'Butuh Peninjauan Lanjutan';

  return NextResponse.json({
    status: 'success',
    hasil: status,
    skor: Math.round(skorPrediksi),
    timestamp: new Date().toISOString()
  });
}`,
          output: `// Response JSON dari Next.js Serverless API Route:
{
  "status": "success",
  "hasil": "Lolos Rekomendasi",
  "skor": 84,
  "timestamp": "2026-10-24T13:45:00.000Z"
}`,
          explanation:
            'Route API Next.js langsung dapat di-deploy ke Vercel tanpa perlu setup server database terpisah.',
        },
      },
    ],
    caseStudy: {
      title: 'Capstone Final Project: Web Portal AI Data Science End-to-End Siap Pakai',
      description:
        'Sebagai tugas pamungkas kurikulum BPROTIC Data Science, bangunlah sebuah produk data science lengkap dari 0 hingga live. Pilih salah satu dari 3 domain studi kasus: FinTech (Credit Scoring), Healthcare (Disease Risk Predictor), atau E-Commerce (Customer Churn & Recommendation).',
      instructions: [
        'Kumpulkan dan bersihkan dataset pilihanmu menggunakan Pandas (Fase 1).',
        'Lakukan EDA menyeluruh dan visualisasikan korelasi variabel penting (Fase 1).',
        'Latih dan bandingkan minimal 2 model Machine Learning dengan validasi metrik lengkap (Fase 2).',
        'Terapkan model terpilih dan integrasikan fitur rekomendasi cerdas (Fase 3).',
        'Bungkus ke dalam aplikasi web (Next.js / Streamlit) dan deploy hingga memiliki link live publik.',
        'Presentasikan karya akhir di hadapan dewan penguji dan anggota BPROTIC!',
      ],
      expectedOutput:
        'Repository GitHub berisi source code terstruktur rapi, README dokumentasi arsitektur, slide presentasi PDF, dan link demo web live yang aktif.',
      hints: [
        'Fokus pada nilai bisnis dan kemudahan pengguna akhir dalam berinteraksi dengan modelmu.',
        'Sertakan panduan cara instalasi dan running lokal di file README.',
      ],
    },
    quiz: {
      question:
        'Pustaka Python manakah yang paling efisien dan sering digunakan dalam ekosistem Scikit-Learn untuk menyimpan (serialize) artefak model Machine Learning ke dalam file disk?',
      options: ['json', 'joblib (atau pickle)', 'csv', 'request'],
      correctAnswer: 1,
      explanation:
        'joblib (dan pickle bawaan Python) dirancang khusus untuk serialisasi objek Python biner, sangat optimal untuk menyimpan model Scikit-Learn yang berisi array NumPy berukuran besar.',
    },
  },
};
