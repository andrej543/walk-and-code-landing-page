import { create } from 'zustand'

export type CodingAgent = 'cursor' | 'claude_code' | ''

export interface OnboardingPreferences {
  coding_agent: CodingAgent
  agent_full_permissions: boolean | null
}

export interface OnboardingState {
  account: {
    name: string
    email: string
    password: string
    phone_number: string
    country_code: string
    subdomain: string
  }

  preferences: OnboardingPreferences

  setAccount: (account: Partial<OnboardingState['account']>) => void
  setPreferences: (prefs: Partial<OnboardingPreferences>) => void
  reset: () => void
}

const initialAccount = {
  name: '',
  email: '',
  password: '',
  phone_number: '',
  country_code: 'US',
  subdomain: '',
}

const initialPreferences: OnboardingPreferences = {
  coding_agent: '',
  agent_full_permissions: null,
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  account: { ...initialAccount },
  preferences: { ...initialPreferences },

  setAccount: (account) =>
    set((state) => ({ account: { ...state.account, ...account } })),

  setPreferences: (prefs) =>
    set((state) => ({ preferences: { ...state.preferences, ...prefs } })),

  reset: () =>
    set({
      account: { ...initialAccount },
      preferences: { ...initialPreferences },
    }),
}))
