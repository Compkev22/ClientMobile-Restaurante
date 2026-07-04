import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useBranchStore = create(
  persist(
    (set) => ({
      branches: [],
      selectedBranch: null,
      loading: false,

      setBranches: (branches) => set({ branches }),
      setSelectedBranch: (branch) => set({ selectedBranch: branch }),
      setLoading: (loading) => set({ loading }),
    }),
    {
      name: 'restaurante-branch-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ selectedBranch: state.selectedBranch }),
    }
  )
);
