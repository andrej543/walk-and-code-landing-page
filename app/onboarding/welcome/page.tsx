'use client'

import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Footprints } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function WelcomePage() {
  const router = useRouter()

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-foreground mb-4">
        <Footprints className="w-8 h-8 text-background" />
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Walk & Code</h1>
        <h2 className="text-xl text-muted-foreground font-medium">Code while you walk.</h2>
      </div>

      <p className="max-w-md text-muted-foreground leading-relaxed">
        Talk naturally. The agent uses Cursor to update your GitHub repo.
      </p>

      <div className="flex flex-col gap-4 w-full max-w-xs pt-4">
        <Button 
          size="lg" 
          className="w-full font-semibold" 
          onClick={() => router.push('/onboarding/auth')}
        >
          Get started
        </Button>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" className="w-full text-muted-foreground">
              How it works
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>How Walk & Code works</DialogTitle>
            </DialogHeader>
            <div className="space-y-6 pt-4">
              <div className="flex gap-4">
                <div className="flex-none w-8 h-8 rounded-full bg-secondary flex items-center justify-center font-bold text-sm">1</div>
                <div>
                  <h4 className="font-semibold">Connect Tools</h4>
                  <p className="text-sm text-muted-foreground">Securely link GitHub and Cursor.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-none w-8 h-8 rounded-full bg-secondary flex items-center justify-center font-bold text-sm">2</div>
                <div>
                  <h4 className="font-semibold">Pick a Repo</h4>
                  <p className="text-sm text-muted-foreground">Select an existing project or start a new one.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-none w-8 h-8 rounded-full bg-secondary flex items-center justify-center font-bold text-sm">3</div>
                <div>
                  <h4 className="font-semibold">Start Talking</h4>
                  <p className="text-sm text-muted-foreground">Explain what you want. We code it. You review it.</p>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
