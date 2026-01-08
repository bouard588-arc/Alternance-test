
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { User, Building2, GraduationCap, CreditCard, Lock, Save, Zap, ExternalLink, Plus, Trash2, Tag } from 'lucide-react';

interface AdminPanelProps {
  profile: UserProfile;
  onSave: (profile: UserProfile) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ profile, onSave }) => {
  const [formData, setFormData] = useState<UserProfile>(profile);
  const [password, setPassword] = useState('********');
  const [newCatName, setNewCatName] = useState('');
  const [newCatType, setNewCatType] = useState<'income' | 'expense'>('expense');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const addCustomCategory = () => {
    if (!newCatName.trim()) return;
    
    if (newCatType === 'income') {
      if (formData.customIncomeCategories.includes(newCatName.trim())) return;
      setFormData({
        ...formData,
        customIncomeCategories: [...formData.customIncomeCategories, newCatName.trim()]
      });
    } else {
      if (formData.customExpenseCategories.includes(newCatName.trim())) return;
      setFormData({
        ...formData,
        customExpenseCategories: [...formData.customExpenseCategories, newCatName.trim()]
      });
    }
    setNewCatName('');
  };

  const removeCustomCategory = (name: string, type: 'income' | 'expense') => {
    if (type === 'income') {
      setFormData({
        ...formData,
        customIncomeCategories: formData.customIncomeCategories.filter(c => c !== name)
      });
    } else {
      setFormData({
        ...formData,
        customExpenseCategories: formData.customExpenseCategories.filter(c => c !== name)
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8 border-b border-slate-100 bg-slate-50/50">
          <h2 className="text-2xl font-bold flex items-center gap-3 text-slate-800">
            <User className="w-6 h-6 text-blue-600" />
            Paramètres du Compte Admin
          </h2>
          <p className="text-slate-500 mt-1">Gère tes informations personnelles et tes détails d'alternance.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          {/* Section: Identité */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <User className="w-4 h-4" /> Nom complet
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <Lock className="w-4 h-4" /> Mot de passe
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-slate-50"
              />
            </div>
          </div>

          {/* Section: Alternance & École */}
          <div className="pt-6 border-t border-slate-100">
            <h3 className="text-lg font-bold mb-4 text-slate-800 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-indigo-600" />
              Détails de l'Alternance
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  Entreprise
                </label>
                <input
                  type="text"
                  placeholder="Ex: Google, EDF, Startup..."
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" /> École / CFA
                </label>
                <input
                  type="text"
                  placeholder="Ex: HEC, EPITECH, CFA des métiers..."
                  value={formData.schoolName}
                  onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>
            </div>
          </div>

          {/* Section: Catégories Personnalisées */}
          <div className="pt-6 border-t border-slate-100">
            <h3 className="text-lg font-bold mb-4 text-slate-800 flex items-center gap-2">
              <Tag className="w-5 h-5 text-emerald-600" />
              Mes Catégories Personnalisées
            </h3>
            
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 mb-6">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Nouvelle catégorie..."
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  className="flex-1 px-4 py-2 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <select
                  value={newCatType}
                  onChange={(e) => setNewCatType(e.target.value as 'income' | 'expense')}
                  className="px-4 py-2 rounded-xl border border-slate-200 outline-none bg-white font-medium text-slate-700"
                >
                  <option value="expense">Dépense</option>
                  <option value="income">Revenu</option>
                </select>
                <button
                  type="button"
                  onClick={addCustomCategory}
                  className="bg-emerald-600 text-white px-4 py-2 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all"
                >
                  <Plus className="w-4 h-4" /> Ajouter
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Revenus personnalisés</h4>
                <div className="space-y-2">
                  {formData.customIncomeCategories.length === 0 ? (
                    <p className="text-sm text-slate-400 italic">Aucune catégorie personnalisée</p>
                  ) : (
                    formData.customIncomeCategories.map(cat => (
                      <div key={cat} className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-xl group">
                        <span className="text-sm font-medium text-slate-700">{cat}</span>
                        <button
                          type="button"
                          onClick={() => removeCustomCategory(cat, 'income')}
                          className="text-slate-300 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Dépenses personnalisées</h4>
                <div className="space-y-2">
                  {formData.customExpenseCategories.length === 0 ? (
                    <p className="text-sm text-slate-400 italic">Aucune catégorie personnalisée</p>
                  ) : (
                    formData.customExpenseCategories.map(cat => (
                      <div key={cat} className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-xl group">
                        <span className="text-sm font-medium text-slate-700">{cat}</span>
                        <button
                          type="button"
                          onClick={() => removeCustomCategory(cat, 'expense')}
                          className="text-slate-300 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
          >
            <Save className="w-5 h-5" />
            Enregistrer les modifications
          </button>
        </form>
      </div>

      {/* Section: Facturation & Abonnement */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-3 text-slate-800">
              <CreditCard className="w-6 h-6 text-orange-500" />
              Facturation & Abonnement
            </h2>
            <p className="text-slate-500 mt-1">Gère tes paiements et ton statut premium.</p>
          </div>
          <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${profile.isPremium ? 'bg-orange-100 text-orange-700' : 'bg-slate-100 text-slate-500'}`}>
            {profile.isPremium ? 'Membre Premium' : 'Plan Gratuit'}
          </div>
        </div>

        <div className="p-8">
          <div className="bg-slate-50 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="bg-orange-100 p-4 rounded-2xl">
                <Zap className="w-8 h-8 text-orange-600 fill-orange-600" />
              </div>
              <div>
                <p className="font-bold text-slate-800">AlternanceBudget Pro</p>
                <p className="text-sm text-slate-500">2,00€ TTC / mois • Accès illimité à l'IA</p>
              </div>
            </div>
            
            <a 
              href="https://digixperte.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm"
            >
              Gérer sur digixperte.com
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
