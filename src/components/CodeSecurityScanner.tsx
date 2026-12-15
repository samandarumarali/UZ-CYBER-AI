import React, { useState } from 'react';
import { 
  Code2, 
  AlertOctagon, 
  ShieldCheck, 
  CheckCircle2, 
  Terminal, 
  Copy, 
  Check, 
  Sparkles, 
  Zap, 
  AlertTriangle,
  Play
} from 'lucide-react';
import { CodeResult, ScanHistoryEntry } from '../types';

interface CodeSecurityScannerProps {
  onSaveScan: (scan: ScanHistoryEntry) => void;
  onUpdateScore: (delta: number) => void;
}

const PRESET_CODE_SNIPPETS = [
  {
    title: "🔴 Android Hardcoded Password (Kotlin)",
    language: "kotlin",
    code: `// Foydalanuvchi avtorizatsiyasi moduli
class AuthService {
    val adminPassword = "123456" // XAVF: Kod ichiga qat'iy yozilgan parol!
    val apiKey = "AIzaSyD-98xZ_uzbek_cyber_secret_key"

    fun verifyLogin(input: String): Boolean {
        return input == adminPassword
    }
}`
  },
  {
    title: "🔴 SQL Injection Zaifligi (Java / Kotlin)",
    language: "kotlin",
    code: `fun getUserByUsername(username: String): Cursor {
    val db = readableDatabase
    // XAVF: Satrlarni to'g'ridan-to'g'ri ulash (SQL Injection)!
    val query = "SELECT * FROM users WHERE username = '" + username + "'"
    return db.rawQuery(query, null)
}`
  },
  {
    title: "⚠️ Shifrlanmagan HTTP & Zaif Xesh (Java / Android)",
    language: "java",
    code: `public class NetworkClient {
    // XAVF: Shifrlanmagan HTTP protokoli
    private static final String API_URL = "http://api.bank-tizimi.uz/login";

    public String hashPassword(String password) throws Exception {
        // XAVF: Eskirgan MD5 xeshlash algoritmi
        MessageDigest md = MessageDigest.getInstance("MD5");
        byte[] hash = md.digest(password.getBytes());
        return bytesToHex(hash);
    }
}`
  },
  {
    title: "🟢 Xavfsiz Android Kod Namunasi (Kotlin)",
    language: "kotlin",
    code: `// Xavfsiz SharedPreferences va Parametrlashtirilgan so'rov
class SecureRepository(private val db: SQLiteDatabase) {
    fun getUserById(userId: String): Cursor {
        // Parametrlashtirilgan xavfsiz so'rov
        val query = "SELECT * FROM users WHERE id = ?"
        return db.rawQuery(query, arrayOf(userId))
    }
}`
  }
];

