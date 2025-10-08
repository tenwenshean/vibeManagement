// src/services/financialService.ts
import { transactionService } from './transactionService';
import { IncomeStatement } from '../types';

export const financialService = {
  // Generate income statement
  generateIncomeStatement: async (startDate: Date, endDate: Date): Promise<IncomeStatement> => {
    try {
      const transactions = await transactionService.getTransactionsByDateRange(startDate, endDate);
      
      const revenue = transactions
        .filter(t => t.type === 'sale')
        .reduce((sum, t) => sum + t.totalAmount, 0);
      
      const costOfGoodsSold = transactions
        .filter(t => t.type === 'purchase')
        .reduce((sum, t) => sum + t.totalAmount, 0);
      
      const grossProfit = revenue - costOfGoodsSold;
      
      // You can add more expense categories here
      const expenses = 0;
      
      const netIncome = grossProfit - expenses;
      
      return {
        revenue,
        costOfGoodsSold,
        grossProfit,
        expenses,
        netIncome,
        period: {
          start: startDate,
          end: endDate
        }
      };
    } catch (error) {
      console.error('Error generating income statement:', error);
      throw error;
    }
  }
};