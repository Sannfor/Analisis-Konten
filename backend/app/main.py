from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from transformers import pipeline

# 1. Inisialisasi Aplikasi FastAPI
app = FastAPI(
    title="IndoBERT Sentiment API",
    description="API untuk analisis sentimen Bahasa Indonesia menggunakan Deep Learning",
    version="1.0.0"
)

# 2. Muat Model AI (dijalankan sekali saat server menyala)
print("Memuat model IndoBERT ke dalam memori... (Mohon tunggu sebentar)")
sentiment_model = pipeline("sentiment-analysis", model="w11wo/indonesian-roberta-base-sentiment-classifier")
print("Model berhasil dimuat! Server siap menerima permintaan.")

# 3. Skema Data Input (Pydantic memastikan input harus berupa teks)
class RequestTeks(BaseModel):
    teks: str

# 4. Endpoint Utama untuk Analisis
@app.post("/api/analyze")
async def analyze_sentiment(request: RequestTeks):
    if not request.teks.strip():
        raise HTTPException(status_code=400, detail="Teks tidak boleh kosong.")
    
    try:
        # Potong teks maksimal 512 karakter untuk keamanan token limit
        teks_aman = request.teks[:512]
        
        # Lakukan prediksi
        hasil = sentiment_model(teks_aman)
        
        # Kembalikan hasil dalam format JSON
        return {
            "status": "success",
            "data": {
                "teks_asli": request.teks,
                "label": hasil[0]['label'],
                "keyakinan": round(hasil[0]['score'] * 100, 2)
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Endpoint sederhana untuk mengecek status server
@app.get("/")
async def root():
    return {"message": "Server IndoBERT API berjalan normal!"}