import React, { useState } from 'react';
import { 
  GraduationCap, 
  Award, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  BookOpen, 
  Clock, 
  HelpCircle,
  Sparkles,
  RotateCcw
} from 'lucide-react';
import { ACADEMY_LESSONS } from '../data/academyData';
import { AcademyLesson } from '../types';

interface CyberAcademyProps {
  completedLessons: string[];
  badges: string[];
  onCompleteLesson: (lessonId: string, badgeId: string) => void;
}

export const CyberAcademy: React.FC<CyberAcademyProps> = ({
  completedLessons,
  badges,
  onCompleteLesson,
}) => {
  const [activeLessonId, setActiveLessonId] = useState<string>(ACADEMY_LESSONS[0].id);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);

  const currentLesson: AcademyLesson = ACADEMY_LESSONS.find(l => l.id === activeLessonId) || ACADEMY_LESSONS[0];
  const isLessonCompleted = completedLessons.includes(currentLesson.id);

  const handleSelectOption = (optId: string) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(optId);
  };

  const handleSubmitQuiz = () => {
    if (!selectedOption) return;
    setIsAnswerSubmitted(true);

    if (selectedOption === currentLesson.quiz.correctOptionId) {
      onCompleteLesson(currentLesson.id, currentLesson.badge.id);
    }
  };

  const handleSelectLesson = (lesson: AcademyLesson) => {
    setActiveLessonId(lesson.id);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
  };

  const progressPercentage = Math.round((completedLessons.length / ACADEMY_LESSONS.length) * 100);

  return (
    <div className="space-y-6">
      {/* Academy Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-sky-950/40 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sky-400 font-semibold text-sm mb-1">
            <GraduationCap className="w-4 h-4" />
            <span>5-MODUL: KIBER XAVFSIZLIK TA'LIM PLATFORMASI</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            UZ-CYBER Akademiya & Interaktiv Testlar
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-2xl">
            Kiberxavfsizlik oddiy nazariya emas, kundalik hayotdagi himoya qalqonidir. O'zbekistondagi real voqealar asosidagi 6 ta modulni o'rganing, testlarni topshiring va sertifikatlangan nishonlarni qo'lga kiriting.
          </p>
        </div>

        {/* Progress Tracker */}
        <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 shrink-0 min-w-[200px]">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-slate-400 font-medium">Akademiya rivoji:</span>
            <span className="text-sky-400 font-bold">{completedLessons.length}/{ACADEMY_LESSONS.length} dars</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-sky-500 to-cyan-400 h-2.5 rounded-full transition-all duration-500" 
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <p className="text-[10px] text-slate-500 mt-1.5 text-right font-mono">{progressPercentage}% o'zlashtirildi</p>
        </div>
      </div>

      {/* Main Grid: Lessons List + Active Lesson View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar Lessons Navigation */}
        <div className="lg:col-span-4 space-y-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2">
            <BookOpen className="w-3.5 h-3.5 text-sky-400" />
            Darslar Mundarijasi
          </h3>

          <div className="space-y-2">
            {ACADEMY_LESSONS.map((lesson, idx) => {
              const isActive = lesson.id === currentLesson.id;
              const isCompleted = completedLessons.includes(lesson.id);

              return (
                <button
                  key={lesson.id}
                  onClick={() => handleSelectLesson(lesson)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 ${
                    isActive
                      ? 'bg-sky-950/40 border-sky-500/60 shadow-lg shadow-sky-500/10'
                      : isCompleted
                      ? 'bg-slate-900/90 border-emerald-800/40 hover:border-slate-700'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span className="text-xl shrink-0 mt-0.5">{lesson.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] text-slate-500 font-mono">DARS {idx + 1}</span>
                      {isCompleted && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800/40">
                          <CheckCircle2 className="w-3 h-3" /> Bajarildi
                        </span>
                      )}
                    </div>
                    <h4 className={`text-xs font-bold truncate mt-0.5 ${isActive ? 'text-sky-300' : 'text-slate-200'}`}>
                      {lesson.title.replace(/^\d+-dars:\s*/, '')}
                    </h4>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-1">
                      <Clock className="w-3 h-3" />
                      <span>{lesson.duration}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Lesson Content & Interactive Quiz */}
        <div className="lg:col-span-8 space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
            {/* Lesson Header */}
            <div className="pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2 text-xs text-sky-400 font-medium mb-1">
                <span>{currentLesson.icon}</span>
                <span>{currentLesson.duration} darslik</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                {currentLesson.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                {currentLesson.content.intro}
              </p>
            </div>

            {/* Lesson Sections */}
            <div className="space-y-4">
              {currentLesson.content.sections.map((section, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-2">
                  <h4 className="text-sm font-bold text-sky-300">
                    {section.heading}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 whitespace-pre-line leading-relaxed">
                    {section.body}
                  </p>
                  {section.example && (
                    <div className="mt-2 p-3 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-amber-300">
                      <span className="text-slate-400 block text-[10px] uppercase font-sans mb-1 font-semibold">Hayotiy misol:</span>
                      {section.example}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Golden Rules */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-sky-950/40 to-blue-950/40 border border-sky-800/40">
              <h4 className="text-xs font-bold text-sky-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-sky-400" />
                Bilishingiz shart bo'lgan oltin qoidalar:
              </h4>
              <ul className="space-y-1.5">
                {currentLesson.content.goldenRules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-200">
                    <span className="text-sky-400 font-bold shrink-0">🛡️</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Quiz Area */}
            <div className="pt-4 border-t border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-amber-400" />
                  Dars Yakuniy Testi:
                </h3>
                {isLessonCompleted && (
                  <span className="text-xs text-emerald-400 flex items-center gap-1 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Muvaffaqiyatli topshirilgan!
                  </span>
                )}
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                <p className="text-sm font-medium text-slate-200">
                  {currentLesson.quiz.question}
                </p>

                {/* Options */}
                <div className="space-y-2">
                  {currentLesson.quiz.options.map((opt) => {
                    const isSelected = selectedOption === opt.id;
                    const isCorrect = opt.id === currentLesson.quiz.correctOptionId;

                    let optionStyle = 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-300';
                    if (isAnswerSubmitted) {
                      if (isCorrect) {
                        optionStyle = 'bg-emerald-950/60 border-emerald-500 text-emerald-200 font-medium';
                      } else if (isSelected && !isCorrect) {
                        optionStyle = 'bg-rose-950/60 border-rose-500 text-rose-200';
                      }
                    } else if (isSelected) {
                      optionStyle = 'bg-sky-950/60 border-sky-500 text-sky-200 font-medium';
                    }

                    return (
                      <button
                        key={opt.id}
                        disabled={isAnswerSubmitted}
                        onClick={() => handleSelectOption(opt.id)}
                        className={`w-full p-3 text-left rounded-xl border text-xs sm:text-sm transition-all flex items-start gap-3 ${optionStyle}`}
                      >
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-xs font-bold uppercase mt-0.5 ${
                          isSelected ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                        }`}>
                          {opt.id}
                        </span>
                        <span className="flex-1">{opt.text}</span>
                        {isAnswerSubmitted && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        )}
                        {isAnswerSubmitted && isSelected && !isCorrect && (
                          <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Submit / Retake Button */}
                <div className="flex items-center justify-between pt-2">
                  {!isAnswerSubmitted ? (
                    <button
                      onClick={handleSubmitQuiz}
                      disabled={!selectedOption}
                      className="px-5 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-slate-950 font-semibold text-xs transition-all disabled:opacity-40 cursor-pointer"
                    >
                      Javobni Tekshirish
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setSelectedOption(null);
                        setIsAnswerSubmitted(false);
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs hover:bg-slate-700"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Qayta topshirish
                    </button>
                  )}
                </div>

                {/* Explanation feedback */}
                {isAnswerSubmitted && (
                  <div className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                    selectedOption === currentLesson.quiz.correctOptionId
                      ? 'bg-emerald-950/40 border-emerald-800/60 text-emerald-300'
                      : 'bg-rose-950/40 border-rose-800/60 text-rose-300'
                  }`}>
                    {currentLesson.quiz.explanation}
                  </div>
                )}
              </div>
            </div>

            {/* Badge Unlocked Notification */}
            {badges.includes(currentLesson.badge.id) && (
              <div className="p-4 rounded-xl bg-gradient-to-r from-amber-950/30 to-yellow-950/30 border border-amber-500/40 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-2xl">
                  {currentLesson.badge.icon}
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-amber-400 font-bold text-xs uppercase tracking-wider">
                    <Award className="w-4 h-4" /> Qo'lga kiritilgan nishon:
                  </div>
                  <h4 className="text-sm font-bold text-white">{currentLesson.badge.name}</h4>
                  <p className="text-xs text-slate-400">{currentLesson.badge.description}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
