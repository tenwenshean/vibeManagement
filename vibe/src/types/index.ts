// src/types/index.ts
export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

export interface InventoryItem {
  id: string;
  name: string;
  description: string;
  quantity: number;
  minQuantity: number; // Alert threshold
  unitPrice: number;
  category: string;
  qrCode: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Transaction {
  id: string;
  itemId: string;
  type: 'sale' | 'purchase' | 'adjustment';
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  date: Date;
  notes?: string;
}

export interface IncomeStatement {
  revenue: number;
  costOfGoodsSold: number;
  grossProfit: number;
  expenses: number;
  netIncome: number;
  period: {
    start: Date;
    end: Date;
  };
}