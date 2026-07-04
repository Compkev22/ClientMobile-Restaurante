import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
  items: [],
  branchId: null,

  addItem: (item, branchId) => {
    const state = get();
    if (state.branchId && state.branchId !== branchId) {
      set({ items: [item], branchId });
      return;
    }
    set({ items: [...state.items, item], branchId });
  },

  removeItem: (index) => {
    const items = get().items.filter((_, i) => i !== index);
    set({ items, branchId: items.length === 0 ? null : get().branchId });
  },

  clearCart: () => set({ items: [], branchId: null }),

  getTotal: () => {
    return get().items.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);
  },
}));
