import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, UserRole } from '@/types/risk'

interface AuthState {
  user: User
  setUser: (user: User) => void
  setRole: (role: UserRole) => void
  canCreate: () => boolean
  canEdit: () => boolean
  canDelete: () => boolean
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: {
        name: 'Admin User',
        role: 'admin' as UserRole,
      },
      setUser: (user) => set({ user }),
      setRole: (role) => set((state) => ({ user: { ...state.user, role } })),
      canCreate: () => {
        const { role } = get().user
        return role === 'admin' || role === 'editor'
      },
      canEdit: () => {
        const { role } = get().user
        return role === 'admin' || role === 'editor'
      },
      canDelete: () => {
        const { role } = get().user
        return role === 'admin'
      },
    }),
    {
      name: 'gemlife-auth',
    }
  )
)
