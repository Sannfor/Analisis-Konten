# 🎭 AI Content Analytics Dashboard

Sebuah sistem *Full-Stack Artificial Intelligence* modern yang dirancang untuk menganalisis sentimen dan emosi audiens secara mendalam pada konten video YouTube bergenre *social commentary* dan komedi (Studi Kasus: Channel Eno Bening). 

Sistem ini melampaui analisis sentimen biasa dengan menggunakan model *Deep Learning* (IndoBERT) yang mampu memahami konteks *slang* Indonesia, ironi, dan sarkasme dalam kolom komentar, serta mendesain ulang label psikologis agar sesuai dengan dinamika ulasan sosial.

## ✨ Fitur Utama

1. **Uji Kalimat Satuan (Real-Time Inference):** Mengirimkan teks tunggal ke *backend* AI untuk mendeteksi emosi teks secara instan menggunakan arsitektur *Transformer*.
2. **Kontekstualisasi Label Sosial:** Transformasi label cerdas untuk ulasan kritis (Label *Negative* otomatis diinterpretasikan secara visual sebagai **Kritis / Sinis**, dan *Positive* menjadi **Apresiatif**).
3. **Analisis Makro Visual (Upload CSV):** Fitur untuk mengunggah seluruh dataset ulasan (Studi kasus: 708 komentar hasil *scraping*) dalam format `.csv` dan langsung menyulapnya menjadi grafik *Pie Chart* interaktif menggunakan `recharts` dan `papaparse` langsung di sisi klien.

## 🚀 Tech Stack

* **AI Engine & Core Backend:** FastAPI, Hugging Face Transformers (IndoBERT `w11wo/indonesian-roberta-base-sentiment-classifier`), PyTorch, Pydantic, Pandas.
* **Frontend Antarmuka:** Next.js (TypeScript), Tailwind CSS, Recharts (Interactive Charting), PapaParse (CSV Parser).

## 📁 Struktur Direktori

```text
analisis-konten/
├── backend/                 # Core AI Engine (REST API)
│   ├── app/
│   │   └── main.py          # FastAPI Endpoints & CORS configuration
│   └── requirements.txt     # Python Dependencies
├── frontend/                # Next.js Web Application
│   ├── src/app/
│   │   └── page.tsx         # Dashboard UI & Interactive Chart Logic
│   └── package.json
├── data/                    # Dataset penyimpanan (.csv)
└── README.md                # Dokumentasi Utama
```

## 🛠️ Cara Menjalankan Aplikasi Secara Lokal

1. Menjalankan Backend API (Python)
```text
cd backend
```

Pastikan virtual environment (venv) sudah aktif

```text
uvicorn app.main:app --reload
```

Backend berjalan pada pintu akses: http://localhost:8000

2. Menjalankan Frontend Dasbor (Node.js)
Buka terminal baru, lalu jalankan:

```text
cd frontend
npm run dev
```

Akses antarmuka visual dasbor pada browser: http://localhost:3000

Proyek ini mendemonstrasikan kapabilitas integrasi model Natural Language Processing (NLP) tingkat industri ke dalam arsitektur web modern yang de-coupled.