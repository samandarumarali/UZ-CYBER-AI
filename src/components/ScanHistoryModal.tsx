import React from 'react';
import { 
  X, 
  History, 
  Trash2, 
  ShieldAlert, 
  ShieldCheck, 
  AlertTriangle,
  Download
} from 'lucide-react';
import { ScanHistoryEntry } from '../types';

interface ScanHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: ScanHistoryEntry[];
  onClearHistory: () => void;
}

export const ScanHistoryModal: React.FC<ScanHistoryModalProps> = ({
  isOpen,
  onClose,
  history,
  onClearHistory,
}) => {
  if (!isOpen) return null;

  const exportHistory = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(history, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `uz-cyber-history-${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-white">Tekshiruvlar Tarixi & Loglar</h3>
            <span className="text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full font-mono">
              {history.length} ta
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {history.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">
              Hali tekshiruvlar amalga oshirilmadi.
            </div>
          ) : (
            history.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`p-2 rounded-lg ${
                    item.riskLevel === 'HIGH'
                      ? 'bg-rose-500/20 text-rose-400'
                      : item.riskLevel === 'MEDIUM'
                      ? 'bg-amber-500/20 text-amber-400'
                      : 'bg-emerald-500/20 text-emerald-400'
                  }`}>
                    {item.riskLevel === 'HIGH' ? (
                      <ShieldAlert className="w-4 h-4" />
                    ) : item.riskLevel === 'MEDIUM' ? (
                      <AlertTriangle className="w-4 h-4" />
                    ) : (
                      <ShieldCheck className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-200 uppercase tracking-wider text-[10px] bg-slate-800 px-1.5 py-0.2 rounded font-mono">
                        {item.type}
                      </span>
                      <span className="text-slate-500 text-[10px]">{item.timestamp}</span>
                    </div>
                    <div className="font-medium text-slate-300 truncate mt-0.5">
                      {item.title}
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className={`font-bold font-mono ${
                    item.riskScore >= 60 ? 'text-rose-400' : item.riskScore >= 30 ? 'text-amber-400' : 'text-emerald-400'
                  }`}>
                    {item.riskScore}%
                  </div>
                  <div className="text-[10px] text-slate-500 uppercase">{item.riskLevel}</div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {history.length > 0 && (
          <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between">
            <button
              onClick={exportHistory}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs hover:bg-slate-700 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Eksport (JSON)</span>
            </button>

            <button
              onClick={onClearHistory}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-rose-400 text-xs hover:bg-rose-950/30 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Tarixni tozalash</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
