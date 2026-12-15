import React, { useState } from 'react';
import { 
  Link2, 
  ShieldAlert, 
  ShieldCheck, 
  AlertTriangle, 
  ExternalLink, 
  Globe, 
  Lock, 
  Unlock, 
  Search, 
  Sparkles, 
  Zap,
  Check,
  Copy
} from 'lucide-react';
import { LinkResult, ScanHistoryEntry } from '../types';

interface LinkScannerProps {
  onSaveScan: (scan: ScanHistoryEntry) => void;
  onUpdateScore: (delta: number) => void;
}

const PRESET_LINKS = [
  {
    title: "🚨 Soxta Payme sahifasi (Typosquatting + .click)",
    url: "http://payme-bonus-uz.click/login",
    note: "Shifrlanmagan HTTP, shubhali TLD va brend soxtalashtirilishi"
  },
  {
    title: "⚠️ Soxta Telegram Premium tarqatuvchi",
    url: "https://telegram-premyum-sovga.xyz",
    note: "Telegram akkauntni o'g'irlash uchun ochilgan soxta portal"
  },
  {
    title: "🚨 IP manzil orqali to'g'ridan-to'g'ri bank fishingi",
    url: "http://192.168.1.104/online-humo/verify.php",
    note: "Domen o'rniga IP va himoyalanmagan protokol"
  },
  {
    title: "✅ Haqiqiy Yagona Davlat Portali (Rasmiy)",
    url: "https://my.gov.uz",
    note: "O'zbekiston Respublikasi rasmiy davlat xizmatlari portali"
  }
];

