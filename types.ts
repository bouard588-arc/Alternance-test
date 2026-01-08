
export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE'
}

export enum Category {
  // Incomes
  SALARY = 'Salaire',
  APL = 'CAF / APL',
  BONUS = 'Prime d\'activité',
  OTHER_INCOME = 'Autre Revenu',
  
  // Expenses
  RENT = 'Loyer',
  FOOD = 'Courses',
  LEISURE = 'Loisirs',
  TRANSPORT = 'Transport',
  EDUCATION = 'École / Fournitures',
  SUBSCRIPTIONS = 'Abonnements',
  OTHER_EXPENSE = 'Autre Dépense'
}

export interface Transaction {
  id: string;
  amount: number;
  description: string;
  category: string; // Changé de Category enum à string pour accepter les catégories personnalisées
  type: TransactionType;
  date: string;
}

export interface BudgetSummary {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
}

export interface UserProfile {
  name: string;
  email: string;
  companyName: string;
  schoolName: string;
  isPremium: boolean;
  subscriptionDate?: string;
  customIncomeCategories: string[];
  customExpenseCategories: string[];
}
