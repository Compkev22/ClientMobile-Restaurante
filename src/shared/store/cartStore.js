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
    const existingIndex = state.items.findIndex(
      (i) => i._id === item._id && i.type === item.type
    );
    if (existingIndex >= 0) {
      const items = [...state.items];
      items[existingIndex] = {
        ...items[existingIndex],
        quantity: (items[existingIndex].quantity || 1) + (item.quantity || 1),
      };
      set({ items, branchId });
      return;
    }
    set({ items: [...state.items, item], branchId });
  },

  updateQuantity: (index, quantity) => {
    const items = [...get().items];
    if (!items[index]) return;
    if (quantity <= 0) {
      get().removeItem(index);
      return;
    }
    items[index] = { ...items[index], quantity };
    set({ items });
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
