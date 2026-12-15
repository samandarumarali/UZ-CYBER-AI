import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { PhishingAnalyzer } from './components/PhishingAnalyzer';
import { LinkScanner } from './components/LinkScanner';
import { CodeSecurityScanner } from './components/CodeSecurityScanner';
import { AndroidScanner } from './components/AndroidScanner';
import { CyberAcademy } from './components/CyberAcademy';
import { CyberProfile } from './components/CyberProfile';
import { AssistantChat } from './components/AssistantChat';
import { ScanHistoryModal } from './components/ScanHistoryModal';
import { ModuleTab, UserCyberProfile, ScanHistoryEntry } from './types';
import { ShieldCheck, Heart } from 'lucide-react';

const DEFAULT_PROFILE: UserCyberProfile = {
  phishingAwareness: 78,
  passwordSecurity: 64,
  privacyAwareness: 85,
  linkSafety: 71,
  socialEngineering: 59,
  overallScore: 71,
  completedLessons: ['lesson-1'],
  badges: ['badge-phishing-hunter']
};

export default function App() {
  const [currentTab, setCurrentTab] = useState<ModuleTab>('phishing');
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Load profile from localStorage or default
  const [profile, setProfile] = useState<UserCyberProfile>(() => {
    try {
      const saved = localStorage.getItem('uz_cyber_profile');
      return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  // Load history from localStorage
  const [history, setHistory] = useState<ScanHistoryEntry[]>(() => {
    try {
      const saved = localStorage.getItem('uz_cyber_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('uz_cyber_profile', JSON.stringify(profile));
    } catch (e) {
      console.warn('LocalStorage save error:', e);
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem('uz_cyber_history', JSON.stringify(history));
    } catch (e) {
      console.warn('LocalStorage history error:', e);
    }
  }, [history]);

  const handleSaveScan = (entry: ScanHistoryEntry) => {
    setHistory(prev => [entry, ...prev.slice(0, 49)]); // Keep last 50 scans
  };

  const handleUpdateScore = (delta: number) => {
    setProfile(prev => {
      const newScore = Math.min(100, Math.max(10, prev.overallScore + delta));
      return {
        ...prev,
        overallScore: newScore,
        phishingAwareness: Math.min(100, prev.phishingAwareness + (delta > 0 ? 1 : 0))
      };
    });
  };

  const handleCompleteLesson = (lessonId: string, badgeId: string) => {
    setProfile(prev => {
      const nextCompleted = prev.completedLessons.includes(lessonId)
        ? prev.completedLessons
        : [...prev.completedLessons, lessonId];

      const nextBadges = prev.badges.includes(badgeId)
        ? prev.badges
        : [...prev.badges, badgeId];

      // Recalculate scores based on lesson category
      let phishing = prev.phishingAwareness;
      let pass = prev.passwordSecurity;
      let social = prev.socialEngineering;
      let link = prev.linkSafety;
      let privacy = prev.privacyAwareness;

      if (lessonId === 'lesson-1') phishing = Math.min(100, phishing + 8);
      if (lessonId === 'lesson-2') pass = Math.min(100, pass + 10);
      if (lessonId === 'lesson-3') social = Math.min(100, social + 8);
      if (lessonId === 'lesson-4') link = Math.min(100, link + 8);
      if (lessonId === 'lesson-5') privacy = Math.min(100, privacy + 8);
      if (lessonId === 'lesson-6') social = Math.min(100, social + 10);

      const overall = Math.round((phishing + pass + social + link + privacy) / 5);

      return {
        ...prev,
        completedLessons: nextCompleted,
        badges: nextBadges,
        phishingAwareness: phishing,
        passwordSecurity: pass,
        socialEngineering: social,
        linkSafety: link,
        privacyAwareness: privacy,
        overallScore: overall
      };
    });
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem('uz_cyber_history');
    } catch {}
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col cyber-grid">
      {/* Navigation */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        overallScore={profile.overallScore}
        onOpenHistory={() => setIsHistoryOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {currentTab === 'phishing' && (
          <PhishingAnalyzer
            onSaveScan={handleSaveScan}
            onUpdateScore={handleUpdateScore}
          />
        )}

        {currentTab === 'link' && (
          <LinkScanner
            onSaveScan={handleSaveScan}
            onUpdateScore={handleUpdateScore}
          />
        )}

        {currentTab === 'code' && (
          <CodeSecurityScanner
            onSaveScan={handleSaveScan}
            onUpdateScore={handleUpdateScore}
          />
        )}

        {currentTab === 'apk' && (
          <AndroidScanner
            onSaveScan={handleSaveScan}
            onUpdateScore={handleUpdateScore}
          />
        )}

        {currentTab === 'academy' && (
          <CyberAcademy
            completedLessons={profile.completedLessons}
            badges={profile.badges}
            onCompleteLesson={handleCompleteLesson}
          />
        )}

        {currentTab === 'profile' && (
          <CyberProfile
            profile={profile}
            onNavigateTab={setCurrentTab}
          />
        )}

        {currentTab === 'assistant' && (
          <AssistantChat />
        )}
      </main>

      {/* History Modal */}
      <ScanHistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onClearHistory={handleClearHistory}
      />

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950/90 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>UZ-CYBER AI — O'zbekiston Milliy Kiber Himoya va Ta'lim Platformasi</span>
          </div>
          <div className="flex items-center gap-1 text-[11px]">
            <span>Diplom & Startap darajasidagi mudofaa tizimi</span>
            <span className="mx-1">•</span>
            <span>v2.4 Production</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
