import React, { useState } from 'react';
import { 
  MessageSquareWarning, 
  AlertTriangle, 
  ShieldAlert, 
  ShieldCheck, 
  CheckCircle2, 
  Copy, 
  Sparkles, 
  Zap, 
  Send, 
  RotateCcw,
  Languages,
  Check
} from 'lucide-react';
import { PhishingResult, ScanHistoryEntry } from '../types';

interface PhishingAnalyzerProps {
  onSaveScan: (scan: ScanHistoryEntry) => void;
  onUpdateScore: (delta: number) => void;
}

const PRESET_MESSAGES = [
  {
    title: "💰 Telegram 5 000 000 so'm yutuq",
    context: "telegram",
    text: "Tabriklaymiz! Siz 5 000 000 so'm yutdingiz. Pulni olish uchun havolaga kiring va kartangizni tasdiqlang: http://payme-yutuq-uz.click/bonus"
  },
  {
    title: "🚨 Bank hisob bloklanishi (Tahdid)",
    context: "sms",
    text: "Sizning bankingizdan xabar! Hisobingiz shubhali harakatlar sababli bloklandi. 15 daqiqa ichida tasdiqlash uchun: http://bank-blok-tasdiq.xyz"
  },
  {
    title: "👶 Telegram soxta ovoz berish",
    context: "telegram",
    text: "Assalomu alaykum! Iltimos, jiyanim bolalar rasmlar tanlovida qatnashyapti. 1 soniya ajratib ovoz berib yuboring: https://telegram-vote-konkurs.online"
  },
  {
    title: "🇺🇿 Davlat moddiy yordami (Kirillcha)",
    context: "sms",
    text: "Президент фармонига кўра ҳар бир оилага 1 200 000 сўм моддий ёрдам ажратилди. Пулингизни олиш учун карта маълумотларингизни киритинг: http://moddiy-yordam-portal.buzz"
  },
  {
    title: "✅ Xavfsiz xabar (Oddiy suhbat)",
    context: "sms",
    text: "Salom, bugun dars soat 14:00 da boshlanadi. Konspektlaringizni olib kelishni unutmang."
  }
];

