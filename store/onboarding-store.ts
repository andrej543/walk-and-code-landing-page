import { create } from 'zustand'

export interface OnboardingState {
  // Account details
  account: {
    name: string
    email: string
    password: string
    phone_number: string
    subdomain: string
  }

  // Actions
  setAccount: (account: Partial<OnboardingState['account']>) => void
  reset: () => void
}

const initialAccount = {
  name: '',
  email: '',
  password: '',
  phone_number: '',
  subdomain: '',
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  account: { ...initialAccount },

  setAccount: (account) =>
    set((state) => ({ account: { ...state.account, ...account } })),

  reset: () =>
    set({
      account: { ...initialAccount },
    }),
}))
