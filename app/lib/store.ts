import { create } from 'zustand';
import { combine } from 'zustand/middleware';
import { type Product, CartStorageItem } from './definitions';
import { storage } from './localStorage';

export const useCartStore = create(
  combine({ itemsCart: [] as Product[], loading: true}, (set, get) => ({
    initializeCart: async () => {
      set({ loading: true });
        try {
          const cart = await storage.getCart();
          set({ itemsCart: cart, loading: false });
        } catch (error) {
          console.error('Failed to initialize cart', error);
          set({ loading: false });
        }
    },
    addItemInCart: async (newItem: Product) => {
      set((state) => {
        const newItems = [...state.itemsCart, newItem];
        storage.setCart(newItems);
        return { itemsCart: newItems };
      });
    },
    deleteItemInCart: async (id: string) => {
      set((state) => {
        const updateCart = state.itemsCart.filter(item => item.id !== id);
        storage.setCart(updateCart);
        return {itemsCart: updateCart};
      })
    },
    removeCart: () => {
      set({itemsCart: []}); 
      storage.removeProduct();
    }
  }))
)