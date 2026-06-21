import React, { createContext, useContext, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Create context
const AppContext = createContext();

// Categories
export const CATEGORIES = [
  'Food',
  'Shopping',
  'Travel',
  'Fuel',
  'Entertainment',
  'Bills',
  'Health',
  'Education',
  'Other'
];

export const AppProvider = ({ children }) => {
  // Local storage state
  const [initialBalance, setInitialBalance] = useLocalStorage('tracker_initial_balance', null);
  const [transactions, setTransactions] = useLocalStorage('tracker_transactions', []);
  
  // Toasts state (non-persisted, in-memory)
  const [toasts, setToasts] = useState([]);

  // Toast Helpers
  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts((prevToasts) => [...prevToasts, { id, message, type }]);
    
    // Auto-remove toast after 3.5 seconds
    setTimeout(() => {
      removeToast(id);
    }, 3500);
  };

  const removeToast = (id) => {
    setToasts((prevToasts) => prevToasts.filter((t) => t.id !== id));
  };

  // Transaction Actions
  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now().toString(),
      amount: parseFloat(transaction.amount),
      date: transaction.date || new Date().toISOString().split('T')[0]
    };
    setTransactions((prev) => [newTransaction, ...prev]);
    addToast(`Transaction "${newTransaction.description}" added successfully!`, 'success');
  };

  const updateTransaction = (id, updatedFields) => {
    setTransactions((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const updated = {
            ...t,
            ...updatedFields,
            amount: parseFloat(updatedFields.amount)
          };
          addToast(`Transaction "${updated.description}" updated!`, 'info');
          return updated;
        }
        return t;
      })
    );
  };

  const deleteTransaction = (id) => {
    const transaction = transactions.find((t) => t.id === id);
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    if (transaction) {
      addToast(`Transaction "${transaction.description}" deleted.`, 'warning');
    }
  };

  const resetAllData = () => {
    setInitialBalance(null);
    setTransactions([]);
    addToast('All data has been reset successfully.', 'info');
  };

  // Dashboard Metrics Calculation
  const totalIncome = transactions
    .filter((t) => t.type === 'added')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'spent')
    .reduce((sum, t) => sum + t.amount, 0);

  // Current Balance = Initial Balance + Total Income - Total Expense
  const parsedInitialBalance = initialBalance !== null ? parseFloat(initialBalance) : 0;
  const currentBalance = parsedInitialBalance + totalIncome - totalExpense;

  // Savings = Total Income - Total Expense (We'll also display it in the dashboard)
  const savings = totalIncome - totalExpense;

  return (
    <AppContext.Provider
      value={{
        initialBalance,
        setInitialBalance,
        transactions,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        resetAllData,
        currentBalance,
        totalIncome,
        totalExpense,
        savings,
        toasts,
        addToast,
        removeToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
