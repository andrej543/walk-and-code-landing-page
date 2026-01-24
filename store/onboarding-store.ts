import { create } from 'zustand'

export interface Repo {
  id: string
  name: string
  owner: string
  private: boolean
  description?: string
  createdByWalkandcode: boolean
}

export interface EnvVar {
  key: string
  valueMasked?: string
  valueEncryptedPlaceholder?: string
}

export interface OnboardingState {
  user: {
    id: string
    email: string
    name?: string
  }
  auth: {
    provider: 'github' | 'google' | 'email' | null
    isAuthenticated: boolean
  }
  github: {
    apiKeyMasked: string | null
    isConnected: boolean
  }
  cursor: {
    apiKeyMasked: string | null
    isConnected: boolean
  }
  repo: {
    selectedRepoId: string | null
    selectedRepoName: string | null
    owner: string | null
    createdByWalkandcode: boolean
  }
  envVars: EnvVar[]
  billing: {
    waiverApplied: boolean
    waiverCode?: string
    paymentMethodAdded: boolean
  }
  
  // Actions
  setUser: (user: Partial<OnboardingState['user']>) => void
  setAuth: (auth: Partial<OnboardingState['auth']>) => void
  setGithub: (github: Partial<OnboardingState['github']>) => void
  setCursor: (cursor: Partial<OnboardingState['cursor']>) => void
  setRepo: (repo: Partial<OnboardingState['repo']>) => void
  addEnvVar: (envVar: EnvVar) => void
  removeEnvVar: (key: string) => void
  setBilling: (billing: Partial<OnboardingState['billing']>) => void
  reset: () => void
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  user: {
    id: '',
    email: '',
  },
  auth: {
    provider: null,
    isAuthenticated: false,
  },
  github: {
    apiKeyMasked: null,
    isConnected: false,
  },
  cursor: {
    apiKeyMasked: null,
    isConnected: false,
  },
  repo: {
    selectedRepoId: null,
    selectedRepoName: null,
    owner: null,
    createdByWalkandcode: false,
  },
  envVars: [],
  billing: {
    waiverApplied: false,
    paymentMethodAdded: false,
  },

  setUser: (user) => set((state) => ({ user: { ...state.user, ...user } })),
  setAuth: (auth) => set((state) => ({ auth: { ...state.auth, ...auth } })),
  setGithub: (github) => set((state) => ({ github: { ...state.github, ...github } })),
  setCursor: (cursor) => set((state) => ({ cursor: { ...state.cursor, ...cursor } })),
  setRepo: (repo) => set((state) => ({ repo: { ...state.repo, ...repo } })),
  addEnvVar: (envVar) => set((state) => ({ envVars: [...state.envVars, envVar] })),
  removeEnvVar: (key) => set((state) => ({ envVars: state.envVars.filter((v) => v.key !== key) })),
  setBilling: (billing) => set((state) => ({ billing: { ...state.billing, ...billing } })),
  reset: () => set({
    user: { id: '', email: '' },
    auth: { provider: null, isAuthenticated: false },
    github: { apiKeyMasked: null, isConnected: false },
    cursor: { apiKeyMasked: null, isConnected: false },
    repo: { selectedRepoId: null, selectedRepoName: null, owner: null, createdByWalkandcode: false },
    envVars: [],
    billing: { waiverApplied: false, paymentMethodAdded: false },
  }),
}))
