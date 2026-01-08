
import React from 'react';
import { 
  Wallet, 
  Home, 
  ShoppingBag, 
  Coffee, 
  Bus, 
  BookOpen, 
  CreditCard, 
  PlusCircle, 
  TrendingUp, 
  TrendingDown, 
  Zap 
} from 'lucide-react';
import { Category } from './types';

export const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  [Category.SALARY]: <Wallet className="w-5 h-5" />,
  [Category.APL]: <Home className="w-5 h-5" />,
  [Category.BONUS]: <TrendingUp className="w-5 h-5" />,
  [Category.OTHER_INCOME]: <PlusCircle className="w-5 h-5" />,
  [Category.RENT]: <Home className="w-5 h-5" />,
  [Category.FOOD]: <ShoppingBag className="w-5 h-5" />,
  [Category.LEISURE]: <Coffee className="w-5 h-5" />,
  [Category.TRANSPORT]: <Bus className="w-5 h-5" />,
  [Category.EDUCATION]: <BookOpen className="w-5 h-5" />,
  [Category.SUBSCRIPTIONS]: <CreditCard className="w-5 h-5" />,
  [Category.OTHER_EXPENSE]: <TrendingDown className="w-5 h-5" />,
};

export const CATEGORY_COLORS: Record<string, string> = {
  [Category.SALARY]: '#10B981',
  [Category.APL]: '#3B82F6',
  [Category.BONUS]: '#8B5CF6',
  [Category.OTHER_INCOME]: '#6B7280',
  [Category.RENT]: '#EF4444',
  [Category.FOOD]: '#F59E0B',
  [Category.LEISURE]: '#EC4899',
  [Category.TRANSPORT]: '#06B6D4',
  [Category.EDUCATION]: '#10B981',
  [Category.SUBSCRIPTIONS]: '#6366F1',
  [Category.OTHER_EXPENSE]: '#9CA3AF',
};
