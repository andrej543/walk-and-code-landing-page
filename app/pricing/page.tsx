import { Button } from "@/components/ui/button"
import { Check, Footprints } from "lucide-react"

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col relative bg-background text-foreground">
      <div className="stars" />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/60 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-foreground">
              <Footprints className="w-4 h-4 text-background" />
            </div>
            <span className="font-semibold tracking-tight">Walk & Code</span>
          </a>
          <div className="flex items-center gap-3">
            <a href="/login">
              <Button size="sm" variant="ghost">Login</Button>
            </a>
            <a href="/pricing">
              <Button size="sm" variant="ghost">Pricing</Button>
            </a>
            <a href="/#waitlist">
              <Button size="sm">Join Waitlist</Button>
            </a>
          </div>
        </div>
      </header>

      {/* Pricing Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pt-32 pb-24">
        <div className="max-w-5xl w-full mx-auto grid md:grid-cols-2 gap-8 lg:gap-12 items-start justify-center">
          
          {/* Pro+ Plan */}
          <div className="flex flex-col p-8 rounded-3xl bg-secondary/20 border border-border/50 relative overflow-hidden h-full">
            <div className="mb-8">
              <h3 className="text-xl font-medium text-foreground mb-4">Pro+</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold tracking-tight text-foreground">$30</span>
                <span className="text-muted-foreground">/ mo + additional usage</span>
              </div>
            </div>

            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-4">Includes:</p>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-yellow-500" />
                  </div>
                  <span className="text-muted-foreground">~5h of voice coding included</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-yellow-500" />
                  </div>
                  <span className="text-muted-foreground">Integrations with Cursor, Claude Code, etc.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-yellow-500" />
                  </div>
                  <span className="text-muted-foreground">Standard agent response times</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-yellow-500" />
                  </div>
                  <span className="text-muted-foreground">Common tool calls and integrations</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-yellow-500" />
                  </div>
                  <span className="text-muted-foreground">Dedicated VM</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-yellow-500" />
                  </div>
                  <span className="text-muted-foreground">Cloud workspace with limited storage</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-yellow-500" />
                  </div>
                  <span className="text-muted-foreground">Pay-as-you-go pricing for additional credits</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-8 border-t border-border/50">
              <Button className="w-full" size="lg">Get Started</Button>
            </div>
          </div>

          {/* Ultra Plan */}
          <div className="flex flex-col p-8 rounded-3xl bg-secondary/20 border border-yellow-500/20 relative overflow-hidden h-full">
            {/* Subtle glow effect for Ultra */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-yellow-500/10 blur-3xl opacity-50" />
            
            <div className="mb-8 relative z-10">
              <h3 className="text-xl font-medium text-foreground mb-4">Ultra</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold tracking-tight text-foreground">$200</span>
                <span className="text-muted-foreground">/ mo + additional usage</span>
              </div>
            </div>

            <div className="flex-1 relative z-10">
              <p className="text-sm text-muted-foreground mb-4">Everything in Pro+, plus:</p>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-yellow-500" />
                  </div>
                  <span className="text-muted-foreground">~35h of voice coding included</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-yellow-500" />
                  </div>
                  <span className="text-muted-foreground">Secure, always-on VMs</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-yellow-500" />
                  </div>
                  <span className="text-muted-foreground">Fastest agent response times</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-yellow-500" />
                  </div>
                  <span className="text-muted-foreground">Dedicated agent phone number</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-yellow-500" />
                  </div>
                  <span className="text-muted-foreground">Longer context window & deeper repo memory</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-yellow-500" />
                  </div>
                  <span className="text-muted-foreground">Better pay-as-you-go rates</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-yellow-500" />
                  </div>
                  <span className="text-muted-foreground">Secure SSH connection to dedicated VM</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-yellow-500" />
                  </div>
                  <span className="text-muted-foreground">Priority account support</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-8 border-t border-border/50 relative z-10">
              <Button className="w-full" size="lg" variant="default" disabled>Coming soon</Button>
            </div>
          </div>

        </div>
      </main>

      <footer className="border-t border-border py-8 px-6 mt-auto">
        <div className="max-w-5xl mx-auto text-center text-sm text-muted-foreground space-y-2">
          <p>Made with 🤍 in San Francisco</p>
          <p>© Spenat Labs Inc. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  )
}
