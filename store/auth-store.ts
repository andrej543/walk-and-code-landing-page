import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { setAuthCookies, clearAuthCookies } from '@/lib/cookies'

export interface AuthState {
  id_token: string | null
  access_token: string | null
  refresh_token: string | null
  expires_at: number | null
  subdomain: string | null
  user_sub: string | null

  // Actions
  setTokens: (tokens: {
    id_token: string
    access_token: string
    refresh_token?: string
    expires_in: number
    subdomain?: string
    user_sub?: string
  }) => void
  clearTokens: () => void
  isAuthenticated: () => boolean
  getIdToken: () => string | null
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      id_token: null,
      access_token: null,
      refresh_token: null,
      expires_at: null,
      subdomain: null,
      user_sub: null,

      setTokens: ({ id_token, access_token, refresh_token, expires_in, subdomain, user_sub }) => {
        setAuthCookies({ access_token, id_token, refresh_token })

        set((state) => ({
          id_token,
          access_token,
          refresh_token: refresh_token ?? state.refresh_token,
          expires_at: Date.now() + expires_in * 1000,
          subdomain: subdomain ?? state.subdomain,
          user_sub: user_sub ?? state.user_sub,
        }))
      },

      clearTokens: () => {
        clearAuthCookies()

        set({
          id_token: null,
          access_token: null,
          refresh_token: null,
          expires_at: null,
          subdomain: null,
          user_sub: null,
        })
      },

      isAuthenticated: () => {
        const { id_token, expires_at } = get()
        if (!id_token || !expires_at) return false
        return Date.now() < expires_at
      },

      getIdToken: () => {
        const { id_token, expires_at } = get()
        if (!id_token || !expires_at) return null
        if (Date.now() >= expires_at) return null
        return id_token
      },
    }),
    {
      name: 'walkandcode-auth',
    }
  )
)
