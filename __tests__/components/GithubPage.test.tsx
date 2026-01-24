import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { useRouter } from 'next/navigation'
import GithubPage from '@/app/onboarding/github/page'
import { useOnboardingStore } from '@/store/onboarding-store'

// Mock UI components
jest.mock('@/components/ui/button', () => ({
  Button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
}))

jest.mock('@/components/ui/input', () => ({
  Input: ({ children, ...props }: any) => <input {...props} />,
}))

jest.mock('@/components/ui/label', () => ({
  Label: ({ children, ...props }: any) => <label {...props}>{children}</label>,
}))

jest.mock('@/components/ui/dialog', () => ({
  Dialog: ({ children, ...props }: any) => <div data-testid="dialog" {...props}>{children}</div>,
  DialogContent: ({ children, ...props }: any) => <div data-testid="dialog-content" {...props}>{children}</div>,
  DialogHeader: ({ children, ...props }: any) => <div data-testid="dialog-header" {...props}>{children}</div>,
  DialogTitle: ({ children, ...props }: any) => <div data-testid="dialog-title" {...props}>{children}</div>,
  DialogTrigger: ({ children, ...props }: any) => <div data-testid="dialog-trigger" {...props}>{children}</div>,
}))

jest.mock('lucide-react', () => ({
  Loader2: () => <div data-testid="loader2">Loading...</div>,
  CheckCircle2: () => <div data-testid="check-circle">✓</div>,
  AlertCircle: () => <div data-testid="alert-circle">!</div>,
}))

// Mock sonner
jest.mock('sonner', () => ({
  toast: {
    success: jest.fn(),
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

describe('GithubPage', () => {
  const mockRouter = { push: jest.fn() }
  const mockStore = {
    setGithub: jest.fn(),
    github: { apiKeyMasked: null, isConnected: false },
  }

  beforeEach(() => {
    jest.clearAllMocks()
    ;(useRouter as jest.Mock).mockReturnValue(mockRouter)
    ;(useOnboardingStore as jest.Mock).mockReturnValue(mockStore)
    ;(global.fetch as jest.Mock).mockClear()
  })

  it('should render GitHub connection form', () => {
    render(<GithubPage />)

    expect(screen.getByText('Connect GitHub')).toBeInTheDocument()
    expect(screen.getByText('We need this to create and update repositories.')).toBeInTheDocument()
    expect(screen.getByLabelText('GitHub Personal Access Token')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /test connection/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /continue/i })).toBeDisabled()
  })

  it('should show "Where do I find this?" link', () => {
    render(<GithubPage />)

    const helpLink = screen.getByText('Where do I find this?')
    expect(helpLink).toBeInTheDocument()
  })

  it('should open help modal when help link is clicked', () => {
    render(<GithubPage />)

    const helpLink = screen.getByText('Where do I find this?')
    fireEvent.click(helpLink)

    expect(screen.getByText('Create a GitHub token')).toBeInTheDocument()
    expect(screen.getByText(/open github settings/i)).toBeInTheDocument()
    expect(screen.getByText(/developer settings/i)).toBeInTheDocument()
  })

  it('should handle successful API key test', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true }),
    })

    render(<GithubPage />)

    const input = screen.getByLabelText('GitHub Personal Access Token')
    const testButton = screen.getByRole('button', { name: /test connection/i })

    fireEvent.change(input, { target: { value: 'ghp_1234567890abcdef' } })
    fireEvent.click(testButton)

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('/api/onboarding/github/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey: 'ghp_1234567890abcdef' }),
      })
    })

    await waitFor(() => {
      expect(mockStore.setGithub).toHaveBeenCalledWith({
        apiKeyMasked: 'ghp_...cdef',
        isConnected: true,
      })
    })

    expect(screen.getByText('GitHub connected')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /continue/i })).not.toBeDisabled()
  })

  it('should handle failed API key test', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: false, error: 'Invalid token' }),
    })

    render(<GithubPage />)

    const input = screen.getByLabelText('GitHub Personal Access Token')
    const testButton = screen.getByRole('button', { name: /test connection/i })

    fireEvent.change(input, { target: { value: 'invalid_token' } })
    fireEvent.click(testButton)

    await waitFor(() => {
      expect(screen.getByText('Invalid token')).toBeInTheDocument()
    })

    expect(mockStore.setGithub).not.toHaveBeenCalled()
  })

  it('should enable continue button when GitHub is connected', () => {
    ;(useOnboardingStore as jest.Mock).mockReturnValue({
      ...mockStore,
      github: { apiKeyMasked: 'ghp_...1234', isConnected: true },
    })

    render(<GithubPage />)

    expect(screen.getByRole('button', { name: /continue/i })).not.toBeDisabled()
  })

  it('should navigate to cursor page when continue is clicked', () => {
    ;(useOnboardingStore as jest.Mock).mockReturnValue({
      ...mockStore,
      github: { apiKeyMasked: 'ghp_...1234', isConnected: true },
    })

    render(<GithubPage />)

    const continueButton = screen.getByRole('button', { name: /continue/i })
    fireEvent.click(continueButton)

    expect(mockRouter.push).toHaveBeenCalledWith('/onboarding/cursor')
  })
})