import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from 'lucide-react';

export default function ToastContainer() {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        // Style parameters based on toast type
        let bgStyle = 'bg-[#111827]/80 border-indigo-500/30';
        let textStyle = 'text-indigo-400';
        let Icon = Info;

        if (toast.type === 'success') {
          bgStyle = 'bg-emerald-950/80 border-emerald-500/30';
          textStyle = 'text-emerald-400';
          Icon = CheckCircle2;
        } else if (toast.type === 'warning') {
          bgStyle = 'bg-rose-950/80 border-rose-500/30';
          textStyle = 'text-rose-400';
          Icon = AlertTriangle;
        } else if (toast.type === 'info') {
          bgStyle = 'bg-blue-950/80 border-blue-500/30';
          textStyle = 'text-blue-400';
          Icon = Info;
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border backdrop-blur-lg shadow-2xl glass-panel animate-slide-up ${bgStyle}`}
          >
            <div className={`mt-0.5 shrink-0 ${textStyle}`}>
              <Icon size={20} />
            </div>
            <div className="flex-1 text-sm text-gray-200 font-medium">
              {toast.message}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="shrink-0 text-gray-400 hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