export const PhishingAnalyzer: React.FC<PhishingAnalyzerProps> = ({ onSaveScan, onUpdateScore }) => {
  const [text, setText] = useState('');
  const [context, setContext] = useState<'sms' | 'telegram' | 'email' | 'web'>('telegram');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PhishingResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (textToScan = text) => {
    if (!textToScan.trim()) {
      setError("Iltimos, tahlil qilish uchun xabar matnini kiriting!");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/analyze/phishing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToScan, context }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Server javob bermadi');
      }

      const data: PhishingResult = await response.json();
      setResult(data);

      // Save to scan history
      const historyEntry: ScanHistoryEntry = {
        id: 'scan-' + Date.now(),
        type: 'phishing',
        timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        title: textToScan.slice(0, 40) + '...',
        riskLevel: data.riskLevel,
        riskScore: data.riskScore,
        summary: data.category
      };
      onSaveScan(historyEntry);

      // Rewarding cyber awareness
      if (data.riskLevel === 'HIGH') {
        onUpdateScore(2); // Spotted a high risk threat!
      }
    } catch (err: any) {
      setError(err.message || 'Xatolik yuz berdi');
    } finally {
      setLoading(false);
    }
  };

  const loadPreset = (preset: typeof PRESET_MESSAGES[0]) => {
    setText(preset.text);
    setContext(preset.context as any);
    handleAnalyze(preset.text);
  };

  const copyReport = () => {
    if (!result) return;
    const report = `[UZ-CYBER AI XAVFSIZLIK HISOBOTI]
Xavf darajasi: ${result.riskLevel} (${result.riskScore}/100)
Kategoriya: ${result.category}
Aniqlangan belgilar:
${result.indicators.map(i => '- ' + i).join('\n')}

Tushuntirish:
${result.explanation}

Tavsiyalar:
${result.recommendations.map(r => '- ' + r).join('\n')}`;

    navigator.clipboard.writeText(report);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-cyan-950/40 border border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-semibold text-sm mb-1">
            <MessageSquareWarning className="w-4 h-4" />
            <span>1-MODUL: PHISHING & SOSIAL MUHANDISLIK TAHLILI</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Matn va SMS Firibgarlik Detektori
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-2xl">
            Telegram xabari, SMS, email yoki shubhali murojaatlarni kiriting. Tizim o'zbek tilidagi yashirin tuzoqlarni, pul talablarini va akkaunt o'g'irlash harakatlarini soniyada fosh qiladi.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-xs text-cyan-300 font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            Lotin & Kirill tahlili
          </span>
        </div>
      </div>

      {/* Preset Buttons for Quick Testing */}
      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          Tezkor sinov namunalari (Bir marta bosish bilan tekshiring):
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {PRESET_MESSAGES.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => loadPreset(preset)}
              className="text-left p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800/90 border border-slate-800/80 hover:border-cyan-500/40 text-xs text-slate-300 transition-all flex items-center justify-between group"
            >
              <span className="font-medium truncate">{preset.title}</span>
              <span className="text-[10px] text-cyan-400 group-hover:translate-x-0.5 transition-transform">Sinash →</span>
            </button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-medium">Xabar manbasi:</span>
            <div className="inline-flex rounded-lg bg-slate-950 p-1 border border-slate-800 text-xs">
              {(['telegram', 'sms', 'email', 'web'] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setContext(c)}
                  className={`px-2.5 py-1 rounded-md capitalize transition-colors ${
                    context === c ? 'bg-cyan-500/20 text-cyan-300 font-medium' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {c === 'web' ? 'Sayt matni' : c.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {text && (
            <button
              onClick={() => { setText(''); setResult(null); }}
              className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Tozalash
            </button>
          )}
        </div>

        <div className="relative">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Masalan: 'Tabriklaymiz! Siz 5 000 000 so'm yutdingiz. Pulni olish uchun havolaga kiring...' yoki 'Hisobingiz bloklandi...'"
            rows={4}
            className="w-full p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 text-sm resize-none font-mono"
          />
          <div className="absolute bottom-3 right-3 flex items-center gap-2 text-[11px] text-slate-500">
            <Languages className="w-3.5 h-3.5" />
            <span>{text.length} belgi</span>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex justify-end">
          <button
            onClick={() => handleAnalyze()}
            disabled={loading || !text.trim()}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-semibold text-sm transition-all shadow-lg shadow-cyan-500/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                <span>AI Risk Tahlil qilinmoqda...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Xavfsizlikni Tekshirish</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Analysis Result Card */}
      {result && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden shadow-2xl transition-all">
          {/* Top Banner based on Risk */}
          <div className={`p-5 border-b ${
            result.riskLevel === 'HIGH'
              ? 'bg-rose-950/40 border-rose-800/60'
              : result.riskLevel === 'MEDIUM'
              ? 'bg-amber-950/40 border-amber-800/60'
              : 'bg-emerald-950/40 border-emerald-800/60'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl ${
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
                      Xavf Darajasi: {result.riskLevel === 'HIGH' ? 'YUQORI (QIZIL)' : result.riskLevel === 'MEDIUM' ? "O'RTA (SARIQ)" : 'PAST (XAVFSIZ)'}
                    </span>
                    {result.aiPowered && (
                      <span className="text-[10px] bg-cyan-950 text-cyan-300 border border-cyan-800 px-2 py-0.5 rounded flex items-center gap-1 font-mono">
                        <Sparkles className="w-3 h-3" /> Gemini AI Engine
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-white mt-1">
                    {result.category}
                  </h3>
                </div>
              </div>

              {/* Risk Gauge Metric */}
              <div className="flex items-center gap-3 bg-slate-950/80 px-4 py-2.5 rounded-xl border border-slate-800">
                <div className="text-right">
                  <div className="text-[11px] text-slate-400 font-medium">Kiber Xavf Ko'rsatkichi</div>
                  <div className={`text-xl font-black ${
                    result.riskScore >= 70 ? 'text-rose-400' : result.riskScore >= 40 ? 'text-amber-400' : 'text-emerald-400'
                  }`}>
                    {result.riskScore}%
                  </div>
                </div>
                <div className="w-12 h-12 relative flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-slate-800"
                      strokeWidth="3.5"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className={
                        result.riskScore >= 70 ? 'text-rose-500' : result.riskScore >= 40 ? 'text-amber-500' : 'text-emerald-500'
                      }
                      strokeDasharray={`${result.riskScore}, 100`}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Details Content */}
          <div className="p-6 space-y-6">
            {/* Indicators */}
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-cyan-400" />
                Aniqlangan Xavfli Belgilar va Signal:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {result.indicators.map((ind, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950 border border-slate-800/80 text-xs">
                    <span className="text-rose-400 mt-0.5 font-bold">⚠️</span>
                    <span className="text-slate-200">{ind}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Psychological Tricks */}
            {result.psychologicalTricks && result.psychologicalTricks.length > 0 && (
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Qo'llanilgan Psixologik Manipulyatsiyalar:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {result.psychologicalTricks.map((trick, i) => (
                    <span key={i} className="px-3 py-1 rounded-lg bg-purple-950/60 border border-purple-800/60 text-purple-300 text-xs font-medium">
                      🧠 {trick}
                    </span>
                  ))}
                  {result.scriptType && (
                    <span className="px-3 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-medium">
                      Yozuv: {result.scriptType === 'cyrillic' ? 'Kirillcha' : result.scriptType === 'latin' ? 'Lotincha' : 'Aralash'}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Deep Explanation */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2">
                Nima uchun xavfli? (AI Xulosasi):
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                {result.explanation}
              </p>
            </div>

            {/* Recommendations */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-950/30 to-blue-950/30 border border-cyan-800/40">
              <h4 className="text-xs font-bold text-cyan-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                Qanday himoyalanish kerak? (Tavsiyalar):
              </h4>
              <ul className="space-y-2">
                {result.recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-200">
                    <span className="text-cyan-400 font-bold">✓</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-800">
              <span className="text-[11px] text-slate-500">UZ-CYBER AI Risk Engine tomonidan sertifikatlangan</span>
              <button
                onClick={copyReport}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Nusxa olindi!" : "Hisobotdan nusxa olish"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
