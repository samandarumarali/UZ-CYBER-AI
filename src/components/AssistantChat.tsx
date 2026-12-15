import React, { useState } from 'react';
import { 
  Bot, 
  Send, 
  User, 
  Sparkles, 
  ShieldCheck, 
  RotateCcw,
  Zap
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  time: string;
}

const FAQS = [
  "Telegramda 'Ovoz bering' xabariga kirsam nima bo'ladi?",
  "Plastik kartamdan pul o'g'irlanmasligi uchun nima qilay?",
  "Telegramda 2FA (ikki bosqichli tasdiqlash) qanday yoqiladi?",
  "Android telefonimda virus borligini qanday bilaman?"
];

export const AssistantChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      role: 'assistant',
      text: "Assalomu alaykum! Men UZ-CYBER AI kiberxavfsizlik shaxsiy maslahatchisiman. Sizga Telegram xavfsizligi, firibgarliklardan saqlanish, bank kartalari himoyasi yoki Android sozlamalari bo'yicha qanday yordam bera olaman?",
      time: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (userQuestion = input) => {
    if (!userQuestion.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      role: 'user',
      text: userQuestion,
      time: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/assistant/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: userQuestion,
          history: messages.slice(-5)
        }),
      });

      const data = await response.json();
      const botMsg: ChatMessage = {
        id: 'bot-' + Date.now(),
        role: 'assistant',
        text: data.answer || "Kechirasiz, ma'lumot topilmadi.",
        time: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      const errorMsg: ChatMessage = {
        id: 'bot-err-' + Date.now(),
        role: 'assistant',
        text: "Kechirasiz, tizim bilan aloqada xatolik yuz berdi. Iltimos qayta urinib ko'ring.",
        time: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-cyan-950/40 border border-slate-800">
        <div className="flex items-center gap-2 text-cyan-400 font-semibold text-sm mb-1">
          <Bot className="w-4 h-4" />
          <span>7-MODUL: KIBER XAVFSIZLIK SHAXSIY MASLAHATCHISI</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          UZ-CYBER AI Konsultant & Savol-Javob
        </h2>
        <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-2xl">
          Har qanday shubhali holat bo'yicha maslahat oling. Tizim sizga zudlik bilan nima qilish kerakligini va qaysi tugmalarni bosmaslik lozimligini o'zbek tilida tushuntirib beradi.
        </p>
      </div>

      {/* Suggested Questions */}
      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          Ko'p so'raladigan savollar:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {FAQS.map((q, i) => (
            <button
              key={i}
              onClick={() => handleSend(q)}
              className="p-2.5 text-left rounded-xl bg-slate-900/80 hover:bg-slate-800/90 border border-slate-800 text-xs text-slate-300 transition-all flex items-center justify-between group"
            >
              <span>{q}</span>
              <span className="text-cyan-400 text-[10px] group-hover:translate-x-0.5 transition-transform">So'rash →</span>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Container */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 flex flex-col h-[520px]">
        {/* Messages List */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex items-start gap-3 ${
                m.role === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                m.role === 'user' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-cyan-400 border border-cyan-800/50'
              }`}>
                {m.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                m.role === 'user'
                  ? 'bg-cyan-600 text-slate-950 font-medium'
                  : 'bg-slate-950 border border-slate-800/90 text-slate-200 whitespace-pre-line'
              }`}>
                {m.text}
                <div className={`text-[10px] mt-1.5 text-right ${
                  m.role === 'user' ? 'text-cyan-900 font-semibold' : 'text-slate-500'
                }`}>
                  {m.time}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-slate-800 text-cyan-400 border border-cyan-800/50 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 text-xs text-slate-400 flex items-center gap-2">
                <div className="w-3 h-3 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                <span>AI maslahatchi javob yozmoqda...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/60 rounded-b-2xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Kiberxavfsizlik bo'yicha savolingizni yozing..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 text-xs sm:text-sm"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-semibold transition-all disabled:opacity-40 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
