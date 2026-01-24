import { renderHook } from '@testing-library/react'
import { act } from 'react'
import { useOnboardingStore } from '@/store/onboarding-store'

describe('Onboarding Store', () => {
  beforeEach(() => {
    // Reset store before each test
    const { result } = renderHook(() => useOnboardingStore())
    act(() => {
      result.current.reset()
    })
  })

  describe('Initial State', () => {
    it('should have correct initial state', () => {
      const { result } = renderHook(() => useOnboardingStore())

      expect(result.current.user).toEqual({
        id: '',
        email: '',
      })
      expect(result.current.auth).toEqual({
        provider: null,
        isAuthenticated: false,
      })
      expect(result.current.github).toEqual({
        apiKeyMasked: null,
        isConnected: false,
      })
      expect(result.current.cursor).toEqual({
        apiKeyMasked: null,
        isConnected: false,
      })
      expect(result.current.repo).toEqual({
        selectedRepoId: null,
        selectedRepoName: null,
        owner: null,
        createdByWalkandcode: false,
      })
      expect(result.current.envVars).toEqual([])
      expect(result.current.billing).toEqual({
        waiverApplied: false,
        paymentMethodAdded: false,
      })
    })
  })

  describe('setUser', () => {
    it('should update user data', () => {
      const { result } = renderHook(() => useOnboardingStore())

      act(() => {
        result.current.setUser({ id: '123', email: 'test@example.com', name: 'Test User' })
      })

      expect(result.current.user).toEqual({
        id: '123',
        email: 'test@example.com',
        name: 'Test User',
      })
    })

    it('should merge partial user data', () => {
      const { result } = renderHook(() => useOnboardingStore())

      act(() => {
        result.current.setUser({ id: '123' })
        result.current.setUser({ email: 'test@example.com' })
      })

      expect(result.current.user).toEqual({
        id: '123',
        email: 'test@example.com',
      })
    })
  })

  describe('setAuth', () => {
    it('should update auth data', () => {
      const { result } = renderHook(() => useOnboardingStore())

      act(() => {
        result.current.setAuth({ provider: 'github', isAuthenticated: true })
      })

      expect(result.current.auth).toEqual({
        provider: 'github',
        isAuthenticated: true,
      })
    })
  })

  describe('setGithub', () => {
    it('should update github data', () => {
      const { result } = renderHook(() => useOnboardingStore())

      act(() => {
        result.current.setGithub({
          apiKeyMasked: 'ghp_...1234',
          isConnected: true
        })
      })

      expect(result.current.github).toEqual({
        apiKeyMasked: 'ghp_...1234',
        isConnected: true,
      })
    })
  })

  describe('setCursor', () => {
    it('should update cursor data', () => {
      const { result } = renderHook(() => useOnboardingStore())

      act(() => {
        result.current.setCursor({
          apiKeyMasked: 'cur_...5678',
          isConnected: true
        })
      })

      expect(result.current.cursor).toEqual({
        apiKeyMasked: 'cur_...5678',
        isConnected: true,
      })
    })
  })

  describe('setRepo', () => {
    it('should update repo data', () => {
      const { result } = renderHook(() => useOnboardingStore())

      act(() => {
        result.current.setRepo({
          selectedRepoId: 'repo-123',
          selectedRepoName: 'my-repo',
          owner: 'user',
          createdByWalkandcode: false
        })
      })

      expect(result.current.repo).toEqual({
        selectedRepoId: 'repo-123',
        selectedRepoName: 'my-repo',
        owner: 'user',
        createdByWalkandcode: false,
      })
    })
  })

  describe('Environment Variables', () => {
    it('should add env var', () => {
      const { result } = renderHook(() => useOnboardingStore())

      act(() => {
        result.current.addEnvVar({
          key: 'API_KEY',
          valueMasked: '••••••••',
        })
      })

      expect(result.current.envVars).toEqual([{
        key: 'API_KEY',
        valueMasked: '••••••••',
      }])
    })

    it('should remove env var', () => {
      const { result } = renderHook(() => useOnboardingStore())

      act(() => {
        result.current.addEnvVar({
          key: 'API_KEY',
          valueMasked: '••••••••',
        })
        result.current.removeEnvVar('API_KEY')
      })

      expect(result.current.envVars).toEqual([])
    })

    it('should handle multiple env vars', () => {
      const { result } = renderHook(() => useOnboardingStore())

      act(() => {
        result.current.addEnvVar({
          key: 'API_KEY',
          valueMasked: '••••••••',
        })
        result.current.addEnvVar({
          key: 'DATABASE_URL',
          valueMasked: '••••••••••••',
        })
      })

      expect(result.current.envVars).toHaveLength(2)
      expect(result.current.envVars[0].key).toBe('API_KEY')
      expect(result.current.envVars[1].key).toBe('DATABASE_URL')
    })
  })

  describe('setBilling', () => {
    it('should update billing data', () => {
      const { result } = renderHook(() => useOnboardingStore())

      act(() => {
        result.current.setBilling({
          waiverApplied: true,
          waiverCode: 'TEST2026',
          paymentMethodAdded: false
        })
      })

      expect(result.current.billing).toEqual({
        waiverApplied: true,
        waiverCode: 'TEST2026',
        paymentMethodAdded: false,
      })
    })
  })

  describe('reset', () => {
    it('should reset all state to initial values', () => {
      const { result } = renderHook(() => useOnboardingStore())

      // Set some data
      act(() => {
        result.current.setUser({ id: '123', email: 'test@example.com' })
        result.current.setAuth({ provider: 'github', isAuthenticated: true })
        result.current.setGithub({ apiKeyMasked: 'ghp_...1234', isConnected: true })
        result.current.addEnvVar({ key: 'TEST', valueMasked: '••••' })
      })

      // Reset
      act(() => {
        result.current.reset()
      })

      // Check if everything is reset
      expect(result.current.user).toEqual({ id: '', email: '' })
      expect(result.current.auth).toEqual({ provider: null, isAuthenticated: false })
      expect(result.current.github).toEqual({ apiKeyMasked: null, isConnected: false })
      expect(result.current.envVars).toEqual([])
    })
  })
})