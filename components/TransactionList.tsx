
import React from 'react';
import { Transaction, TransactionType } from '../types';
import { CATEGORY_ICONS } from '../constants';
import { Trash2 } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

export const TransactionList: React.FC<TransactionListProps> = ({ transactions, onDelete }) => {
  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (transactions.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-300">
        <p className="text-gray-500">Aucune transaction pour le moment. Ajoute ta première dépense ou ton salaire !</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sortedTransactions.map((t) => (
        <div key={t.id} className="group flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 hover:shadow-md transition-all">
          <div className="flex items-center gap-4">
            <div className={`p-2 rounded-lg bg-gray-50 text-gray-600`}>
              {CATEGORY_ICONS[t.category]}
            </div>
            <div>
              <p className="font-semibold text-gray-800">{t.description}</p>
              <p className="text-xs text-gray-500">{t.category} • {new Date(t.date).toLocaleDateString('fr-FR')}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className={`font-bold ${t.type === TransactionType.INCOME ? 'text-green-600' : 'text-red-500'}`}>
              {t.type === TransactionType.INCOME ? '+' : '-'}{t.amount.toLocaleString('fr-FR')} €
            </span>
            <button 
              onClick={() => onDelete(t.id)}
              className="p-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
