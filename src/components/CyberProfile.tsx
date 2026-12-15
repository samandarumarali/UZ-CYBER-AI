import React, { useState } from 'react';
import { 
  UserCheck, 
  ShieldCheck, 
  AlertTriangle, 
  Lock, 
  Eye, 
  EyeOff, 
  Sparkles, 
  Award, 
  ArrowRight,
  KeyRound,
  RefreshCw
} from 'lucide-react';
import { UserCyberProfile, ModuleTab } from '../types';
import { ACADEMY_LESSONS } from '../data/academyData';

interface CyberProfileProps {
  profile: UserCyberProfile;
  onNavigateTab: (tab: ModuleTab) => void;
}

export const CyberProfile: React.FC<CyberProfileProps> = ({ profile, onNavigateTab }) => {
  const [testPassword, setTestPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Password Strength Evaluation Heuristics
  const evaluatePassword = (pass: string) => {
    if (!pass) return { score: 0, crackTime: '0 soniya', feedback: "Parolni kiriting", level: "Bo'sh" };

    let score = 0;
    const length = pass.length;
    const hasLower = /[a-z]/.test(pass);
    const hasUpper = /[A-Z]/.test(pass);
    const hasDigit = /[0-9]/.test(pass);
    const hasSpecial = /[^a-zA-Z0-9]/.test(pass);

    if (length >= 8) score += 20;
    if (length >= 12) score += 25;
    if (length >= 16) score += 15;
    if (hasLower && hasUpper) score += 15;
    if (hasDigit) score += 10;
    if (hasSpecial) score += 15;

    // Penalty for common patterns
    if (/^(123456|password|admin|qwerty|111111|uzbekistan)/i.test(pass)) {
      score = 5;
    }

    score = Math.min(score, 100);

    let crackTime = "1 soniyada";
    let level = "O'ta zaif";
    if (score >= 90) {
      crackTime = "4 500 000 yil";
      level = "Buzilmas (O'ta kuchli)";
    } else if (score >= 70) {
      crackTime = "12 yil";
      level = "Kuchli";
    } else if (score >= 45) {
      crackTime = "3 soat";
      level = "O'rtacha";
    } else if (score >= 25) {
      crackTime = "2 daqiqa";
      level = "Zaif";
    }

    return { score, crackTime, level };
  };

  const passStats = evaluatePassword(testPassword);

  // Find lowest category for personalized recommendation
  const categories = [
    { key: 'phishingAwareness', label: 'Phishing awareness (Fishingdan himoya)', value: profile.phishingAwareness, lessonId: 'lesson-1' },
    { key: 'passwordSecurity', label: 'Password security (Parollar xavfsizligi)', value: profile.passwordSecurity, lessonId: 'lesson-2' },
    { key: 'linkSafety', label: 'Link safety (Havolalar xavfsizligi)', value: profile.linkSafety, lessonId: 'lesson-4' },
    { key: 'socialEngineering', label: 'Social engineering (Ijtimoiy muhandislik)', value: profile.socialEngineering, lessonId: 'lesson-6' },
    { key: 'privacyAwareness', label: 'Privacy awareness (Shaxsiy ma\'lumotlar)', value: profile.privacyAwareness, lessonId: 'lesson-5' },
  ];

  const lowestCategory = [...categories].sort((a, b) => a.value - b.value)[0];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-cyan-950/40 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-semibold text-sm mb-1">
            <UserCheck className="w-4 h-4" />
            <span>6-MODUL: SHAXSIY KIBER XAVFSIZLIK PROFILI</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Cyber Risk Score & Shaxsiy Himoya Indeksi
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-2xl">
            Tizim sizning test natijalaringiz va tekshiruvlaringiz asosida umumiy kiber-himoya darajangizni baholaydi va zaif nuqtalaringizni kuchaytirish bo'yicha shaxsiy tavsiyalar beradi.
          </p>
        </div>

        {/* Global Security Level Card */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 shrink-0 text-center min-w-[200px]">
          <div className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">Overall Security Level</div>
          <div className="text-3xl font-black text-cyan-400 my-1 font-mono">
            {profile.overallScore} <span className="text-sm text-slate-500 font-normal">/ 100</span>
          </div>
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
            {profile.overallScore >= 80 ? 'Kiber Mutaxassis 🛡️' : profile.overallScore >= 60 ? 'Kiber Himoyachi ⚡' : 'Hushyorlik Talab ⚠️'}
          </span>
        </div>
      </div>

      {/* Cyber Profile Breakdown (As specified in prompt) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Metric Bars */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              YOUR CYBER PROFILE
            </h3>
            <span className="text-xs text-slate-400 font-mono">Real-vaqt ko'rsatkichlari</span>
          </div>

          <div className="space-y-4">
            {categories.map((cat) => (
              <div key={cat.key} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-300">{cat.label}</span>
                  <span className={`font-mono font-bold ${
                    cat.value >= 75 ? 'text-emerald-400' : cat.value >= 60 ? 'text-cyan-400' : 'text-amber-400'
                  }`}>
                    {cat.value}%
                  </span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      cat.value >= 75
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                        : cat.value >= 60
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-400'
                        : 'bg-gradient-to-r from-amber-500 to-rose-400'
                    }`}
                    style={{ width: `${cat.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* AI Tailored Recommendation Box */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-amber-950/30 to-purple-950/30 border border-amber-500/40 space-y-2 mt-4">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> AI Shaxsiy Tavsiyasi:
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              “Sizda eng ko'p rivojlantirilishi kerak bo'lgan yo'nalish — <strong className="text-amber-300">{lowestCategory.label}</strong> ({lowestCategory.value}%).”
            </p>
            <button
              onClick={() => onNavigateTab('academy')}
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 cursor-pointer"
            >
              <span>Ushbu yo'nalish bo'yicha darsni o'tish</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right Column: Badges & Password Strength Tester */}
        <div className="lg:col-span-5 space-y-6">
          {/* Earned Badges */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                Qo'lga Kiritilgan Nishonlar ({profile.badges.length}/6)
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {ACADEMY_LESSONS.map((l) => {
                const isEarned = profile.badges.includes(l.badge.id);
                return (
                  <div
                    key={l.badge.id}
                    title={l.badge.name + ": " + l.badge.description}
                    className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center justify-center ${
                      isEarned
                        ? 'bg-amber-950/20 border-amber-500/40 text-amber-300'
                        : 'bg-slate-950/50 border-slate-800/80 text-slate-600 grayscale'
                    }`}
                  >
                    <span className="text-2xl mb-1">{l.badge.icon}</span>
                    <span className="text-[10px] font-bold truncate max-w-[80px]">
                      {l.badge.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Password Strength Tester */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-wider">
              <KeyRound className="w-4 h-4 text-cyan-400" />
              Parol Mustahkamligi & Entropiya Skaneri
            </div>

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={testPassword}
                onChange={(e) => setTestPassword(e.target.value)}
                placeholder="Parolingizni kiriting..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 font-mono"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-3 flex items-center text-slate-500 hover:text-slate-300"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {testPassword && (
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Holat: <strong className="text-slate-200">{passStats.level}</strong></span>
                  <span className="text-cyan-400 font-bold font-mono">{passStats.score}%</span>
                </div>

                <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                  <div
                    className={`h-full rounded-full transition-all ${
                      passStats.score >= 70 ? 'bg-emerald-500' : passStats.score >= 40 ? 'bg-amber-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${passStats.score}%` }}
                  />
                </div>

                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-slate-300 flex items-center justify-between">
                  <span>Hakerlar buzishi uchun taxminiy vaqt:</span>
                  <strong className="text-cyan-400 font-mono">{passStats.crackTime}</strong>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
