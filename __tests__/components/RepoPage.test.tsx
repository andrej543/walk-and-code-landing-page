import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { useRouter } from 'next/navigation'
import RepoPage from '@/app/onboarding/repo/page'
import { useOnboardingStore } from '@/store/onboarding-store'

// Mock UI components
jest.mock('@/components/ui/button', () => ({
  Button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
}))

jest.mock('@/components/ui/input', () => ({
  Input: ({ children, ...props }: any) => <input {...props} />,
}))

jest.mock('lucide-react', () => ({
  Loader2: () => <div data-testid="loader2">Loading...</div>,
  Search: () => <div data-testid="search-icon">🔍</div>,
  Plus: () => <div data-testid="plus-icon">+</div>,
  GitFork: () => <div data-testid="git-fork">⎇</div>,
  Lock: () => <div data-testid="lock">🔒</div>,
  Globe: () => <div data-testid="globe">🌍</div>,
}))

// Mock sonner
jest.mock('sonner', () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}))

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}))

// Mock the onboarding store
jest.mock('@/store/onboarding-store', () => ({
  useOnboardingStore: jest.fn(),
}))

// Mock fetch
global.fetch = jest.fn()

describe('RepoPage', () => {
  const mockRouter = { push: jest.fn() }
  const mockStore = {
    setRepo: jest.fn(),
    repo: { selectedRepoId: null, selectedRepoName: null, owner: null, createdByWalkandcode: false },
    github: { isConnected: true },
  }

  beforeEach(() => {
    jest.clearAllMocks()
    ;(useRouter as jest.Mock).mockReturnValue(mockRouter)
    ;(useOnboardingStore as jest.Mock).mockReturnValue(mockStore)
    ;(global.fetch as jest.Mock).mockClear()
  })

  it('should redirect to github page if github not connected', async () => {
    ;(useOnboardingStore as jest.Mock).mockReturnValue({
      ...mockStore,
      github: { isConnected: false },
    })

    render(<RepoPage />)

    await waitFor(() => {
      expect(mockRouter.push).toHaveBeenCalledWith('/onboarding/github')
    })
  })

  it('should render repo selection interface', () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => ({
        success: true,
        repos: [
          { id: '1', name: 'my-repo', owner: 'user', private: true },
        ],
      }),
    })

    render(<RepoPage />)

    expect(screen.getByText('Choose a repo')).toBeInTheDocument()
    expect(screen.getByText('Select where you want to commit code.')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Search repositories...')).toBeInTheDocument()
  })

  it('should display start new repo option', () => {
    render(<RepoPage />)

    expect(screen.getByText('Start new repo')).toBeInTheDocument()
    expect(screen.getByText("We'll create a new GitHub repo and start coding.")).toBeInTheDocument()
  })

  it('should handle creating new repo', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => ({
        success: true,
        repos: [],
      }),
    })

    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => ({
        success: true,
        repo: {
          id: 'new-repo-123',
          name: 'walkandcode-test-repo',
          owner: 'user',
          private: true,
          createdByWalkandcode: true,
        },
      }),
    })

    render(<RepoPage />)

    const createButton = screen.getByRole('button', { name: /start new repo/i })
    fireEvent.click(createButton)

    await waitFor(() => {
      expect(mockStore.setRepo).toHaveBeenCalledWith({
        selectedRepoId: 'new-repo-123',
        selectedRepoName: 'walkandcode-test-repo',
        owner: 'user',
        createdByWalkandcode: true,
      })
    })

    expect(mockRouter.push).toHaveBeenCalledWith('/onboarding/env')
  })

  it('should disable continue button when no repo selected', () => {
    render(<RepoPage />)

    const continueButton = screen.getByRole('button', { name: /continue/i })
    expect(continueButton).toBeDisabled()
  })

  it('should enable continue button when repo is selected', () => {
    ;(useOnboardingStore as jest.Mock).mockReturnValue({
      ...mockStore,
      repo: { selectedRepoId: 'repo-123', selectedRepoName: 'test-repo', owner: 'user', createdByWalkandcode: false },
    })

    render(<RepoPage />)

    const continueButton = screen.getByRole('button', { name: /continue/i })
    expect(continueButton).not.toBeDisabled()
  })
})