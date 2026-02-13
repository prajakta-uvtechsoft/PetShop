import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { mmkvStorage } from '../utils/storage';
import { CartItem, Pet } from '../types';

interface CartState {
  cart: CartItem[];
  addToCart: (pet: Pet) => void;
  removeFromCart: (petId: string) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: [],
      addToCart: (pet) =>
        set((state) => {
          const exists = state.cart.find((item) => item.id === pet.id);
          if (exists) {
            return {
              cart: state.cart.map((item) =>
                item.id === pet.id ? { ...item, quantity: item.quantity + 1 } : item
              ),
            };
          }
          return { cart: [...state.cart, { ...pet, quantity: 1 }] };
        }),
      removeFromCart: (petId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== petId),
        })),
      clearCart: () => set({ cart: [] }),
      getTotalPrice: () => {
        const { cart } = get();
        return cart.reduce((total, item) => total + item.price * item.quantity, 0);
      },
      getItemCount: () => {
        const { cart } = get();
        return cart.reduce((total, item) => total + item.quantity, 0);
      },
    }),
    {
      name: 'cart-storage',
      storage: createJSONStorage(() => mmkvStorage),
    }
  )
);
