import Link from "next/link"
import { Footprints } from "lucide-react"
import { HeaderCTAs, AuthRedirect } from "@/components/auth-ctas"
import { Footer } from "@/components/footer"
import { LegalSidebar } from "./legal-sidebar"

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col relative bg-background text-foreground">
      <AuthRedirect />
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/60 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-foreground">
              <Footprints className="w-4 h-4 text-background" />
            </div>
            <span className="font-serif font-bold tracking-tight text-xl">Walk & Code</span>
          </Link>
          <HeaderCTAs />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col px-6 pt-32 pb-24">
        <div className="max-w-5xl w-full mx-auto">
          <div className="mb-12 md:mb-20 space-y-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-balance">
              Legal Hub
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl text-pretty">
              Agreements, policies, and information about how we operate and protect your data.
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-12 lg:gap-16 items-start relative">
            <LegalSidebar />
            <div className="flex-1 min-w-0 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
              {children}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
