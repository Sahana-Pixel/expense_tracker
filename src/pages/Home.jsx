import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Dashboard from '../components/Dashboard';
import TransactionList from '../components/TransactionList';
import TransactionModal from '../components/TransactionModal';
import InitialBalanceModal from '../components/InitialBalanceModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import ResetConfirmModal from '../components/ResetConfirmModal';
import ToastContainer from '../components/Toast';

export default function Home() {
  const { transactions, deleteTransaction, resetAllData } = useApp();

  // Transaction Modal state
  const [isTxModalOpen, setIsTxModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);

  // Delete Modal state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Reset Modal state
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);

  // Handlers for Transaction Add/Edit
  const handleAddClick = () => {
    setEditId(null);
    setIsTxModalOpen(true);
  };

  const handleEditClick = (id) => {
    setEditId(id);
    setIsTxModalOpen(true);
  };

  // Handlers for Delete
  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deleteId) {
      deleteTransaction(deleteId);
      setDeleteId(null);
    }
  };

  // Handlers for Reset
  const handleResetClick = () => {
    setIsResetModalOpen(true);
  };

  const handleConfirmReset = () => {
    resetAllData();
  };

  // Get description for transaction being deleted
  const getDeleteDescription = () => {
    if (!deleteId) return '';
    const item = transactions.find((t) => t.id === deleteId);
    return item ? item.description : '';
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      {/* App Container */}
      <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
        
        {/* Onboarding Trigger Modal */}
        <InitialBalanceModal />

        {/* Action Notifications Container */}
        <ToastContainer />

        {/* Dashboard Dashboard Panel */}
        <Dashboard 
          onAddClick={handleAddClick} 
          onResetClick={handleResetClick} 
        />

        {/* Transaction History & Lists */}
        <TransactionList 
          onEditClick={handleEditClick} 
          onDeleteClick={handleDeleteClick} 
        />

        {/* Footer Brand */}
        <footer className="text-center text-[10px] text-gray-500 font-medium pt-8 border-t border-white/5">
          BalanceWise Tracker &copy; {new Date().getFullYear()} • Clean & Secure Local Storage
        </footer>

        {/* Dialogs & Overlays */}
        <TransactionModal
          isOpen={isTxModalOpen}
          onClose={() => setIsTxModalOpen(false)}
          editId={editId}
        />

        <DeleteConfirmModal
          isOpen={isDeleteModalOpen}
          onClose={() => {
            setIsDeleteModalOpen(false);
            setDeleteId(null);
          }}
          onConfirm={handleConfirmDelete}
          description={getDeleteDescription()}
        />

        <ResetConfirmModal
          isOpen={isResetModalOpen}
          onClose={() => setIsResetModalOpen(false)}
          onConfirm={handleConfirmReset}
        />
        
      </div>
    </div>
  );
}
