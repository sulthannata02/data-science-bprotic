import { Meeting } from '@/types/course';

export const meeting3: Meeting = {
  id: 3,
  phaseId: 'data',
  weekNumber: 3,
  phaseMeetingNumber: 3,
  title: 'Statistical Exploratory Data Analysis (EDA)',
  subtitle:
    'Analisis statistik univariat, bivariat, dan multivariat end-to-end serta penyusunan master pipeline data.',
  duration: '75 – 90 Menit',
  level: 'Pemula',
  pdfResource: {
    title: 'Slide Pertemuan 3 — Statistical EDA & Mini Project',
    filename: 'Data Science P3 Bprotik.pdf',
    fileSize: '604 KB',
    downloadUrl: '/materials/Data Science P3 Bprotik.pdf',
  },
  codeResource: {
    title: 'Starter Code Minggu 3 — Statistical EDA & Seaborn Visuals',
    filename: 'BPROTIC_DS_Minggu_03_Starter.ipynb',
    type: 'ipynb',
    url: 'https://colab.research.google.com/',
  },
  keyTopics: [
    'Analisis Univariat & Bivariat',
    'Analisis Multivariat & Korelasi',
    'Visualisasi Seaborn & Matplotlib',
    'Mini Project: Sentimen MBG Twitter/X',
    'Rumusan Insight: Fakta, Arti, Solusi',
  ],
  overview:
    'EDA (Exploratory Data Analysis) adalah proses memahami data melalui statistik dan visualisasi sebelum mengambil keputusan atau membangun model Machine Learning. Pertemuan ini merangkum seluruh alur Fase Data — dari Ingestion, Preprocessing, hingga EDA — dan diakhiri dengan mini project analisis sentimen opini publik.',
  sections: [
    {
      step: 1,
      title: 'Review: 3 Langkah Menguasai Data',
      description:
        'Sebelum masuk ke EDA, kita review ulang alur Fase Data yang sudah dipelajari selama 3 pertemuan. Ketiga langkah ini membentuk fondasi pipeline data end-to-end yang solid.',
      keyPoints: [
        'Pertemuan 1 — Data Ingestion & Wrangling: mengumpulkan dan memindahkan data dari berbagai sumber ke tempat penyimpanan. Contoh: scraping web, membaca Excel.',
        'Pertemuan 2 — Preprocessing & Feature Engineering: memastikan data bersih dan formatnya sesuai. Contoh: menangani missing values, encoding, scaling.',
        'Pertemuan 3 — Statistical EDA: memahami data melalui statistik dan visualisasi untuk menemukan pola, anomali, dan insight sebelum modelling.',
      ],
    },
    {
      step: 2,
      title: 'Apa itu EDA (Exploratory Data Analysis)?',
      description:
        'EDA adalah proses memahami data melalui statistik dan visualisasi sebelum mengambil keputusan atau membangun model Machine Learning. Ada tiga konsep utama: Univariate (satu variabel), Bivariate (dua variabel), dan Multivariate (beberapa variabel bersamaan).',
      keyPoints: [
        'Univariate: memahami distribusi satu variabel — visualisasi: Histogram, Boxplot, Bar Chart',
        'Bivariate: memahami hubungan dua variabel — visualisasi: Scatter Plot, Grouped Bar Chart',
        'Multivariate: memahami hubungan beberapa variabel — visualisasi: Correlation Heatmap, Pair Plot, Bubble Chart',
      ],
      codeSnippet: {
        language: 'python',
        filename: 'eda_dasar.py',
        code: `import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

df = pd.read_csv("data_sentimen.csv")

# --- UNIVARIATE: Distribusi satu variabel ---
plt.figure(figsize=(8, 4))
sns.countplot(data=df, x="sentimen", palette="viridis")
plt.title("Distribusi Opini Publik (Univariate)")
plt.xlabel("Sentimen")
plt.ylabel("Jumlah Cuitan")
plt.tight_layout()
plt.show()`,
        output: `# Bar chart menampilkan:
# Netral   : ████████████████████ 1500
# Positif  : ████ 280
# Negatif  : ███ 220`,
        explanation:
          'Analisis univariate menunjukkan distribusi satu variabel. Di sini kita lihat mayoritas cuitan bersifat Netral/Informasi.',
      },
    },
    {
      step: 3,
      title: 'Analisis Bivariat',
      description:
        'Analisis bivariat melihat hubungan antara dua variabel sekaligus. Misalnya: apakah cuitan negatif mendapat lebih banyak views dibanding cuitan positif? Kita bisa menggunakan grouped bar chart atau scatter plot untuk mengeksplorasi hubungan ini.',
      keyPoints: [
        'Bandingkan metrik antar kategori — contoh: rata-rata views per tipe sentimen',
        'Scatter plot untuk dua variabel numerik — contoh: likes vs retweets',
        'Temuan menarik: cuitan negatif (jumlah sedikit) justru mendapat views paling tinggi',
        'Konten kritik/kontroversi jauh lebih memancing atensi netizen',
      ],
      codeSnippet: {
        language: 'python',
        filename: 'eda_bivariat.py',
        code: `# --- BIVARIATE: Hubungan dua variabel ---

# Rata-rata views per sentimen
plt.figure(figsize=(8, 4))
avg_views = df.groupby("sentimen")["views"].mean().sort_values()
sns.barplot(x=avg_views.index, y=avg_views.values, palette="magma")
plt.title("Rata-rata Views per Sentimen (Bivariate)")
plt.ylabel("Rata-rata Views")
plt.tight_layout()
plt.show()

# Scatter: Likes vs Retweets
plt.figure(figsize=(8, 5))
sns.scatterplot(data=df, x="likes", y="retweets",
                hue="sentimen", alpha=0.6)
plt.title("Likes vs Retweets per Sentimen")
plt.tight_layout()
plt.show()`,
        output: `# Bar chart menampilkan:
# Negatif : ████████████████████ (views tertinggi)
# Positif : ████████████ (views sedang)
# Netral  : ██████ (views terendah)`,
        explanation:
          'Meskipun cuitan negatif jumlahnya paling sedikit, cuitan tersebut justru mendapatkan rata-rata views paling tinggi. Konten berisi kritik dan kontroversi lebih memancing atensi dan menghentikan scroll netizen.',
      },
    },
    {
      step: 4,
      title: 'Analisis Multivariat & Korelasi',
      description:
        'Analisis multivariat melihat hubungan beberapa variabel secara bersamaan. Tool utamanya adalah Correlation Heatmap — peta warna yang menunjukkan seberapa kuat hubungan linear antar variabel numerik. Nilai korelasi berkisar dari -1 (berbanding terbalik sempurna) hingga +1 (berbanding lurus sempurna).',
      keyPoints: [
        'Korelasi Like ↔ Retweet: 0.93 (hampir sempurna) — jika di-like, hampir pasti di-retweet',
        'Korelasi Views ↔ Like/Retweet: hanya 0.2 (rendah) — views tinggi tidak menjamin interaksi',
        'Gunakan sns.heatmap() dengan annot=True untuk menampilkan angka korelasi',
        'Pair Plot (sns.pairplot()) untuk melihat scatter semua kombinasi variabel',
      ],
      codeSnippet: {
        language: 'python',
        filename: 'eda_multivariat.py',
        code: `# --- MULTIVARIATE: Korelasi Engagement ---

# Correlation Heatmap
plt.figure(figsize=(8, 6))
kolom_engagement = ["views", "likes", "retweets", "replies"]
corr_matrix = df[kolom_engagement].corr()

sns.heatmap(corr_matrix, annot=True, fmt=".2f",
            cmap="coolwarm", center=0,
            square=True, linewidths=0.5)
plt.title("Korelasi Antar Metrik Engagement (Multivariate)")
plt.tight_layout()
plt.show()

# Pair Plot
sns.pairplot(df, vars=kolom_engagement,
             hue="sentimen", palette="Set2",
             diag_kind="kde", height=2)
plt.suptitle("Pair Plot Engagement", y=1.02)
plt.show()`,
        output: `# Heatmap korelasi:
#              views  likes  retweets  replies
# views         1.00   0.20     0.18     0.15
# likes         0.20   1.00     0.93     0.72
# retweets      0.18   0.93     1.00     0.68
# replies       0.15   0.72     0.68     1.00`,
        explanation:
          'Korelasi Likes-Retweet sangat tinggi (0.93): jika cuitan disukai, pengguna hampir pasti me-retweet. Namun Views tidak menjamin interaksi — korelasi Views terhadap Like/Retweet hanya 0.2.',
      },
    },
    {
      step: 5,
      title: 'Mini Project: Analisis Sentimen MBG di Twitter/X',
      description:
        'Skenario praktik: kita bertindak sebagai Konsultan Data yang diminta menganalisis respons dan tingkat penerimaan masyarakat di media sosial terhadap program MBG, lalu memberikan rekomendasi kebijakan berdasarkan data. Alurnya mengikuti pipeline 5 tahap yang merangkum seluruh Fase Data.',
      keyPoints: [
        'Tahap 1: Scraping data Twitter/X melalui web Apify',
        'Tahap 2 (Materi P1): Tarik & rapikan data — baca dataset Excel hasil scraping, buang kolom sistem yang tidak diperlukan',
        'Tahap 3 (Materi P2): Bersih-bersih & rekayasa fitur — labeling sentimen, outlier IQR, KNN Imputer',
        'Tahap 4 (Materi P3): Visualisasi data — grafik Univariate, Bivariate, Multivariate',
        'Tahap 5: Rumusan insight — terjemahkan grafik visual menjadi kalimat kesimpulan (Fakta, Arti, Solusi)',
      ],
    },
    {
      step: 6,
      title: 'Rumusan Insight: Fakta, Arti, Solusi',
      description:
        'Langkah terakhir yang sering dilupakan: menerjemahkan grafik visual menjadi kalimat kesimpulan yang actionable. Setiap insight harus mengandung tiga elemen: Fakta (apa yang terlihat di data), Arti (mengapa itu penting), dan Solusi (rekomendasi tindakan).',
      keyPoints: [
        'Fakta Univariate: Mayoritas mutlak perbincangan bersifat Netral/Informasi (~1.500 cuitan). Masyarakat lebih banyak menyebarkan tautan berita, opini positif/negatif murni sangat sedikit.',
        'Fakta Bivariate: Cuitan negatif jumlahnya sedikit tapi mendapat views paling tinggi — konten kritik lebih viral.',
        'Fakta Multivariate: Korelasi Like-Retweet 0.93 (hampir sempurna). Views tinggi tidak menjamin interaksi (korelasi hanya 0.2).',
        'Dari grafik visual ke rekomendasi kebijakan yang data-driven',
      ],
      alertBox: {
        type: 'tip',
        title: 'Template Insight',
        message:
          'Fakta: "Cuitan negatif mendapat rata-rata views 3× lebih tinggi dari cuitan netral." → Arti: "Konten kontroversial lebih menarik atensi publik." → Solusi: "Siapkan strategi respons cepat untuk isu-isu negatif yang viral."',
      },
    },
  ],
};
