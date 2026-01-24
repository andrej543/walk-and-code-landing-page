import { render, screen, fireEvent } from '@testing-library/react'
import { useRouter } from 'next/navigation'
import AuthPage from '@/app/onboarding/auth/page'
import { useOnboardingStore } from '@/store/onboarding-store'

// Mock UI components
jest.mock('@/components/ui/button', () => ({
  Button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
}))

jest.mock('lucide-react', () => ({
  Github: () => <div data-testid="github-icon">GH</div>,
  Mail: () => <div data-testid="mail-icon">✉️</div>,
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

describe('AuthPage', () => {
  const mockRouter = { push: jest.fn() }
  const mockStore = {
    setAuth: jest.fn(),
    setUser: jest.fn(),
  }

  beforeEach(() => {
    jest.clearAllMocks()
    ;(useRouter as jest.Mock).mockReturnValue(mockRouter)
    ;(useOnboardingStore as jest.Mock).mockReturnValue(mockStore)
  })

  it('should render auth options', () => {
    render(<AuthPage />)

    expect(screen.getByText('Create your account')).toBeInTheDocument()
    expect(screen.getByText('Start coding with your voice today.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /continue with github/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /continue with google/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /sign up with email/i })).toBeInTheDocument()
  })

  it('should display legal consent text', () => {
    render(<AuthPage />)

    expect(screen.getByText(/by continuing, you agree to the terms/i)).toBeInTheDocument()
    expect(screen.getByText('Terms & Conditions')).toBeInTheDocument()
    expect(screen.getByText('Privacy Policy')).toBeInTheDocument()
  })

  it('should handle GitHub auth and navigate to github page', () => {
    render(<AuthPage />)

    const githubButton = screen.getByRole('button', { name: /continue with github/i })
    fireEvent.click(githubButton)

    expect(mockStore.setAuth).toHaveBeenCalledWith({
      provider: 'github',
      isAuthenticated: true,
    })
    expect(mockStore.setUser).toHaveBeenCalledWith({
      id: 'user_123',
      email: 'user@example.com',
      name: 'Demo User',
    })
    expect(mockRouter.push).toHaveBeenCalledWith('/onboarding/github')
  })

  it('should handle Google auth and navigate to github page', () => {
    render(<AuthPage />)

    const googleButton = screen.getByRole('button', { name: /continue with google/i })
    fireEvent.click(googleButton)

    expect(mockStore.setAuth).toHaveBeenCalledWith({
      provider: 'google',
      isAuthenticated: true,
    })
    expect(mockStore.setUser).toHaveBeenCalledWith({
      id: 'user_123',
      email: 'user@example.com',
      name: 'Demo User',
    })
    expect(mockRouter.push).toHaveBeenCalledWith('/onboarding/github')
  })

  it('should handle email auth and navigate to github page', () => {
    render(<AuthPage />)

    const emailButton = screen.getByRole('button', { name: /sign up with email/i })
    fireEvent.click(emailButton)

    expect(mockStore.setAuth).toHaveBeenCalledWith({
      provider: 'email',
      isAuthenticated: true,
    })
    expect(mockStore.setUser).toHaveBeenCalledWith({
      id: 'user_123',
      email: 'user@example.com',
      name: 'Demo User',
    })
    expect(mockRouter.push).toHaveBeenCalledWith('/onboarding/github')
  })
})