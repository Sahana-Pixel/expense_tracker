import React, { useState, useEffect } from 'react';
import { useApp, CATEGORIES } from '../context/AppContext';
import { X, Plus, Edit3, IndianRupee } from 'lucide-react';

export default function TransactionModal({ isOpen, onClose, editId }) {
  const { transactions, addTransaction, updateTransaction } = useApp();

  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Other');
  const [type, setType] = useState('spent'); // 'spent' (Expense) or 'added' (Income)
  const [date, setDate] = useState('');
  
  const [errors, setErrors] = useState({});

  // Reset or pre-fill form fields when modal opens/closes or editId changes
  useEffect(() => {
    if (isOpen) {
      if (editId) {
        const item = transactions.find((t) => t.id === editId);
        if (item) {
          setDescription(item.description);
          setAmount(item.amount.toString());
          setCategory(item.category);
          setType(item.type);
          setDate(item.date);
        }
      } else {
        // Reset to default
        setDescription('');
        setAmount('');
        setCategory('Other');
        setType('spent');
        setDate(new Date().toISOString().split('T')[0]); // Default to today
      }
      setErrors({});
    }
  }, [isOpen, editId, transactions]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!description.trim()) {
      newErrors.description = 'Description is required';
    } else if (description.length > 50) {
      newErrors.description = 'Description must be under 50 characters';
    }

    if (!amount.trim()) {
      newErrors.amount = 'Amount is required';
    } else {
      const val = parseFloat(amount);
      if (isNaN(val)) {
        newErrors.amount = 'Amount must be a valid number';
      } else if (val <= 0) {
        newErrors.amount = 'Amount must be greater than zero';
      }
    }

    if (!date) {
      newErrors.date = 'Date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const data = {
      description: description.trim(),
      amount: parseFloat(amount),
      category,
      type,
      date
    };

    if (editId) {
      updateTransaction(editId, data);
    } else {
      addTransaction(data);
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 glass-panel shadow-2xl overflow-hidden animate-slide-up flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-white/2">
          <div className="flex items-center gap-2">
            {editId ? (
              <div className="flex items-center gap-2 text-indigo-400">
                <Edit3 size={20} />
                <h3 className="text-lg font-bold text-white">Edit Transaction</h3>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-emerald-400">
                <Plus size={20} />
                <h3 className="text-lg font-bold text-white">Add Transaction</h3>
              </div>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-6 flex-1 overflow-y-auto space-y-5">
          {/* Type Selector (Spent vs. Added) */}
          <div>
            <span className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Transaction Type
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setType('spent')}
                className={`py-3 px-4 font-semibold text-sm rounded-xl border transition-all cursor-pointer text-center ${
                  type === 'spent'
                    ? 'bg-rose-500/10 border-rose-500/40 text-rose-400 shadow-md shadow-rose-950/20'
                    : 'bg-white/2 border-white/5 hover:border-white/10 text-gray-400 hover:text-gray-200'
                }`}
              >
                Money Spent (Expense)
              </button>
              <button
                type="button"
                onClick={() => setType('added')}
                className={`py-3 px-4 font-semibold text-sm rounded-xl border transition-all cursor-pointer text-center ${
                  type === 'added'
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 shadow-md shadow-emerald-950/20'
                    : 'bg-white/2 border-white/5 hover:border-white/10 text-gray-400 hover:text-gray-200'
                }`}
              >
                Money Added (Income)
              </button>
            </div>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Description
            </label>
            <input
              id="description"
              type="text"
              placeholder="e.g. Grocery Shopping, Salary"
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description) setErrors((prev) => ({ ...prev, description: null }));
              }}
              className="w-full px-4 py-3 glass-input text-sm"
              autoComplete="off"
            />
            {errors.description && (
              <p className="mt-1.5 text-xs text-rose-400 font-medium">
                {errors.description}
              </p>
            )}
          </div>

          {/* Amount & Date Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Amount */}
            <div>
              <label htmlFor="amount" className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                Amount (₹)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <IndianRupee size={15} />
                </span>
                <input
                  id="amount"
                  type="number"
                  step="any"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    if (errors.amount) setErrors((prev) => ({ ...prev, amount: null }));
                  }}
                  className="w-full pl-9 pr-4 py-3 glass-input text-sm"
                />
              </div>
              {errors.amount && (
                <p className="mt-1.5 text-xs text-rose-400 font-medium">
                  {errors.amount}
                </p>
              )}
            </div>

            {/* Date */}
            <div>
              <label htmlFor="date" className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                Date
              </label>
              <input
                id="date"
                type="date"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  if (errors.date) setErrors((prev) => ({ ...prev, date: null }));
                }}
                className="w-full px-4 py-3 glass-input text-sm"
              />
              {errors.date && (
                <p className="mt-1.5 text-xs text-rose-400 font-medium">
                  {errors.date}
                </p>
              )}
            </div>
          </div>

          {/* Category Selector */}
          <div>
            <label htmlFor="category" className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Category
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 glass-input text-sm cursor-pointer select-none"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat} className="bg-slate-900 text-gray-200">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Submit Action */}
          <div className="flex gap-3 pt-3 border-t border-white/5">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 bg-white/5 hover:bg-white/10 text-gray-300 font-semibold rounded-xl border border-white/10 transition-all cursor-pointer text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`flex-1 py-3 px-4 text-white font-semibold rounded-xl transition-all shadow-lg text-sm cursor-pointer ${
                editId
                  ? 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/20'
                  : 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/20'
              }`}
            >
              {editId ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
