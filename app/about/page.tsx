import { AuthRedirect, HeaderCTAs } from "@/components/auth-ctas"
import { Footer } from "@/components/footer"
import { About } from "@/components/about"
import { Footprints } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <AuthRedirect />
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/60 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-foreground">
              <Footprints className="w-4 h-4 text-background" />
            </div>
            <span className="font-serif font-bold tracking-tight text-xl">Walk & Code</span>
          </Link>
          <HeaderCTAs />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col pt-12">
        <About />
      </main>

      <Footer />
    </div>
  )
}
