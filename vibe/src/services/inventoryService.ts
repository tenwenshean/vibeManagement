// src/services/inventoryService.ts
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs,
  query,
  where,
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { db } from '../firebase';
import { InventoryItem } from '../types';

const COLLECTION_NAME = 'inventory';

export const inventoryService = {
  // Add new item
  addItem: async (item: Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const docRef = await addDoc(collection(db, COLLECTION_NAME), {
        ...item,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      });
      return docRef.id;
    } catch (error) {
      console.error('Error adding item:', error);
      throw error;
    }
  },

  // Get all items
  getAllItems: async (): Promise<InventoryItem[]> => {
    try {
      const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate(),
        updatedAt: doc.data().updatedAt?.toDate()
      })) as InventoryItem[];
    } catch (error) {
      console.error('Error getting items:', error);
      throw error;
    }
  },

  // Get low stock items (for alerts)
  getLowStockItems: async (): Promise<InventoryItem[]> => {
    try {
      const items = await inventoryService.getAllItems();
      return items.filter(item => item.quantity <= item.minQuantity);
    } catch (error) {
      console.error('Error getting low stock items:', error);
      throw error;
    }
  },

  // Update item
  updateItem: async (id: string, updates: Partial<InventoryItem>) => {
    try {
      const docRef = doc(db, COLLECTION_NAME, id);
      await updateDoc(docRef, {
        ...updates,
        updatedAt: Timestamp.now()
      });
    } catch (error) {
      console.error('Error updating item:', error);
      throw error;
    }
  },

  // Delete item
  deleteItem: async (id: string) => {
    try {
      await deleteDoc(doc(db, COLLECTION_NAME, id));
    } catch (error) {
      console.error('Error deleting item:', error);
      throw error;
    }
  }
};