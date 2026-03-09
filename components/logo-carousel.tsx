"use client"

import Image from "next/image"

const logos = [
  { name: "Wharton", src: "/logos/wharton.png" },
  { name: "UPenn", src: "/logos/upenn.svg" },
  { name: "Citi Bank", src: "/logos/citibank.svg" },
  { name: "Birdwingo", src: "/logos/birdwingo.svg" },
  { name: "EON", src: "/logos/eon.svg" },
  { name: "King's College", src: "/logos/kings-college.svg" },
  { name: "Utrecht University", src: "/logos/utrecht-university.svg" },
  { name: "Alpaca Markets", src: "/logos/alpaca-markets.svg" },
  { name: "Google", src: "/logos/google.svg" },
  { name: "Notion", src: "/logos/notion.svg" },
  { name: "Miro", src: "/logos/miro.svg" },
  { name: "Linear", src: "/logos/linear.svg" },
  { name: "Vercel", src: "/logos/vercel.svg" },
  { name: "Supabase", src: "/logos/supabase.svg" },
  { name: "Replit", src: "/logos/replit.svg" },
  { name: "Perplexity", src: "/logos/perplexity.svg" },
]

export function LogoCarousel() {
  return (
    <div className="w-full py-12">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <p className="text-sm font-medium text-muted-foreground mb-8">
          Used by employees and ex-employees from:
        </p>
        
        <div className="relative flex overflow-hidden mask-edges">
          <div className="flex animate-scroll whitespace-nowrap">
            {/* First set of logos */}
            <div className="flex w-max items-center justify-around gap-10 px-6">
              {logos.map((logo) => (
                <div
                  key={logo.name}
                  className="flex min-w-[140px] flex-col items-center gap-2 opacity-70 transition-opacity hover:opacity-100"
                >
                  <Image
                    src={logo.src}
                    alt={`${logo.name} logo`}
                    width={160}
                    height={40}
                    className="h-8 w-auto object-contain brightness-0 invert"
                  />
                  <span className="text-xs font-medium text-muted-foreground">
                    {logo.name}
                  </span>
                </div>
              ))}
            </div>
            {/* Second set of logos for seamless loop */}
            <div className="flex w-max items-center justify-around gap-10 px-6" aria-hidden="true">
              {logos.map((logo) => (
                <div
                  key={`${logo.name}-duplicate`}
                  className="flex min-w-[140px] flex-col items-center gap-2 opacity-70 transition-opacity hover:opacity-100"
                >
                  <Image
                    src={logo.src}
                    alt={`${logo.name} logo`}
                    width={160}
                    height={40}
                    className="h-8 w-auto object-contain brightness-0 invert"
                  />
                  <span className="text-xs font-medium text-muted-foreground">
                    {logo.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
