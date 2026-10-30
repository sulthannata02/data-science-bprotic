import { Phase, Meeting } from '@/types/course';
import { meeting1 } from './meetings/meeting1';
import { meeting2 } from './meetings/meeting2';
import { meeting3 } from './meetings/meeting3';
import { meeting4 } from './meetings/meeting4';

export const phasesData: Phase[] = [
  {
    id: 'data',
    number: 1,
    title: 'Fase 1: Divisi Data',
    badge: 'Minggu 1 – 3 • Data Ingestion to Pipeline',
    color: '#0ea5e9',
    gradient: 'linear-gradient(135deg, #0284c7, #38bdf8)',
    tagline: 'Scraping, SQL, Preprocessing Outlier & KNN Imputer, Statistical EDA',
    description:
      'Membangun fondasi data engineer & analyst: menarik data mentah web scraping (BeautifulSoup) dan SQL, menangani missing value dengan KNN Imputer, deteksi outlier IQR, rekayasa fitur, hingga master notebook EDA end-to-end.',
    iconName: 'Database',
    meetingIds: [1, 2, 3],
  },
  {
    id: 'ml',
    number: 2,
    title: 'Fase 2: Divisi Machine Learning',
    badge: 'Minggu 4 – 6 • ML Fundamentals & NLP Modeling',
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #7c3aed, #a855f7)',
    tagline: 'ML Pipeline, Text Cleaning, BoW & TF-IDF, Naïve Bayes & Evaluation',
    description:
      'Membangun model kecerdasan buatan dari data teks: konsep supervised/unsupervised, tokenisasi & stopwords, representasi numerik Bag of Words (BoW) dan TF-IDF, pemodelan Naïve Bayes, hingga evaluasi Confusion Matrix & F1-Score.',
    iconName: 'Cpu',
    meetingIds: [4, 5, 6],
  },
  {
    id: 'ai',
    number: 3,
    title: 'Fase 3: Divisi Artificial Intelligence',
    badge: 'Minggu 7 – 9 • Deep Learning, LLM & LoRA Fine-Tuning',
    color: '#ec4899',
    gradient: 'linear-gradient(135deg, #db2777, #f43f5e)',
    tagline: 'Word Embedding, Transformer BERT/GPT, HuggingFace & QLoRA with Gradio',
    description:
      'Melangkah ke era AI generatif modern: Neural Networks, Word Embedding, arsitektur Transformer (Self-Attention, BERT, GPT), inferensi pretrained model HuggingFace, hingga Fine-Tuning efisien LoRA/QLoRA dan deployment demo interaktif Gradio.',
    iconName: 'Sparkles',
    meetingIds: [7, 8, 9],
  },
];

