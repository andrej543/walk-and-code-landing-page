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

  it('should render auth page with header and Step 1 of 4', () => {
    ;(usePathname as jest.Mock).mockReturnValue('/onboarding/auth')

    render(
      <OnboardingLayout>
        <div>Auth content</div>
      </OnboardingLayout>
    )

    expect(screen.getByText('Auth content')).toBeInTheDocument()
    expect(screen.getByText('Step 1 of 4')).toBeInTheDocument()
  })

  it('should render agent page with Step 2 of 4', () => {
    ;(usePathname as jest.Mock).mockReturnValue('/onboarding/agent')

    render(
      <OnboardingLayout>
        <div>Agent content</div>
      </OnboardingLayout>
    )

    expect(screen.getByText('Step 2 of 4')).toBeInTheDocument()
  })

  it('should render verify page without header', () => {
    ;(usePathname as jest.Mock).mockReturnValue('/onboarding/verify')

    render(
      <OnboardingLayout>
        <div>Verify content</div>
      </OnboardingLayout>
    )

    expect(screen.getByText('Verify content')).toBeInTheDocument()
    expect(screen.queryByText('Step')).not.toBeInTheDocument()
  })

  it('should open help dialog when help button is clicked', () => {
    ;(usePathname as jest.Mock).mockReturnValue('/onboarding/auth')

    render(
      <OnboardingLayout>
        <div>Content</div>
      </OnboardingLayout>
    )

    // Using data-testid since the mock component does not provide an accessible name for button
    const helpTrigger = screen.getByTestId('dialog-trigger')
    fireEvent.click(helpTrigger.firstChild as Element)

    expect(screen.getByText('Need help?')).toBeInTheDocument()
    expect(screen.getByText('support@walkandcode.com')).toBeInTheDocument()
  })
})
