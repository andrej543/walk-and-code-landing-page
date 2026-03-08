'use client'

import { usePathname, useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { ChevronLeft, HelpCircle } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()

  const steps = [
    '/onboarding/welcome',
    '/onboarding/auth',
    '/onboarding/agent',
    '/onboarding/permissions',
    '/onboarding/verify',
    '/onboarding/provisioning',
  ]

  const currentStepIndex = steps.indexOf(pathname)
  const isPassword = pathname === '/onboarding/password'
  const isWelcome = pathname === '/onboarding/welcome'
  const isVerify = pathname === '/onboarding/verify'
  const isBilling = pathname === '/onboarding/billing'
  const isProvisioning = pathname === '/onboarding/provisioning'

  const showHeader = !isPassword && !isWelcome && !isVerify && !isBilling && !isProvisioning

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {showHeader && (
        <header className="border-b border-border sticky top-0 bg-background/80 backdrop-blur-sm z-50">
          <div className="max-w-xl mx-auto px-4 h-14 flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.back()}
              className="text-muted-foreground hover:text-foreground"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            
            {currentStepIndex > 0 && currentStepIndex <= 4 && (
              <span className="text-sm font-medium text-muted-foreground">
                Step {currentStepIndex} of 4
              </span>
            )}

            <Dialog>
              <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                  <HelpCircle className="w-5 h-5" />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Need help?</DialogTitle>
                  <DialogDescription>
                    We're here to help you get set up.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <p className="text-sm">
                    Contact support at <a href="mailto:support@walkandcode.com" className="text-primary underline">support@walkandcode.com</a>
                  </p>
                  <p className="text-sm">
                    Read the <a href="#" className="text-primary underline">documentation</a>.
                  </p>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </header>
      )}

      <main className="flex-1 flex flex-col max-w-xl mx-auto w-full px-4 py-8">
        {children}
      </main>
    </div>
  )
}
