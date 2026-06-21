import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Wallet, ArrowRight } from 'lucide-react';

export default function InitialBalanceModal() {
  const { initialBalance, setInitialBalance, addToast } = useApp();
  const [balance, setBalance] = useState('');
  const [error, setError] = useState('');

  // If initialBalance is already set (including 0), don't show the modal
  if (initialBalance !== null) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (balance.trim() === '') {
      setError('Please enter a starting balance.');
      return;
    }

    const numericVal = parseFloat(balance);
    if (isNaN(numericVal)) {
      setError('Please enter a valid numeric amount.');
      return;
    }

    if (numericVal < 0) {
      setError('Starting balance cannot be negative.');
      return;
    }

    setInitialBalance(numericVal);
    addToast(`Starting balance set to ₹${numericVal.toLocaleString('en-IN')}`, 'success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-md p-8 rounded-2xl border border-white/10 glass-panel shadow-2xl animate-slide-up">
        
        {/* Header Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-500/20 blur-xl rounded-full animate-glow"></div>
            <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-400 border border-white/15 text-white shadow-lg">
              <Wallet size={32} />
            </div>
          </div>
        </div>

        {/* Info Text */}
        <h2 className="text-2xl font-bold text-center text-white mb-2">
          Welcome to BalanceWise
        </h2>
        <p className="text-sm text-center text-gray-400 mb-6 leading-relaxed">
          Take control of your finances. Set up your starting balance to begin tracking your cash flow.
        </p>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="starting-balance" className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Starting Balance (INR)
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-medium text-gray-400">
                ₹
              </span>
              <input
                id="starting-balance"
                type="number"
                step="any"
                placeholder="e.g. 25000"
                value={balance}
                onChange={(e) => {
                  setBalance(e.target.value);
                  if (e.target.value.trim() !== '') setError('');
                }}
                className="w-full pl-10 pr-4 py-3.5 text-lg font-medium glass-input"
                autoFocus
              />
            </div>
            {error && (
              <p className="mt-2 text-xs font-medium text-rose-400 flex items-center gap-1 animate-fade-in">
                <span>⚠️</span> {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-indigo-600/20 hover:shadow-indigo-500/30 flex items-center justify-center gap-2 group cursor-pointer"
          >
            Get Started
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </div>
    </div>
  );
}
