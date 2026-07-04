import { create } from 'zustand';

export const useBranchStore = create((set) => ({
  branches: [],
  selectedBranch: null,
  loading: false,

  setBranches: (branches) => set({ branches }),
  setSelectedBranch: (branch) => set({ selectedBranch: branch }),
  setLoading: (loading) => set({ loading }),
}));
