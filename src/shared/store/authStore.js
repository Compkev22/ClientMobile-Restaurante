import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { normalizeAuthUser } from '../utils/authUser.js';
import { resolveExpiresAt } from '../utils/session.js';

export const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,
      expiresAt: null,
      _hasHydrated: false,

      setHasHydrated: (v) => set({ _hasHydrated: v }),

      login: (accessToken, rawUser, expiresAt) => {
        const user = normalizeAuthUser(rawUser, accessToken);
        const exp = resolveExpiresAt(null, expiresAt);
        set({ token: accessToken, user, isAuthenticated: true, expiresAt: exp });
      },

      logout: () => {
        set({ token: null, user: null, isAuthenticated: false, expiresAt: null });
      },

      updateUser: (partialUser) => {
        set((state) => ({ user: { ...state.user, ...partialUser } }));
      },
    }),
    {
      name: 'restaurante-auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
