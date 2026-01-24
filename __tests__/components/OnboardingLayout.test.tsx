import { render, screen, fireEvent } from '@testing-library/react'
import { usePathname } from 'next/navigation'
import OnboardingLayout from '@/app/onboarding/layout'

// Mock UI components
jest.mock('@/components/ui/button', () => ({
  Button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
}))

jest.mock('@/components/ui/dialog', () => ({
  Dialog: ({ children, ...props }: any) => <div data-testid="dialog" {...props}>{children}</div>,
  DialogContent: ({ children, ...props }: any) => <div data-testid="dialog-content" {...props}>{children}</div>,
  DialogDescription: ({ children, ...props }: any) => <div data-testid="dialog-description" {...props}>{children}</div>,
  DialogHeader: ({ children, ...props }: any) => <div data-testid="dialog-header" {...props}>{children}</div>,
  DialogTitle: ({ children, ...props }: any) => <div data-testid="dialog-title" {...props}>{children}</div>,
  DialogTrigger: ({ children, ...props }: any) => <div data-testid="dialog-trigger" {...props}>{children}</div>,
}))

jest.mock('lucide-react', () => ({
  ChevronLeft: () => <div data-testid="chevron-left">←</div>,
  HelpCircle: () => <div data-testid="help-circle">?</div>,
}))

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    back: jest.fn(),
  }),
  usePathname: jest.fn(),
}))

describe('OnboardingLayout', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should render welcome page without header', () => {
    ;(usePathname as jest.Mock).mockReturnValue('/onboarding/welcome')

    render(
      <OnboardingLayout>
        <div>Welcome content</div>
      </OnboardingLayout>
    )

    expect(screen.getByText('Welcome content')).toBeInTheDocument()
    expect(screen.queryByText('Step 1 of 7')).not.toBeInTheDocument()
  })

  it('should render auth page with header and step indicator', () => {
    ;(usePathname as jest.Mock).mockReturnValue('/onboarding/auth')

    render(
      <OnboardingLayout>
        <div>Auth content</div>
      </OnboardingLayout>
    )

    expect(screen.getByText('Auth content')).toBeInTheDocument()
    expect(screen.getByText('Step 1 of 7')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /back/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /help/i })).toBeInTheDocument()
  })

  it('should render github page with correct step', () => {
    ;(usePathname as jest.Mock).mockReturnValue('/onboarding/github')

    render(
      <OnboardingLayout>
        <div>GitHub content</div>
      </OnboardingLayout>
    )

    expect(screen.getByText('Step 2 of 7')).toBeInTheDocument()
  })

  it('should render cursor page with correct step', () => {
    ;(usePathname as jest.Mock).mockReturnValue('/onboarding/cursor')

    render(
      <OnboardingLayout>
        <div>Cursor content</div>
      </OnboardingLayout>
    )

    expect(screen.getByText('Step 3 of 7')).toBeInTheDocument()
  })

  it('should render repo page with correct step', () => {
    ;(usePathname as jest.Mock).mockReturnValue('/onboarding/repo')

    render(
      <OnboardingLayout>
        <div>Repo content</div>
      </OnboardingLayout>
    )

    expect(screen.getByText('Step 4 of 7')).toBeInTheDocument()
  })

  it('should render env page with correct step', () => {
    ;(usePathname as jest.Mock).mockReturnValue('/onboarding/env')

    render(
      <OnboardingLayout>
        <div>Env content</div>
      </OnboardingLayout>
    )

    expect(screen.getByText('Step 5 of 7')).toBeInTheDocument()
  })

  it('should render billing page with correct step', () => {
    ;(usePathname as jest.Mock).mockReturnValue('/onboarding/billing')

    render(
      <OnboardingLayout>
        <div>Billing content</div>
      </OnboardingLayout>
    )

    expect(screen.getByText('Step 6 of 7')).toBeInTheDocument()
  })

  it('should render first-session page without header', () => {
    ;(usePathname as jest.Mock).mockReturnValue('/onboarding/first-session')

    render(
      <OnboardingLayout>
        <div>First session content</div>
      </OnboardingLayout>
    )

    expect(screen.getByText('First session content')).toBeInTheDocument()
    expect(screen.queryByText('Step')).not.toBeInTheDocument()
  })

  it('should open help dialog when help button is clicked', () => {
    ;(usePathname as jest.Mock).mockReturnValue('/onboarding/auth')

    render(
      <OnboardingLayout>
        <div>Content</div>
      </OnboardingLayout>
    )

    const helpButton = screen.getByRole('button', { name: /help/i })
    fireEvent.click(helpButton)

    expect(screen.getByText('Need help?')).toBeInTheDocument()
    expect(screen.getByText('support@walkandcode.com')).toBeInTheDocument()
  })
})