export const meetingsData: Record<number, Meeting> = {
  1: meeting1,
  2: meeting2,
  3: meeting3,
  4: meeting4,

  5: {
    id: 5,
    phaseId: 'ml',
    weekNumber: 5,
    phaseMeetingNumber: 2,
    title: 'Feature Extraction: Bag of Words & TF-IDF',
    subtitle:
      'Konversi teks menjadi representasi numerik menggunakan matriks frekuensi BoW dan pembobotan nilai TF-IDF.',
    duration: '75 – 90 Menit',
    level: 'Menengah',
    pdfResource: {
      title: 'Slide Minggu 5 - BoW & TF-IDF Vectorization.pdf',
      filename: 'BPROTIC_DS_Minggu_05_TFIDF.pdf',
      fileSize: '3.5 MB',
      downloadUrl: '/materials/BPROTIC_DS_Minggu_05_TFIDF.pdf',
    },
    codeResource: {
      title: 'Starter Code Minggu 5 - CountVectorizer & TfidfVectorizer.ipynb',
      filename: 'BPROTIC_DS_Minggu_05_Starter.ipynb',
      type: 'ipynb',
      url: 'https://colab.research.google.com/',
    },
    keyTopics: [
      'Bag of Words (CountVectorizer)',
      'TF-IDF Mathematical Weighting',
      'N-Gram (Unigram & Bigram)',
      'Sparse Matrix Optimization',
      'Fit & Transform Best Practice',
    ],
    overview:
      'Komputer hanya memahami angka. Pelajari cara mengubah teks kalimat mentah menjadi vektor berdimensi tinggi menggunakan teknik Bag of Words dan TF-IDF untuk input algoritma machine learning.',
    sections: [],
  },

  6: {
    id: 6,
    phaseId: 'ml',
    weekNumber: 6,
    phaseMeetingNumber: 3,
    title: 'Supervised Learning: Naïve Bayes & Model Evaluation',
    subtitle:
      'Training model klasifikasi Multinomial Naïve Bayes untuk analisis sentimen dan evaluasi performa metrik.',
    duration: '75 – 90 Menit',
    level: 'Menengah',
    pdfResource: {
      title: 'Slide Minggu 6 - Naïve Bayes & Model Evaluation.pdf',
      filename: 'BPROTIC_DS_Minggu_06_NaiveBayes.pdf',
      fileSize: '4.1 MB',
      downloadUrl: '/materials/BPROTIC_DS_Minggu_06_NaiveBayes.pdf',
    },
    codeResource: {
      title: 'Starter Code Minggu 6 - MultinomialNB & Confusion Matrix.ipynb',
      filename: 'BPROTIC_DS_Minggu_06_Starter.ipynb',
      type: 'ipynb',
      url: 'https://colab.research.google.com/',
    },
    keyTopics: [
      'Teorema Bayes & MultinomialNB',
      'Model Training & Predict Pipeline',
      'Confusion Matrix Visual',
      'Precision, Recall, F1-Score',
      'Overfitting vs Underfitting',
    ],
    overview:
      'Melatih model klasifikasi teks Naïve Bayes secara end-to-end dan melakukan evaluasi komprehensif menggunakan metrik Precision, Recall, F1-Score, dan Confusion Matrix.',
    sections: [],
  },

  7: {
    id: 7,
    phaseId: 'ai',
    weekNumber: 7,
    phaseMeetingNumber: 1,
    title: 'Deep Learning Basics & Word Embeddings',
    subtitle:
      'Konsep perceptron, neural network, dense layers, serta keterbatasan representasi sparse menuju dense semantic vectors.',
    duration: '75 – 90 Menit',
    level: 'Lanjutan',
    pdfResource: {
      title: 'Slide Minggu 7 - Deep Learning & Word Embedding.pdf',
      filename: 'BPROTIC_DS_Minggu_07_DeepLearning.pdf',
      fileSize: '4.4 MB',
      downloadUrl: '/materials/BPROTIC_DS_Minggu_07_DeepLearning.pdf',
    },
    codeResource: {
      title: 'Starter Code Minggu 7 - Word2Vec & Cosine Similarity.ipynb',
      filename: 'BPROTIC_DS_Minggu_07_Starter.ipynb',
      type: 'ipynb',
      url: 'https://colab.research.google.com/',
    },
    keyTopics: [
      'Artificial Neural Networks (ANN)',
      'Activation Functions (ReLU, Softmax)',
      'Sparse vs Dense Embeddings',
      'Word2Vec (Skip-gram & CBOW)',
      'Cosine Semantic Distance',
    ],
    overview:
      'Memasuki Fase Artificial Intelligence: memahami cara kerja jaringan saraf tiruan (neural networks) dan representasi vektor semantik berdimensi rapat (Word Embeddings) yang menangkap makna kata.',
    sections: [],
  },

  8: {
    id: 8,
    phaseId: 'ai',
    weekNumber: 8,
    phaseMeetingNumber: 2,
    title: 'Transformer Architectures, BERT, GPT & LLMs',
    subtitle:
      'Evolusi Transformer dari Self-Attention, arsitektur encoder-only vs decoder-only, serta inferensi model HuggingFace.',
    duration: '90 Menit',
    level: 'Lanjutan',
    pdfResource: {
      title: 'Slide Minggu 8 - Transformers, BERT & LLM.pdf',
      filename: 'BPROTIC_DS_Minggu_08_Transformers.pdf',
      fileSize: '4.8 MB',
      downloadUrl: '/materials/BPROTIC_DS_Minggu_08_Transformers.pdf',
    },
    codeResource: {
      title: 'Starter Code Minggu 8 - HuggingFace Pipeline & Indobert.ipynb',
      filename: 'BPROTIC_DS_Minggu_08_Starter.ipynb',
      type: 'ipynb',
      url: 'https://colab.research.google.com/',
    },
    keyTopics: [
      'Mekanisme Self-Attention',
      'Arsitektur Transformer Dasar',
      'Encoder (BERT) vs Decoder (GPT)',
      'HuggingFace Transformers Library',
      'Inference Pipeline Model Bahasa',
    ],
    overview:
      'Mendalami revolusi Large Language Models (LLM): mekanisme Self-Attention, arsitektur dasar Transformer, perbedaan keluarga BERT vs GPT, dan menjalankan inferensi model bahasa modern.',
    sections: [],
  },

  9: {
    id: 9,
    phaseId: 'ai',
    weekNumber: 9,
    phaseMeetingNumber: 3,
    title: 'Efficient Fine-Tuning (LoRA) & Gradio Deployment',
    subtitle:
      'Fine-tuning parameter-efficient LLM dengan LoRA / QLoRA 4-bit dan deploy antarmuka interaktif menggunakan Gradio.',
    duration: '90 Menit',
    level: 'Lanjutan',
    pdfResource: {
      title: 'Slide Minggu 9 - LoRA Fine-Tuning & Gradio Demo.pdf',
      filename: 'BPROTIC_DS_Minggu_09_LoRA_Gradio.pdf',
      fileSize: '5.1 MB',
      downloadUrl: '/materials/BPROTIC_DS_Minggu_09_LoRA_Gradio.pdf',
    },
    codeResource: {
      title: 'Starter Code Minggu 9 - QLoRA & Gradio Interface.ipynb',
      filename: 'BPROTIC_DS_Minggu_09_Starter.ipynb',
      type: 'ipynb',
      url: 'https://colab.research.google.com/',
    },
    keyTopics: [
      'Parameter-Efficient Fine-Tuning (PEFT)',
      'LoRA & QLoRA 4-bit Quantization',
      'HuggingFace Trainer Workflow',
      'Interactive Web UI with Gradio',
      'Demo Presentation Ready',
    ],
    overview:
      'Kulminasi kurikulum: melatih model bahasa dengan teknik QLoRA yang hemat memori GPU dan membangun antarmuka web interaktif siap demo dengan Gradio.',
    sections: [],
  },
};
