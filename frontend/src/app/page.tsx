'use client';

import { useState } from 'react';
import Papa from 'papaparse';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<{ label: string; keyakinan: number } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [chartData, setChartData] = useState<any[]>([]);

  // Warna khusus untuk chart dan badge
  const COLORS = {
    'Kritis / Sinis': '#EF4444',     // Merah (Negative)
    'Apresiatif': '#10B981',         // Hijau (Positive)
    'Netral / Observasi': '#6B7280'  // Abu-abu (Neutral)
  };

  // Fungsi Penerjemah Label AI ke Bahasa Konteks Social Commentary
  const translateLabel = (aiLabel: string) => {
    switch (aiLabel.toLowerCase()) {
      case 'negative': return 'Kritis / Sinis';
      case 'positive': return 'Apresiatif';
      case 'neutral': return 'Netral / Observasi';
      default: return aiLabel;
    }
  };

  // 1. Fungsi Analisis Teks Tunggal (Ke FastAPI)
  const handleAnalyze = async () => {
    if (!inputText.trim()) return;
    setIsLoading(true);
    setResult(null);

    try {
      const response = await fetch('http://localhost:8000/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ teks: inputText }),
      });

      const data = await response.json();
      if (data.status === 'success') {
        setResult({
          label: translateLabel(data.data.label),
          keyakinan: data.data.keyakinan
        });
      }
    } catch (error) {
      console.error("Gagal terhubung:", error);
      alert("Pastikan server FastAPI (backend) sudah berjalan di port 8000.");
    } finally {
      setIsLoading(false);
    }
  };

  // 2. Fungsi Baca CSV (Lokal di Browser)
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: function (results) {
        // Hitung jumlah masing-masing sentimen
        let negativeCount = 0;
        let positiveCount = 0;
        let neutralCount = 0;

        results.data.forEach((row: any) => {
          const label = row['indobert_label']?.toLowerCase();
          if (label === 'negative') negativeCount++;
          else if (label === 'positive') positiveCount++;
          else if (label === 'neutral') neutralCount++;
        });

        // Format data untuk Recharts
        setChartData([
          { name: 'Kritis / Sinis', value: negativeCount },
          { name: 'Apresiatif', value: positiveCount },
          { name: 'Netral / Observasi', value: neutralCount },
        ]);
      }
    });
  };

  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 p-8 pb-20">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* Header */}
        <header className="border-b pb-6 text-center md:text-left">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
            Sana Content Analytics
          </h1>
          <p className="mt-2 text-gray-600 text-lg">
            Sistem Deteksi Emosi Audiens Berbasis AI (IndoBERT)
          </p>
        </header>

        {/* SECTION 1: Analisis Teks Tunggal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Uji Kalimat Satuan</h2>
            <textarea 
              className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-gray-50 mb-4"
              rows={5}
              placeholder="Ketik komentar penuh sarkas atau kritikan di sini..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <button 
              onClick={handleAnalyze}
              disabled={isLoading || !inputText.trim()}
              className={`w-full py-3 rounded-xl font-bold text-white transition-all ${
                isLoading || !inputText.trim() ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-md'
              }`}
            >
              {isLoading ? 'Memproses AI...' : 'Analisis Emosi Teks'}
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col justify-center items-center text-center min-h-[300px]">
            {!isLoading && !result && (
              <p className="text-gray-400 font-medium">Hasil klasifikasi AI akan muncul di sini.</p>
            )}
            
            {result && !isLoading && (
              <div className="space-y-6 w-full animate-fade-in">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Interpretasi AI</h3>
                <div className="flex justify-center">
                  <span className="px-6 py-3 rounded-full text-2xl font-black shadow-sm text-white"
                        style={{ backgroundColor: COLORS[result.label as keyof typeof COLORS] || '#3B82F6' }}>
                    {result.label}
                  </span>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <p className="text-sm text-gray-500 mb-1">Tingkat Keyakinan IndoBERT</p>
                  <span className="text-4xl font-black text-gray-800">{result.keyakinan}%</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* SECTION 2: Analisis Makro (Dataset CSV) */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Distribusi Sentimen Makro</h2>
              <p className="text-gray-500 text-sm mt-1">Unggah file dataset hasil IndoBERT (.csv) untuk melihat grafik.</p>
            </div>
            
            <label className="cursor-pointer bg-gray-800 hover:bg-gray-900 text-white py-2 px-6 rounded-xl font-medium transition-colors shadow-md">
              <span>📁 Upload CSV Dataset</span>
              <input type="file" accept=".csv" className="hidden" onChange={handleFileUpload} />
            </label>
          </div>

          {chartData.length > 0 ? (
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}   /* Diperkecil sedikit agar ada ruang untuk garis */
                    outerRadius={120}  /* Diperkecil agar tidak menabrak batas layar */
                    paddingAngle={5}
                    dataKey="value"
                    label={({ percent }) => `${(percent * 100).toFixed(1)}%`} /* Hanya tampilkan persentase */
                    labelLine={true}   /* Tambahkan garis penghubung yang elegan */
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
                    ))}
                  </Pie>
                  {/* Tooltip yang lebih rapi saat di-hover */}
                  <Tooltip 
                    formatter={(value: number) => [`${value} Komentar`, 'Total']} 
                    contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  {/* Legend dengan bentuk bulat yang modern */}
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-[300px] w-full flex items-center justify-center border-2 border-dashed border-gray-300 rounded-xl bg-gray-50">
              <p className="text-gray-400 font-medium text-center px-4">
                Grafik akan muncul setelah file dataset CSV diunggah.
              </p>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}