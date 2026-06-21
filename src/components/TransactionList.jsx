import React, { useState } from 'react';
import { useApp, CATEGORIES } from '../context/AppContext';
import { 
  Search, 
  Filter, 
  Calendar, 
  Trash2, 
  Edit, 
  Utensils, 
  ShoppingBag, 
  Plane, 
  Fuel, 
  Film, 
  CreditCard, 
  Activity, 
  GraduationCap, 
  Tag, 
  AlertCircle,
  IndianRupee
} from 'lucide-react';

// Map categories to Lucide Icons
const CATEGORY_ICONS = {
  Food: Utensils,
  Shopping: ShoppingBag,
  Travel: Plane,
  Fuel: Fuel,
  Entertainment: Film,
  Bills: CreditCard,
  Health: Activity,
  Education: GraduationCap,
  Other: Tag
};

// Map categories to color schemes
const CATEGORY_COLORS = {
  Food: 'bg-orange-500/10 border-orange-500/20 text-orange-400',
  Shopping: 'bg-purple-500/10 border-purple-500/20 text-purple-400',
  Travel: 'bg-sky-500/10 border-sky-500/20 text-sky-400',
  Fuel: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
  Entertainment: 'bg-pink-500/10 border-pink-500/20 text-pink-400',
  Bills: 'bg-rose-500/10 border-rose-500/20 text-rose-400',
  Health: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
  Education: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400',
  Other: 'bg-gray-500/10 border-gray-500/20 text-gray-400'
};

export default function TransactionList({ onEditClick, onDeleteClick }) {
  const { transactions } = useApp();
  
  // Filtering states
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All'); // 'All' | 'added' | 'spent'

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(amount);
  };

  // Filter transactions
  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch = t.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
    const matchesType = selectedType === 'All' || t.type === selectedType;
    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <div className="space-y-5">
      {/* List Toolbar (Filters and Search) */}
      <div className="p-5 rounded-2xl glass-panel space-y-4">
        <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">
          Transaction History
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Input */}
          <div className="relative md:col-span-5">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
              <Search size={16} />
            </span>
            <input
              type="text"
              placeholder="Search by description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 glass-input text-xs"
            />
          </div>

          {/* Category Filter */}
          <div className="relative md:col-span-3">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
              <Filter size={14} />
            </span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 glass-input text-xs cursor-pointer select-none appearance-none"
            >
              <option value="All" className="bg-slate-900 text-gray-200">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat} className="bg-slate-900 text-gray-200">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Type Filter Selector (Tabs) */}
          <div className="grid grid-cols-3 bg-white/2 border border-white/5 p-1 rounded-xl md:col-span-4 gap-1">
            {['All', 'added', 'spent'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`py-1.5 text-[11px] font-bold rounded-lg transition-all cursor-pointer text-center capitalize ${
                  selectedType === type
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/2'
                }`}
              >
                {type === 'added' ? 'Income' : type === 'spent' ? 'Expense' : 'All'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Transactions List Container */}
      <div className="space-y-3">
        {filteredTransactions.length === 0 ? (
          /* Empty State Illustration */
          <div className="p-12 text-center rounded-2xl glass-panel flex flex-col items-center justify-center border-dashed border-white/10">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/5 text-gray-400 flex items-center justify-center mb-4">
              <AlertCircle size={28} />
            </div>
            <h4 className="text-base font-semibold text-gray-200 mb-1">No transactions found</h4>
            <p className="text-xs text-gray-500 max-w-xs leading-relaxed">
              {transactions.length === 0 
                ? "Start adding your first income or expense transaction to populate the dashboard metrics."
                : "No transactions match your current search queries or selected filters."}
            </p>
          </div>
        ) : (
          /* List Items */
          filteredTransactions.map((t) => {
            const IconComponent = CATEGORY_ICONS[t.category] || Tag;
            const categoryBadgeStyles = CATEGORY_COLORS[t.category] || CATEGORY_COLORS.Other;
            const isIncome = t.type === 'added';

            return (
              <div
                key={t.id}
                className="p-4 rounded-xl glass-panel glass-panel-hover flex items-center justify-between gap-4 border border-white/5"
              >
                {/* Left Side Info */}
                <div className="flex items-center gap-3.5 min-w-0">
                  {/* Category Icon */}
                  <div className={`shrink-0 w-11 h-11 rounded-xl border flex items-center justify-center ${categoryBadgeStyles}`}>
                    <IconComponent size={20} />
                  </div>

                  {/* Description, Date & Category Tag */}
                  <div className="min-w-0">
                    <h4 className="text-sm font-semibold text-white truncate leading-snug">
                      {t.description}
                    </h4>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-1 text-[11px] text-gray-400">
                      <span className="flex items-center gap-1">
                        <Calendar size={11} />
                        {t.date}
                      </span>
                      <span className="text-gray-600 font-bold">•</span>
                      <span className={`px-2 py-0.5 border rounded-md font-medium text-[9px] uppercase tracking-wider ${categoryBadgeStyles}`}>
                        {t.category}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Side Actions & Amount */}
                <div className="flex items-center gap-4 shrink-0">
                  {/* Amount */}
                  <div className="text-right">
                    <span className={`text-sm font-bold block leading-none ${isIncome ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {isIncome ? '+' : '-'}{formatCurrency(t.amount)}
                    </span>
                    <span className="text-[10px] text-gray-500 font-medium mt-0.5 block capitalize">
                      {t.type === 'added' ? 'Income' : 'Expense'}
                    </span>
                  </div>

                  {/* Actions (Edit / Delete) */}
                  <div className="flex items-center gap-1.5 border-l border-white/5 pl-4">
                    <button
                      onClick={() => onEditClick(t.id)}
                      className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                      title="Edit transaction"
                    >
                      <Edit size={14} />
                    </button>
                    <button
                      onClick={() => onDeleteClick(t.id)}
                      className="p-2 rounded-lg text-gray-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                      title="Delete transaction"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
