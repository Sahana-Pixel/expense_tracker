import React from 'react';
import { RefreshCw, X, AlertOctagon } from 'lucide-react';

export default function ResetConfirmModal({ isOpen, onClose, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-sm p-6 rounded-2xl border border-red-500/20 glass-panel shadow-2xl animate-slide-up">
        {/* Close Button */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
            <AlertOctagon size={22} />
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Info */}
        <h3 className="text-lg font-bold text-white mb-2">Reset App Data?</h3>
        <p className="text-sm text-gray-400 mb-6 leading-relaxed">
          This will <span className="text-red-400 font-semibold">permanently erase</span> your starting balance, transactions, and settings. You will be sent back to the onboarding screens.
        </p>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 px-4 bg-white/5 hover:bg-white/10 text-gray-300 font-medium rounded-xl border border-white/10 transition-all cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="flex-1 py-2.5 px-4 bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white font-medium rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-red-700/15 cursor-pointer"
          >
            <RefreshCw size={16} />
            Reset Data
          </button>
        </div>
      </div>
    </div>
  );
}
