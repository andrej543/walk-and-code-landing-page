import { render, screen, fireEvent } from '@testing-library/react'
import { useRouter } from 'next/navigation'
import WelcomePage from '@/app/onboarding/welcome/page'

// Mock UI components
jest.mock('@/components/ui/button', () => ({
  Button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
}))

jest.mock('@/components/ui/dialog', () => ({
  Dialog: ({ children, ...props }: any) => <div data-testid="dialog" {...props}>{children}</div>,
  DialogContent: ({ children, ...props }: any) => <div data-testid="dialog-content" {...props}>{children}</div>,
  DialogHeader: ({ children, ...props }: any) => <div data-testid="dialog-header" {...props}>{children}</div>,
  DialogTitle: ({ children, ...props }: any) => <div data-testid="dialog-title" {...props}>{children}</div>,
  DialogTrigger: ({ children, ...props }: any) => <div data-testid="dialog-trigger" {...props}>{children}</div>,
}))

jest.mock('lucide-react', () => ({
  Footprints: () => <div data-testid="footprints-icon">👣</div>,
}))

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}))

describe('WelcomePage', () => {
  const mockRouter = { push: jest.fn() }

  beforeEach(() => {
    jest.clearAllMocks()
    ;(useRouter as jest.Mock).mockReturnValue(mockRouter)
  })

  it('should render welcome content', () => {
    render(<WelcomePage />)

    expect(screen.getByText('Walk & Code')).toBeInTheDocument()
    expect(screen.getByText('Code while you walk.')).toBeInTheDocument()
    expect(screen.getByText('Talk naturally. The agent uses Cursor to update your GitHub repo.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /get started/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /how it works/i })).toBeInTheDocument()
  })

  it('should navigate to auth page when get started is clicked', () => {
    render(<WelcomePage />)

    const getStartedButton = screen.getByRole('button', { name: /get started/i })
    fireEvent.click(getStartedButton)

    expect(mockRouter.push).toHaveBeenCalledWith('/onboarding/auth')
  })

  it('should open how it works modal', () => {
    render(<WelcomePage />)

    const howItWorksButton = screen.getByRole('button', { name: /how it works/i })
    fireEvent.click(howItWorksButton)

    expect(screen.getByText('How Walk & Code works')).toBeInTheDocument()
    expect(screen.getByText('Connect Tools')).toBeInTheDocument()
    expect(screen.getByText('Pick a Repo')).toBeInTheDocument()
    expect(screen.getByText('Start Talking')).toBeInTheDocument()
  })

  it('should display the correct steps in how it works modal', () => {
    render(<WelcomePage />)

    const howItWorksButton = screen.getByRole('button', { name: /how it works/i })
    fireEvent.click(howItWorksButton)

    // Check step 1
    expect(screen.getByText('Connect Tools')).toBeInTheDocument()
    expect(screen.getByText('Securely link GitHub and Cursor.')).toBeInTheDocument()

    // Check step 2
    expect(screen.getByText('Pick a Repo')).toBeInTheDocument()
    expect(screen.getByText('Select an existing project or start a new one.')).toBeInTheDocument()

    // Check step 3
    expect(screen.getByText('Start Talking')).toBeInTheDocument()
    expect(screen.getByText('Explain what you want. We code it. You review it.')).toBeInTheDocument()
  })
})