
import { GoogleGenAI } from "@google/genai";
import { Transaction, BudgetSummary } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getBudgetAdvice = async (transactions: Transaction[], summary: BudgetSummary): Promise<string> => {
  const model = ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `
      En tant que conseiller financier spécialisé pour les étudiants en alternance en France, analyse ce budget :
      
      Revenus totaux : ${summary.totalIncome}€
      Dépenses totales : ${summary.totalExpenses}€
      Reste à vivre : ${summary.balance}€
      
      Détails des transactions récentes :
      ${transactions.slice(0, 10).map(t => `- ${t.date}: ${t.description} (${t.category}) : ${t.type === 'INCOME' ? '+' : '-'}${t.amount}€`).join('\n')}
      
      Donne-moi 3 conseils concrets pour optimiser mon budget d'alternant (pense à la prime d'activité, aux aides au logement, à l'épargne de précaution, et aux réductions étudiantes). 
      Sois encourageant, concis et utilise le tutoiement. Formate en Markdown avec des emojis.
    `,
  });

  const response = await model;
  return response.text || "Désolé, je n'ai pas pu générer de conseils pour le moment.";
};