export const CodeSecurityScanner: React.FC<CodeSecurityScannerProps> = ({ onSaveScan, onUpdateScore }) => {
  const [code, setCode] = useState(PRESET_CODE_SNIPPETS[0].code);
  const [language, setLanguage] = useState<'kotlin' | 'java' | 'python' | 'javascript' | 'sql'>('kotlin');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CodeResult | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleScan = async (codeToScan = code, lang = language) => {
    if (!codeToScan.trim()) {
      setError("Tahlil uchun dastur kodini kiriting!");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/analyze/code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: codeToScan, language: lang }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Server xatosi");
      }

      const data: CodeResult = await response.json();
      setResult(data);

      onSaveScan({
        id: 'code-' + Date.now(),
        type: 'code',
        timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        title: `${lang.toUpperCase()} Auditi (${data.vulnerabilities.length} zaiflik)`,
        riskLevel: data.riskScore >= 60 ? 'HIGH' : data.riskScore >= 30 ? 'MEDIUM' : 'LOW',
        riskScore: data.riskScore,
        summary: data.summary.slice(0, 50) + '...'
      });

      if (data.vulnerabilities.length > 0) {
        onUpdateScore(2);
      }
    } catch (err: any) {
      setError(err.message || "Kod auditi vaqtida xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  const loadPreset = (preset: typeof PRESET_CODE_SNIPPETS[0]) => {
    setCode(preset.code);
    setLanguage(preset.language as any);
    handleScan(preset.code, preset.language as any);
  };

  const copyCleanCode = () => {
    if (!result?.cleanCodeSnippet) return;
    navigator.clipboard.writeText(result.cleanCodeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-emerald-950/40 border border-slate-800">
        <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm mb-1">
          <Code2 className="w-4 h-4" />
          <span>3-MODUL: DASTURCHILAR UCHUN KOD XAVFSIZLIGI AUDITI</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          Manba Koddagi Zaifliklarni Qidirish & OWASP Skaneri
        </h2>
        <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-2xl">
          Hardcoded parollar, SQL Injection, ochiq API kalitlari, xavfsiz bo'lmagan HTTP aloqasi va zaif xesh algoritmlarini avtomatik aniqlaydi va xavfsiz to'g'rilangan kodni taqdim etadi.
        </p>
      </div>

      {/* Preset Code Snippets */}
      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          Sinov uchun zaif kod namunalari (Bir marta bosish bilan tekshiring):
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {PRESET_CODE_SNIPPETS.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => loadPreset(preset)}
              className="p-3 text-left rounded-xl bg-slate-900/80 hover:bg-slate-800/90 border border-slate-800 hover:border-emerald-500/40 transition-all flex items-center justify-between group"
            >
              <div>
                <span className="text-xs font-medium text-slate-200">{preset.title}</span>
                <span className="block text-[10px] text-slate-500 uppercase mt-0.5">{preset.language}</span>
              </div>
              <span className="text-xs text-emerald-400 group-hover:translate-x-0.5 transition-transform">Audit →</span>
            </button>
          ))}
        </div>
      </div>

      {/* Code Editor Box */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-medium text-slate-300">Dasturlash tili:</span>
            <div className="inline-flex rounded-lg bg-slate-950 p-1 border border-slate-800 text-xs font-mono">
              {(['kotlin', 'java', 'python', 'javascript', 'sql'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-2.5 py-1 rounded capitalize transition-colors ${
                    language === lang ? 'bg-emerald-500/20 text-emerald-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="relative">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            rows={8}
            placeholder="Dasturingiz manba kodini bu yerga joylang..."
            className="w-full p-4 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/40 font-mono text-xs sm:text-sm leading-relaxed"
          />
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex justify-end">
          <button
            onClick={() => handleScan()}
            disabled={loading || !code.trim()}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-semibold text-sm transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                <span>Statik & AI Tahlil o'tkazilmoqda...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Kodni Audit Qilish</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Audit Results */}
      {result && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden shadow-2xl space-y-6 p-6">
          {/* Header Score */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-slate-950 border border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded uppercase ${
                  result.riskScore >= 60 ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : result.riskScore >= 30 ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                }`}>
                  Xavf Balli: {result.riskScore}/100
                </span>
                {result.aiPowered && (
                  <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded flex items-center gap-1 font-mono">
                    <Sparkles className="w-3 h-3" /> AI SAST Auditor
                  </span>
                )}
              </div>
              <h3 className="text-base font-bold text-white mt-1.5">
                {result.summary}
              </h3>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-400">Aniqlangan zaifliklar</span>
              <div className="text-2xl font-black text-rose-400">
                {result.vulnerabilities.length} ta
              </div>
            </div>
          </div>

          {/* Vulnerability Items List */}
          {result.vulnerabilities.length > 0 ? (
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <AlertOctagon className="w-4 h-4 text-rose-400" />
                Aniqlangan Xavfsizlik Muammolari:
              </h4>

              {result.vulnerabilities.map((v, i) => (
                <div key={i} className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        v.severity === 'CRITICAL' ? 'bg-rose-500 text-slate-950' : v.severity === 'HIGH' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      }`}>
                        {v.severity}
                      </span>
                      <h5 className="text-sm font-bold text-slate-100">{v.title}</h5>
                    </div>
                    <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/40">
                      {v.cwe}
                    </span>
                  </div>

                  {v.codeSnippet && (
                    <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800/60 font-mono text-xs text-rose-400 overflow-x-auto">
                      <span className="text-slate-500 mr-2">Qator {v.line}:</span>
                      {v.codeSnippet}
                    </div>
                  )}

                  <p className="text-xs text-slate-300 leading-relaxed">
                    <strong className="text-slate-200">Xavf: </strong>
                    {v.description}
                  </p>

                  <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-800/40 text-xs text-emerald-300">
                    <strong className="text-emerald-400">Tavsiya qilingan yechim: </strong>
                    {v.recommendation}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center rounded-xl bg-slate-950 border border-slate-800">
              <ShieldCheck className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
              <h4 className="text-base font-bold text-white">Kodda xavfli zaifliklar aniqlanmadi!</h4>
              <p className="text-xs text-slate-400 mt-1">Kod toza va standart xavfsizlik me'yorlariga javob beradi.</p>
            </div>
          )}

          {/* Secure Clean Code Fix */}
          {result.cleanCodeSnippet && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Xatolari To'g'rilangan Xavfsiz Kod Namunasi:
                </h4>
                <button
                  onClick={copyCleanCode}
                  className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition-colors"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? "Nusxalandi" : "Kodni nusxalash"}</span>
                </button>
              </div>

              <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400 font-mono text-xs overflow-x-auto leading-relaxed">
                {result.cleanCodeSnippet}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
