
import React, { useState, useEffect, useMemo } from 'react';
import { Transaction, TransactionType, BudgetSummary, Category, UserProfile } from './types';
import { StatCard } from './components/StatCard';
import { TransactionList } from './components/TransactionList';
import { AddTransactionModal } from './components/AddTransactionModal';
import { AdminPanel } from './components/AdminPanel';
import { getBudgetAdvice } from './services/geminiService';
import { 
  Wallet, 
  ArrowUpCircle, 
  ArrowDownCircle, 
  Sparkles, 
  Plus,
  PieChart as PieChartIcon,
  LayoutDashboard,
  Zap,
  ExternalLink,
  Settings,
  Grid
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { CATEGORY_COLORS } from './constants';

type View = 'dashboard' | 'admin';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [advice, setAdvice] = useState<string>('');
  const [isLoadingAdvice, setIsLoadingAdvice] = useState(false);
  
  const [profile, setProfile] = useState<UserProfile>({
    name: 'Étudiant Alternant',
    email: 'admin@alternance.fr',
    companyName: 'Non renseignée',
    schoolName: 'Non renseignée',
    isPremium: true,
    customIncomeCategories: [],
    customExpenseCategories: []
  });

  // Load from local storage
  useEffect(() => {
    const savedTransactions = localStorage.getItem('alternance_budget_data');
    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions));
    }
    const savedProfile = localStorage.getItem('alternance_user_profile');
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      // Ensure arrays exist for backward compatibility
      setProfile({
        ...parsed,
        customIncomeCategories: parsed.customIncomeCategories || [],
        customExpenseCategories: parsed.customExpenseCategories || []
      });
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('alternance_budget_data', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('alternance_user_profile', JSON.stringify(profile));
  }, [profile]);

  const summary = useMemo<BudgetSummary>(() => {
    const totalIncome = transactions
      .filter(t => t.type === TransactionType.INCOME)
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = transactions
      .filter(t => t.type === TransactionType.EXPENSE)
      .reduce((sum, t) => sum + t.amount, 0);
    return {
      totalIncome,
      totalExpenses,
      balance: totalIncome - totalExpenses
    };
  }, [transactions]);

  const chartData = useMemo(() => {
    const expensesByCategory = transactions
      .filter(t => t.type === TransactionType.EXPENSE)
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {} as Record<string, number>);

    return Object.entries(expensesByCategory).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  const handleAddTransaction = (newTransaction: Transaction) => {
    setTransactions(prev => [...prev, newTransaction]);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const handleUpdateProfile = (newProfile: UserProfile) => {
    setProfile(newProfile);
    alert("Profil mis à jour !");
  };

  const generateAdvice = async () => {
    if (transactions.length === 0) return;
    setIsLoadingAdvice(true);
    try {
      const res = await getBudgetAdvice(transactions, summary);
      setAdvice(res);
    } catch (error) {
      console.error(error);
      setAdvice("Oups, l'IA est un peu fatiguée. Réessaye plus tard !");
    } finally {
      setIsLoadingAdvice(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24 lg:pb-8 text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 leading-none">AlternanceBudget</h1>
              <p className="text-[10px] text-slate-400 font-medium uppercase mt-0.5 tracking-wider hidden sm:block">Espace {profile.name}</p>
            </div>
          </div>
          
          <nav className="flex items-center gap-1 sm:gap-4 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setCurrentView('dashboard')}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-bold transition-all ${currentView === 'dashboard' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
            >
              <Grid className="w-4 h-4" />
              <span className="hidden sm:inline">Tableau de bord</span>
            </button>
            <button
              onClick={() => setCurrentView('admin')}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-bold transition-all ${currentView === 'admin' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Admin / Profil</span>
            </button>
          </nav>

          <button 
            onClick={() => setIsModalOpen(true)}
            className="hidden sm:flex bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl items-center gap-2 font-semibold transition-all shadow-md shadow-blue-100"
          >
            <Plus className="w-5 h-5" />
            <span>Ajouter</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'admin' ? (
          <AdminPanel profile={profile} onSave={handleUpdateProfile} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
            {/* Left Column: Stats & Charts */}
            <div className="lg:col-span-2 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <StatCard 
                  title="Reste à vivre" 
                  value={`${summary.balance.toLocaleString('fr-FR')} €`} 
                  icon={<LayoutDashboard />} 
                  color="bg-blue-500" 
                />
                <StatCard 
                  title="Revenus" 
                  value={`${summary.totalIncome.toLocaleString('fr-FR')} €`} 
                  icon={<ArrowUpCircle />} 
                  color="bg-green-500" 
                />
                <StatCard 
                  title="Dépenses" 
                  value={`${summary.totalExpenses.toLocaleString('fr-FR')} €`} 
                  icon={<ArrowDownCircle />} 
                  color="bg-red-500" 
                />
              </div>

              {/* AI Advisor Card */}
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-3xl shadow-xl text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <Sparkles className="w-32 h-32" />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="bg-white/10 p-2 rounded-lg">
                      <Sparkles className="w-5 h-5 text-blue-400" />
                    </div>
                    <h2 className="text-xl font-bold">Conseiller IA Alternance</h2>
                  </div>
                  
                  {advice ? (
                    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 mb-6 text-sm leading-relaxed border border-white/10 prose prose-invert max-w-none">
                      <div dangerouslySetInnerHTML={{ __html: advice.replace(/\n/g, '<br/>') }} />
                    </div>
                  ) : (
                    <p className="mb-6 text-slate-400 max-w-lg">
                      Salut <span className="text-white font-bold">{profile.name.split(' ')[0]}</span> ! Laisse notre IA analyser tes finances chez <span className="text-indigo-400 italic">{profile.companyName}</span> pour optimiser ton budget.
                    </p>
                  )}

                  <button 
                    onClick={generateAdvice}
                    disabled={isLoadingAdvice || transactions.length === 0}
                    className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-500 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-900/20"
                  >
                    {isLoadingAdvice ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Analyse...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        {advice ? 'Recalculer les conseils' : 'Analyse mon budget'}
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Charts Section */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <PieChartIcon className="w-5 h-5 text-blue-500" />
                  Où va ton argent ?
                </h2>
                <div className="h-[300px] w-full">
                  {chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={chartData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[entry.name] || '#3B82F6'} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value: number) => [`${value.toLocaleString()} €`, 'Montant']}
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-slate-400 italic">
                      Ajoute des dépenses pour voir la répartition
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Transactions & Premium */}
            <div className="lg:col-span-1 space-y-6">
              {/* Premium Subscription Card (Only if not premium or just for promo) */}
              {!profile.isPremium && (
                <div className="bg-gradient-to-tr from-amber-50 to-orange-50 border border-orange-100 p-6 rounded-2xl shadow-sm relative overflow-hidden group">
                  <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                    <Zap className="w-24 h-24 text-orange-600 fill-orange-600" />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-orange-600 text-white text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider">Premium</span>
                    </div>
                    <h3 className="text-lg font-bold text-orange-900 mb-1">Abonnement Premium</h3>
                    <p className="text-sm text-orange-800/70 mb-4 font-medium">
                      Optimise ton budget comme un pro pour seulement <span className="text-orange-950 font-bold">2€ TTC / mois</span>.
                    </p>
                    <a 
                      href="https://digixperte.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-md shadow-orange-200"
                    >
                      S'abonner maintenant
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              )}

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 min-h-[400px]">
                <h2 className="text-lg font-bold mb-6 flex items-center justify-between">
                  Historique
                  <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-full uppercase tracking-tighter">
                    {transactions.length} ops
                  </span>
                </h2>
                <TransactionList 
                  transactions={transactions} 
                  onDelete={handleDeleteTransaction} 
                />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Floating Action Button (Mobile) */}
      <div className="fixed bottom-6 right-6 lg:hidden z-50">
        <button 
          onClick={() => setIsModalOpen(true)}
          className="w-16 h-16 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all ring-4 ring-white"
        >
          <Plus className="w-8 h-8" />
        </button>
      </div>

      <AddTransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={handleAddTransaction}
        customIncomeCategories={profile.customIncomeCategories}
        customExpenseCategories={profile.customExpenseCategories}
      />
    </div>
  );
};

export default App;
