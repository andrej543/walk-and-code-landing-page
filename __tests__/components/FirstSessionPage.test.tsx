import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { useRouter } from 'next/navigation'
import FirstSessionPage from '@/app/onboarding/first-session/page'
import { useOnboardingStore } from '@/store/onboarding-store'

// Mock UI components
jest.mock('@/components/ui/button', () => ({
  Button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
}))

jest.mock('@/components/ui/textarea', () => ({
  Textarea: ({ children, ...props }: any) => <textarea {...props} />,
}))

jest.mock('lucide-react', () => ({
  Loader2: () => <div data-testid="loader2">Loading...</div>,
  Play: () => <div data-testid="play">▶️</div>,
  Github: () => <div data-testid="github-icon">GH</div>,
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

// Mock toast
jest.mock('sonner', () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}))

describe('FirstSessionPage', () => {
  const mockRouter = { push: jest.fn() }
  const mockStore = {
    repo: {
      selectedRepoId: 'repo-123',
      selectedRepoName: 'my-test-repo',
      owner: 'testuser',
      createdByWalkandcode: false,
    },
  }

  beforeEach(() => {
    jest.clearAllMocks()
    ;(useRouter as jest.Mock).mockReturnValue(mockRouter)
    ;(useOnboardingStore as jest.Mock).mockReturnValue(mockStore)
    ;(global.fetch as jest.Mock).mockClear()
  })

  it('should render first session launcher', () => {
    render(<FirstSessionPage />)

    expect(screen.getByText('Start your first session')).toBeInTheDocument()
    expect(screen.getByText('Tell the agent what to build.')).toBeInTheDocument()
    expect(screen.getByText('my-test-repo')).toBeInTheDocument()
    expect(screen.getByText('testuser')).toBeInTheDocument()
  })

  it('should display default prompt', () => {
    render(<FirstSessionPage />)

    const textarea = screen.getByRole('textbox')
    expect(textarea).toHaveValue('Add a simple settings page. Keep style consistent with the repo. Create a PR.')
  })

  it('should display prompt chips', () => {
    render(<FirstSessionPage />)

    expect(screen.getByText('+ Write tests')).toBeInTheDocument()
    expect(screen.getByText('+ Run tests')).toBeInTheDocument()
    expect(screen.getByText('+ Explain changes')).toBeInTheDocument()
  })

  it('should add chip text to prompt', () => {
    render(<FirstSessionPage />)

    const writeTestsChip = screen.getByText('+ Write tests')
    fireEvent.click(writeTestsChip)

    const textarea = screen.getByRole('textbox')
    expect(textarea).toHaveValue('Add a simple settings page. Keep style consistent with the repo. Create a PR. Write tests')
  })

  it('should handle multiple chip additions', () => {
    render(<FirstSessionPage />)

    const writeTestsChip = screen.getByText('+ Write tests')
    const runTestsChip = screen.getByText('+ Run tests')

    fireEvent.click(writeTestsChip)
    fireEvent.click(runTestsChip)

    const textarea = screen.getByRole('textbox')
    expect(textarea).toHaveValue('Add a simple settings page. Keep style consistent with the repo. Create a PR. Write tests Run tests')
  })

  it('should allow prompt editing', () => {
    render(<FirstSessionPage />)

    const textarea = screen.getByRole('textbox')
    fireEvent.change(textarea, { target: { value: 'Create a user login page' } })

    expect(textarea).toHaveValue('Create a user login page')
  })

  it('should start session successfully', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => ({ success: true, sessionId: 'session-123' }),
    })

    render(<FirstSessionPage />)

    const startButton = screen.getByRole('button', { name: /start session/i })
    fireEvent.click(startButton)

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('/api/onboarding/session/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          repoId: 'repo-123',
          prompt: 'Add a simple settings page. Keep style consistent with the repo. Create a PR.',
        }),
      })
    })

    expect(mockRouter.push).toHaveBeenCalledWith('/session/session-123')
  })

  it('should disable start button when no repo selected', () => {
    ;(useOnboardingStore as jest.Mock).mockReturnValue({
      repo: { selectedRepoId: null, selectedRepoName: null, owner: null, createdByWalkandcode: false },
    })

    render(<FirstSessionPage />)

    const startButton = screen.getByRole('button', { name: /start session/i })
    expect(startButton).toBeDisabled()
  })

  it('should handle session start error', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => ({ success: false, error: 'Session creation failed' }),
    })

    const { toast } = require('sonner')
    render(<FirstSessionPage />)

    const startButton = screen.getByRole('button', { name: /start session/i })
    fireEvent.click(startButton)

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Failed to start session')
    })
  })
})