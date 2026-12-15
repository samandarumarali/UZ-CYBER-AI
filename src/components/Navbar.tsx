import React from 'react';
import { 
  ShieldCheck, 
  MessageSquareWarning, 
  Link2, 
  Code2, 
  Smartphone, 
  GraduationCap, 
  UserCheck, 
  Bot, 
  History,
  Activity
} from 'lucide-react';
import { ModuleTab } from '../types';

interface NavbarProps {
  currentTab: ModuleTab;
  onSelectTab: (tab: ModuleTab) => void;
  overallScore: number;
  onOpenHistory: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  overallScore,
  onOpenHistory,
}) => {
  const navItems = [
    { id: 'phishing', label: 'Phishing Tahlili', icon: MessageSquareWarning, badge: 'Asosiy' },
    { id: 'link', label: 'Havola Skaneri', icon: Link2 },
    { id: 'code', label: 'Kod Auditi', icon: Code2, badge: 'Dev' },
    { id: 'apk', label: 'Android APK', icon: Smartphone, badge: 'Mobil' },
    { id: 'academy', label: 'Kiber Akademiya', icon: GraduationCap },
    { id: 'profile', label: 'Kiber Profil', icon: UserCheck },
    { id: 'assistant', label: 'AI Maslahatchi', icon: Bot, badge: 'AI' },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10';
    if (score >= 60) return 'text-cyan-400 border-cyan-500/40 bg-cyan-500/10';
    if (score >= 40) return 'text-amber-400 border-amber-500/40 bg-amber-500/10';
    return 'text-rose-400 border-rose-500/40 bg-rose-500/10';
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onSelectTab('phishing')}>
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 p-0.5 shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-cyan-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400 bg-clip-text text-transparent">
                  UZ-CYBER AI
                </span>
                <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-cyan-950/80 text-cyan-300 border border-cyan-800/60 uppercase">
                  O'zbekiston
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-none">Aqlli Kiber Himoya Tizimi</p>
            </div>
          </div>

          {/* Quick Stats & History */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Live Threat Engine Status */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-[11px] text-slate-400">Risk Engine: <strong className="text-slate-200">Faol</strong></span>
            </div>

            {/* Overall Score Pill */}
            <button
              onClick={() => onSelectTab('profile')}
              title="Shaxsiy Kiber Xavfsizlik Profili"
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all hover:scale-105 ${getScoreColor(overallScore)}`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Ball: {overallScore}/100</span>
            </button>

            {/* History Button */}
            <button
              onClick={onOpenHistory}
              title="Tekshiruvlar Tarixi"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
            >
              <History className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <nav className="flex space-x-1 overflow-x-auto py-2 border-t border-slate-800/60 scrollbar-none">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id as ModuleTab)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 shadow-sm shadow-cyan-500/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`text-[9px] px-1.5 py-0.2 rounded font-semibold uppercase ${
                      isActive
                        ? 'bg-cyan-400 text-slate-950'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
