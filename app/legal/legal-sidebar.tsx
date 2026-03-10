"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const LEGAL_DOCS = [
  { name: "Terms & Conditions", href: "/legal/terms" },
  { name: "Privacy Policy", href: "/legal/privacy" },
  { name: "Cookies Policy", href: "/legal/cookies" },
  { name: "Acceptable Use Policy", href: "/legal/acceptable-use" },
  { name: "Data Processing Addendum", href: "/legal/dpa" },
  { name: "Subprocessor List", href: "/legal/subprocessors" },
]

export function LegalSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-full md:w-64 shrink-0 md:sticky md:top-32 relative">
      <div className="hidden md:block absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-border/0 via-border/50 to-border/0" />
      <nav className="flex flex-col gap-2 md:pr-8">
        {LEGAL_DOCS.map((doc) => {
          const isActive = pathname === doc.href || (pathname === '/legal' && doc.href === '/legal/terms')
          return (
            <Link
              key={doc.href}
              href={doc.href}
              className={`px-4 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                isActive
                  ? "bg-foreground/[0.03] font-medium text-foreground border border-border/50 shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-foreground/5 border border-transparent"
              }`}
            >
              {doc.name}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
