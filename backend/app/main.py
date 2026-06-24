from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from transformers import pipeline

app = FastAPI(
    title="IndoBERT Sentiment API",
    description="API untuk analisis sentimen Bahasa Indonesia menggunakan Deep Learning",
    version="1.0.0"
)

# --- TAMBAHKAN KONFIGURASI CORS DI SINI ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"], # Mengizinkan Next.js
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# -----------------------------------------

print("Memuat model IndoBERT ke dalam memori... (Mohon tunggu sebentar)")
sentiment_model = pipeline("sentiment-analysis", model="w11wo/indonesian-roberta-base-sentiment-classifier")
print("Model berhasil dimuat! Server siap menerima permintaan.")

class RequestTeks(BaseModel):
    teks: str

@app.post("/api/analyze")
async def analyze_sentiment(request: RequestTeks):
    if not request.teks.strip():
        raise HTTPException(status_code=400, detail="Teks tidak boleh kosong.")
    
    try:
        teks_aman = request.teks[:512]
        hasil = sentiment_model(teks_aman)
        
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

@app.get("/")
async def root():
    return {"message": "Server IndoBERT API berjalan normal!"}