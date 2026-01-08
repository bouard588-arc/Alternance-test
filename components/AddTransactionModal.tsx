
import React, { useState } from 'react';
import { Category, TransactionType, Transaction } from '../types';
import { X } from 'lucide-react';

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (transaction: Transaction) => void;
  customIncomeCategories: string[];
  customExpenseCategories: string[];
}

export const AddTransactionModal: React.FC<AddTransactionModalProps> = ({ 
  isOpen, 
  onClose, 
  onAdd,
  customIncomeCategories,
  customExpenseCategories
}) => {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [category, setCategory] = useState<string>(Category.FOOD);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !description) return;

    const newTransaction: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      amount: parseFloat(amount),
      description,
      type,
      category,
      date: new Date().toISOString().split('T')[0],
    };

    onAdd(newTransaction);
    onClose();
    // Reset form
    setAmount('');
    setDescription('');
  };

  const defaultIncomeCategories = [Category.SALARY, Category.APL, Category.BONUS, Category.OTHER_INCOME];
  const defaultExpenseCategories = [Category.RENT, Category.FOOD, Category.LEISURE, Category.TRANSPORT, Category.EDUCATION, Category.SUBSCRIPTIONS, Category.OTHER_EXPENSE];

  const incomeCategoriesList = [...defaultIncomeCategories, ...customIncomeCategories];
  const expenseCategoriesList = [...defaultExpenseCategories, ...customExpenseCategories];

  const currentCategories = type === TransactionType.INCOME ? incomeCategoriesList : expenseCategoriesList;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <h2 className="text-xl font-bold text-gray-800">Ajouter une opération</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="flex p-1 bg-gray-100 rounded-xl">
            <button
              type="button"
              onClick={() => { setType(TransactionType.EXPENSE); setCategory(Category.FOOD); }}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${type === TransactionType.EXPENSE ? 'bg-white shadow-sm text-red-600' : 'text-gray-500'}`}
            >
              Dépense
            </button>
            <button
              type="button"
              onClick={() => { setType(TransactionType.INCOME); setCategory(Category.SALARY); }}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${type === TransactionType.INCOME ? 'bg-white shadow-sm text-green-600' : 'text-gray-500'}`}
            >
              Revenu
            </button>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Montant (€)</label>
            <input
              type="number"
              required
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none text-xl font-bold"
              placeholder="0.00"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
            <input
              type="text"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Ex: Courses Lidl, Loyer, etc."
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Catégorie</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none appearance-none bg-white"
            >
              {currentCategories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors shadow-lg shadow-gray-200 mt-4"
          >
            Confirmer
          </button>
        </form>
      </div>
    </div>
  );
};
