import React from 'react';
import { useApp } from '../context/AppContext';
import { exportToCSV } from '../utils/csvExport';
import { 
  TrendingUp, 
  TrendingDown, 
  PiggyBank, 
  Wallet, 
  Plus, 
  Download, 
  RotateCcw,
  Hash
} from 'lucide-react';

export default function Dashboard({ onAddClick, onResetClick }) {
  const { 
    currentBalance, 
    totalIncome, 
    totalExpense, 
    savings, 
    transactions,
    initialBalance
  } = useApp();

  // Helper to format currency in Indian Rupees style (en-IN)
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Top Header Row with Title & Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400 tracking-tight">
            BalanceWise
          </h1>
          <p className="text-xs text-gray-400 font-medium">
            Personal Wealth & Transaction Insights
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Reset App */}
          <button
            onClick={onResetClick}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/5 bg-white/2 hover:bg-white/5 text-gray-300 hover:text-white transition-all text-xs font-semibold cursor-pointer"
            title="Reset all tracker data"
          >
            <RotateCcw size={14} />
            Reset Data
          </button>

          {/* Export CSV */}
          <button
            onClick={() => exportToCSV(transactions)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/5 bg-white/2 hover:bg-white/5 text-gray-300 hover:text-white transition-all text-xs font-semibold cursor-pointer"
            title="Export transactions as CSV sheet"
          >
            <Download size={14} />
            Export CSV
          </button>

          {/* Add Transaction Button */}
          <button
            onClick={onAddClick}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold shadow-lg shadow-indigo-600/10 hover:shadow-indigo-500/20 transition-all text-xs cursor-pointer"
          >
            <Plus size={15} />
            Add Transaction
          </button>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        
        {/* Card 1: Current Balance (Large/Emphasized) */}
        <div className="md:col-span-2 rounded-2xl glass-panel glass-panel-hover p-6 relative overflow-hidden flex flex-col justify-between min-h-[160px]">
          {/* Subtle Glowing Background Accent */}
          <div className="absolute -right-10 -top-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl animate-glow"></div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <Wallet size={18} />
              </div>
              <span className="text-sm font-semibold text-gray-300 uppercase tracking-wider">
                Current Balance
              </span>
            </div>
            
            {/* Number of Transactions & Initial Balance Display */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-md font-bold flex items-center gap-1">
                <Hash size={10} />
                {transactions.length} Txns
              </span>
            </div>
          </div>

          <div className="mt-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              {formatCurrency(currentBalance)}
            </h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[10px] text-gray-500 font-medium">
                Initial: {formatCurrency(initialBalance || 0)}
              </span>
            </div>
          </div>
        </div>

        {/* Card 2: Total Income */}
        <div className="rounded-2xl glass-panel glass-panel-hover p-6 relative overflow-hidden flex flex-col justify-between min-h-[160px]">
          <div className="absolute -right-10 -top-10 w-28 h-28 bg-emerald-500/10 rounded-full blur-3xl"></div>
          
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <TrendingUp size={18} />
            </div>
            <span className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
              Total Income
            </span>
          </div>

          <div className="mt-6">
            <h2 className="text-2xl font-extrabold text-emerald-400 tracking-tight">
              {formatCurrency(totalIncome)}
            </h2>
            <p className="text-[10px] text-gray-500 font-medium mt-1">
              Deposits & money added
            </p>
          </div>
        </div>

        {/* Card 3: Total Expense */}
        <div className="rounded-2xl glass-panel glass-panel-hover p-6 relative overflow-hidden flex flex-col justify-between min-h-[160px]">
          <div className="absolute -right-10 -top-10 w-28 h-28 bg-rose-500/10 rounded-full blur-3xl"></div>
          
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400">
              <TrendingDown size={18} />
            </div>
            <span className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
              Total Expenses
            </span>
          </div>

          <div className="mt-6">
            <h2 className="text-2xl font-extrabold text-rose-400 tracking-tight">
              {formatCurrency(totalExpense)}
            </h2>
            <p className="text-[10px] text-gray-500 font-medium mt-1">
              Withdrawals & money spent
            </p>
          </div>
        </div>

      </div>

      {/* Second Row: Savings & Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Savings metric card spans full width on smaller screens */}
        <div className="md:col-span-3 rounded-2xl glass-panel glass-panel-hover px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <PiggyBank size={18} />
            </div>
            <div>
              <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider block">
                Net Savings (Income - Expense)
              </span>
              <span className="text-xs text-gray-500">
                Overall savings rate based on transactions
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-left md:text-right">
              <span className={`text-xl font-bold ${savings >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {savings >= 0 ? '+' : ''}{formatCurrency(savings)}
              </span>
              {totalIncome > 0 && (
                <div className="text-[10px] text-gray-400 mt-0.5">
                  Saved {Math.max(0, Math.round((savings / totalIncome) * 100))}% of income
                </div>
              )}
            </div>

            {/* Savings Progress Bar */}
            {totalIncome > 0 && (
              <div className="w-32 bg-white/5 rounded-full h-2 overflow-hidden border border-white/5 hidden md:block">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    savings >= 0 ? 'bg-gradient-to-r from-emerald-500 to-teal-400' : 'bg-rose-500'
                  }`} 
                  style={{ width: `${Math.min(100, Math.max(0, (savings / totalIncome) * 100))}%` }}
                ></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
