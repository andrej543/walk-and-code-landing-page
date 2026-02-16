import { create } from 'zustand'

export interface OnboardingSecrets {
  cursor_api_key: string
  github_token: string
  aws_access_key_id: string
  aws_secret_access_key: string
  aws_default_region: string
}

export interface OnboardingState {
  // Account details
  account: {
    name: string
    email: string
    password: string
    phone_number: string
    subdomain: string
  }

  // Secrets (collected across steps)
  secrets: OnboardingSecrets

  // Actions
  setAccount: (account: Partial<OnboardingState['account']>) => void
  setSecrets: (secrets: Partial<OnboardingSecrets>) => void
  reset: () => void
}

const initialAccount = {
  name: '',
  email: '',
  password: '',
  phone_number: '',
  subdomain: '',
}

const initialSecrets: OnboardingSecrets = {
  cursor_api_key: '',
  github_token: '',
  aws_access_key_id: '',
  aws_secret_access_key: '',
  aws_default_region: '',
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  account: { ...initialAccount },
  secrets: { ...initialSecrets },

  setAccount: (account) =>
    set((state) => ({ account: { ...state.account, ...account } })),

  setSecrets: (secrets) =>
    set((state) => ({ secrets: { ...state.secrets, ...secrets } })),

  reset: () =>
    set({
      account: { ...initialAccount },
      secrets: { ...initialSecrets },
    }),
}))
