# 🎭 AI Content Analytics Dashboard

Sebuah sistem *Full-Stack Artificial Intelligence* yang dirancang untuk menganalisis sentimen audiens secara mendalam pada konten video YouTube bergenre *social commentary* dan komedi (Studi Kasus: Channel LAWA). 

Sistem ini melampaui analisis sentimen positif/negatif biasa dengan menggunakan model *Deep Learning* (IndoBERT) yang mampu memahami konteks *slang* Indonesia, ironi, dan sarkasme dalam kolom komentar.

## 🚀 Arsitektur Sistem

Proyek ini menggunakan struktur *De-coupled Monorepo*, memisahkan *engine* kecerdasan buatan dari antarmuka pengguna:

* **AI & Backend:** FastAPI + Hugging Face Transformers (IndoBERT)
* **Frontend:** Next.js (Tahap Pengembangan)
* **Data Extraction:** YouTube Data API v3 + Pandas

## 📁 Struktur Direktori

```text
analisis-konten/
├── backend/                 # Core AI Engine & REST API
│   ├── app/
│   │   └── main.py          # FastAPI endpoints & IndoBERT pipeline
│   └── requirements.txt     # Dependensi Python
├── frontend/                # Next.js Dashboard UI (WIP)
├── data/                    # Dataset ekstraksi & hasil pelabelan
└── README.md