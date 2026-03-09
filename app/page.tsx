import { AuthRedirect, HeaderCTAs, HeroCTA } from "@/components/auth-ctas"
import { LogoCarousel } from "@/components/logo-carousel"
import { UnderTheHood } from "@/components/under-the-hood"
import { Mic, Terminal, Footprints, Users, Headphones, HeartPulse, MessageSquare } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <AuthRedirect />
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/60 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-foreground">
              <Footprints className="w-4 h-4 text-background" />
            </div>
            <span className="font-serif font-bold tracking-tight text-xl">Walk & Code</span>
          </div>
          <HeaderCTAs />
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pt-24 pb-12">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-secondary/50 text-sm text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Coming soon
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight text-balance">
            Code with <span className="italic text-accent-gold pr-2">your voice</span>.
            <br />
            <span className="text-muted-foreground">Anywhere.</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Control Cursor, Claude Code, Antigravity, or Codex through natural conversation. Perfect for when you're
            walking, driving, cooking, or can't type or look at screens due to disability.
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-3 pt-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border text-sm">
              <Mic className="w-4 h-4 text-muted-foreground" />
              <span>Natural voice control</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border text-sm">
              <Terminal className="w-4 h-4 text-muted-foreground" />
              <span>Works with your IDE</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border text-sm">
              <Footprints className="w-4 h-4 text-muted-foreground" />
              <span>Code on the go</span>
            </div>
          </div>

          <div className="pt-4">
            <HeroCTA />
          </div>
        </div>

        <LogoCarousel />

        {/* Use Cases */}
        <section id="use-cases" className="mt-24 max-w-4xl mx-auto w-full">
          <h2 className="text-center text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
            How people use Walk & Code
          </h2>
          <h3 className="text-center text-2xl md:text-3xl font-serif font-bold tracking-tight mb-12">
            Internal tools, side projects, small production fixes
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl border border-border bg-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                  <Mic className="w-4 h-4 text-foreground" />
                </div>
                <h4 className="font-semibold text-sm">Internal Tool</h4>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed italic">
                "Build a quick admin dashboard using Next.js and shadcn. It needs a table to list all users from our Supabase database, and a simple search bar to filter by email."
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                  <Mic className="w-4 h-4 text-foreground" />
                </div>
                <h4 className="font-semibold text-sm">Side Project</h4>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed italic">
                "Let's start a habit tracker app. Set up a React Native project with Expo, add a bottom tab navigation, and create a calendar view on the home screen where I can tap days to mark them."
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                  <Mic className="w-4 h-4 text-foreground" />
                </div>
                <h4 className="font-semibold text-sm">Small Fix</h4>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed italic">
                "Take a look at the user profile component. The image isn't loading correctly on Safari. Can you update the image props to use the correct loader and add a fallback placeholder?"
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                  <Mic className="w-4 h-4 text-foreground" />
                </div>
                <h4 className="font-semibold text-sm">Automation Script</h4>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed italic">
                "Write a Python script that goes through all the CSV files in the data folder, extracts the email addresses from the third column, removes any duplicates, and saves them to a text file."
              </p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="mt-24 max-w-4xl mx-auto w-full">
          <h2 className="text-center text-sm font-medium text-muted-foreground uppercase tracking-wider mb-12">
            How it works
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl border border-border bg-card">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center mb-4 text-foreground font-mono text-sm">
                01
              </div>
              <h3 className="font-semibold mb-2">Start walking</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Put on your headphones and start your walk, run, or just step away from your desk.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-border bg-card">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center mb-4 text-foreground font-mono text-sm">
                02
              </div>
              <h3 className="font-semibold mb-2">Talk to your IDE</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Have a natural conversation about what you want to build. Like talking to a human engineer.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-border bg-card">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center mb-4 text-foreground font-mono text-sm">
                03
              </div>
              <h3 className="font-semibold mb-2">Review & ship</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Come back to see your changes ready to review. Approve, iterate, and ship.
              </p>
            </div>
          </div>
        </section>

        {/* Why Voice */}
        <section id="why-voice" className="mt-24 max-w-4xl mx-auto w-full">
          <h2 className="text-center text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
            Why voice?
          </h2>
          <h3 className="text-center text-2xl md:text-3xl font-serif font-bold tracking-tight mb-6">
            A natural extension to your stack
          </h3>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12 text-pretty leading-relaxed">
            We know voice is not ideal for every task. Walk & Code is designed to extend your existing stack and make you more productive, not replace the tools you already use.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="p-6 rounded-xl border border-border bg-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                  <Users className="w-4 h-4 text-foreground" />
                </div>
                <h4 className="font-semibold text-sm">Faster context switching</h4>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Distinct voices make it easier to keep track of which agent is doing what, reducing the mental load of juggling multiple threads.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                  <Headphones className="w-4 h-4 text-foreground" />
                </div>
                <h4 className="font-semibold text-sm">Useful away from screens</h4>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Take your work with you while walking, commuting, cooking, or cleaning. Perfect for when looking at a screen constantly is impractical.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                  <HeartPulse className="w-4 h-4 text-foreground" />
                </div>
                <h4 className="font-semibold text-sm">Better on your body</h4>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Reduce screen exposure before bed and avoid typing-heavy stretches. A more comfortable option when screens or keyboards are tiring.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                  <MessageSquare className="w-4 h-4 text-foreground" />
                </div>
                <h4 className="font-semibold text-sm">Better expression</h4>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Some developers think more clearly out loud. Express direction faster in conversation than through typing, leading to better ideas.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-xl border border-primary/20 bg-primary/5 text-center max-w-3xl mx-auto">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Walk & Code is built to be controlled by voice, while still showing you the moments that matter: a design suggestion, a built site, a plan file, or a review step. <span className="font-medium text-foreground">Think of it as 95% voice and 5% screen.</span>
            </p>
          </div>
        </section>

        {/* Under the Hood */}
        <UnderTheHood />
      </main>

      <footer className="border-t border-border py-8 px-6">
        <div className="max-w-5xl mx-auto text-center text-sm text-muted-foreground space-y-2">
          <p>Made with 🤍 in San Francisco</p>
          <p>© Spenat Labs Inc. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  )
}