export const LinkScanner: React.FC<LinkScannerProps> = ({ onSaveScan, onUpdateScore }) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<LinkResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleScan = async (urlToScan = url) => {
    if (!urlToScan.trim()) {
      setError("Iltimos, tekshirish uchun URL manzilni kiriting!");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/analyze/link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: urlToScan }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Server javob bermadi");
      }

      const data: LinkResult = await response.json();
      setResult(data);

      onSaveScan({
        id: 'link-' + Date.now(),
        type: 'link',
        timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        title: data.domain,
        riskLevel: data.riskLevel,
        riskScore: data.riskScore,
        summary: data.domainReputation
      });

      if (data.riskLevel === 'HIGH') {
        onUpdateScore(2);
      }
    } catch (err: any) {
      setError(err.message || "Havolani tekshirishda xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  const copyUrl = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Module Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-blue-950/40 border border-slate-800">
        <div className="flex items-center gap-2 text-cyan-400 font-semibold text-sm mb-1">
          <Link2 className="w-4 h-4" />
          <span>2-MODUL: HAVOLALAR VA DOMENLAR XAVFSIZLIGI</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          Aqlli Link Scanner & Typosquatting Detektori
        </h2>
        <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-2xl">
          Tizim saytga kirmasdan turib, uning SSL shifrlashi, domen obro'si, O'zbekiston to'lov brendlariga (Payme, Click, Uzum) soxtaligi va gomoglif kiber-tuzoqlarni tahlil qiladi.
        </p>
      </div>

      {/* Preset Links */}
      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          Sinov uchun namunaviy havolalar:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {PRESET_LINKS.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => {
                setUrl(preset.url);
                handleScan(preset.url);
              }}
              className="p-3 text-left rounded-xl bg-slate-900/80 hover:bg-slate-800/90 border border-slate-800 hover:border-cyan-500/40 transition-all group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-200">{preset.title}</span>
                <span className="text-[10px] text-cyan-400 group-hover:translate-x-0.5 transition-transform">Tekshirish →</span>
              </div>
              <p className="text-[11px] font-mono text-slate-400 truncate mt-1">{preset.url}</p>
              <p className="text-[10px] text-slate-500 mt-0.5">{preset.note}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Input Box */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <label className="text-xs font-medium text-slate-300 block">
          Tekshirmoqchi bo'lgan veb-havola yoki domen nomini kiriting:
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-500">
              <Globe className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://payme-uz-bonus.click yoki example.com"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 text-sm font-mono"
            />
          </div>
          <button
            onClick={() => handleScan()}
            disabled={loading || !url.trim()}
            className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-semibold text-sm transition-all shadow-lg shadow-cyan-500/20 disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                <span>Tekshirilmoqda...</span>
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                <span>Havolani Tekshirish</span>
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Result Card */}
      {result && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden shadow-2xl">
          {/* Header */}
          <div className={`p-5 border-b ${
            result.riskLevel === 'HIGH'
              ? 'bg-rose-950/40 border-rose-800/60'
              : result.riskLevel === 'MEDIUM'
              ? 'bg-amber-950/40 border-amber-800/60'
              : 'bg-emerald-950/40 border-emerald-800/60'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-xl ${
                  result.riskLevel === 'HIGH'
                    ? 'bg-rose-500 text-slate-950'
                    : result.riskLevel === 'MEDIUM'
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-emerald-500 text-slate-950'
                }`}>
                  {result.riskLevel === 'HIGH' ? (
                    <ShieldAlert className="w-7 h-7" />
                  ) : result.riskLevel === 'MEDIUM' ? (
                    <AlertTriangle className="w-7 h-7" />
                  ) : (
                    <ShieldCheck className="w-7 h-7" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      result.riskLevel === 'HIGH'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                        : result.riskLevel === 'MEDIUM'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    }`}>
                      XAVF: {result.riskLevel === 'HIGH' ? 'YUQORI (XAVFLI HAVOLA)' : result.riskLevel === 'MEDIUM' ? "O'RTA DARAJA" : 'PAST (XAVFSIZ)'}
                    </span>
                    {result.aiPowered && (
                      <span className="text-[10px] bg-cyan-950 text-cyan-300 border border-cyan-800 px-2 py-0.5 rounded flex items-center gap-1 font-mono">
                        <Sparkles className="w-3 h-3" /> AI Link Intel
                      </span>
                    )}
                  </div>
                  <h3 className="text-base sm:text-lg font-mono font-bold text-white mt-1 break-all">
                    {result.domain}
                  </h3>
                </div>
              </div>

              {/* Score indicator */}
              <div className="bg-slate-950/80 px-4 py-2.5 rounded-xl border border-slate-800 flex items-center gap-3">
                <div className="text-right">
                  <div className="text-[11px] text-slate-400 font-medium">Link Risk Balli</div>
                  <div className={`text-xl font-black ${
                    result.riskScore >= 70 ? 'text-rose-400' : result.riskScore >= 40 ? 'text-amber-400' : 'text-emerald-400'
                  }`}>
                    {result.riskScore}/100
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-slate-800 border-b border-slate-800 text-xs">
            <div className="bg-slate-950 p-3.5 flex items-center gap-2">
              {result.isHttps ? (
                <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <Unlock className="w-4 h-4 text-rose-400 shrink-0" />
              )}
              <div>
                <div className="text-[10px] text-slate-500 uppercase">Protokol</div>
                <div className="font-semibold text-slate-200">
                  {result.isHttps ? 'HTTPS (Shifrlangan)' : 'HTTP (Shifrlanmagan)'}
                </div>
              </div>
            </div>

            <div className="bg-slate-950 p-3.5 flex items-center gap-2">
              <Globe className="w-4 h-4 text-cyan-400 shrink-0" />
              <div>
                <div className="text-[10px] text-slate-500 uppercase">Domen Obro'si</div>
                <div className="font-semibold text-slate-200">{result.domainReputation}</div>
              </div>
            </div>

            <div className="bg-slate-950 p-3.5 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <div>
                <div className="text-[10px] text-slate-500 uppercase">Typosquatting</div>
                <div className="font-semibold text-slate-200">
                  {result.riskScore >= 50 ? 'Ehtimol bor' : 'Topilmadi'}
                </div>
              </div>
            </div>

            <div className="bg-slate-950 p-3.5 flex items-center gap-2">
              <ExternalLink className="w-4 h-4 text-purple-400 shrink-0" />
              <div>
                <div className="text-[10px] text-slate-500 uppercase">Tizim Qarori</div>
                <div className="font-semibold text-slate-200">
                  {result.riskLevel === 'HIGH' ? 'BLOKLASH' : result.riskLevel === 'MEDIUM' ? 'HUSHQADAM' : 'ISHLATISH MUMKIN'}
                </div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="p-6 space-y-6">
            {/* Signals */}
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                URL Xavfsizlik Signallari:
              </h4>
              <div className="space-y-2">
                {result.signals.map((sig, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                    <span className="text-amber-400 font-bold">●</span>
                    <span className="text-slate-200">{sig}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Explanation */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2">
                Nima uchun xavfli? (Tahlil xulosasi):
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                {result.explanation}
              </p>
            </div>

            {/* Recommendations */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-blue-950/30 to-cyan-950/30 border border-blue-800/40">
              <h4 className="text-xs font-bold text-cyan-300 uppercase tracking-wider mb-2">
                Tavsiya etilgan xavfsizlik choralari:
              </h4>
              <ul className="space-y-1.5">
                {result.recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-200">
                    <span className="text-cyan-400">✓</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800">
              <span className="text-[11px] text-slate-500 font-mono break-all">{result.url}</span>
              <button
                onClick={copyUrl}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Nusxalandi" : "URL nusxalash"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
