import Link from "next/link"
import { Footprints, Linkedin, Youtube, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          
          {/* Brand & Left Section */}
          <div className="md:col-span-5 flex flex-col items-start">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-foreground transition-transform group-hover:scale-105">
                <Footprints className="w-4 h-4 text-background" />
              </div>
              <span className="font-serif font-bold tracking-tight text-xl">Walk & Code</span>
            </Link>
            
            <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-sm">
              Code while walking, cutting vegetables, or away from your desk.
            </p>

            <p className="text-xs text-muted-foreground/60 mt-auto">
              © 2026 Spenat Labs Inc. (dba Walk & Code).<br className="hidden sm:block" /> All rights reserved.
            </p>
          </div>

          {/* Product Links */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <h4 className="font-semibold text-sm tracking-wide">Product</h4>
            <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
              <li>
                <Link href="#how-it-works" className="hover:text-foreground transition-colors">How it works</Link>
              </li>
              <li>
                <Link href="#use-cases" className="hover:text-foreground transition-colors">Use cases</Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <h4 className="font-semibold text-sm tracking-wide">Company</h4>
            <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
              <li>
                <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
              </li>
              <li>
                <Link href="/legal" className="hover:text-foreground transition-colors">Legal</Link>
              </li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="font-semibold text-sm tracking-wide">Contact</h4>
            <ul className="flex flex-col gap-3 text-sm text-muted-foreground mb-4">
              <li>
                <a href="mailto:hello@walkandcode.com" className="hover:text-foreground transition-colors">
                  hello@walkandcode.com
                </a>
              </li>
              <li>
                <Link href="#" className="hover:text-foreground transition-colors inline-flex items-center gap-1.5 group">
                  <span className="relative">
                    Join our Slack!
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-foreground transition-all group-hover:w-full"></span>
                  </span>
                </Link>
              </li>
            </ul>

            <div className="flex items-center gap-4 mt-2">
              <a 
                href="https://www.linkedin.com/company/stealth-startup-tbd/" 
                target="_blank" 
                rel="noreferrer" 
                className="w-8 h-8 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground hover:bg-foreground/5 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noreferrer" 
                className="w-8 h-8 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground hover:bg-foreground/5 transition-all"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noreferrer" 
                className="w-8 h-8 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground hover:bg-foreground/5 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noreferrer" 
                className="w-8 h-8 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground hover:bg-foreground/5 transition-all"
                aria-label="TikTok"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  )
}
