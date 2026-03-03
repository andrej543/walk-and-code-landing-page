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
            <div className="flex w-max items-center justify-around gap-16 px-8">
              {logos.map((logo) => (
                <Image
                  key={logo.name}
                  src={logo.src}
                  alt={`${logo.name} logo`}
                  width={160}
                  height={40}
                  className="h-8 w-auto object-contain opacity-70 brightness-0 invert transition-opacity hover:opacity-100"
                />
              ))}
            </div>
            {/* Second set of logos for seamless loop */}
            <div className="flex w-max items-center justify-around gap-16 px-8" aria-hidden="true">
              {logos.map((logo) => (
                <Image
                  key={`${logo.name}-duplicate`}
                  src={logo.src}
                  alt={`${logo.name} logo`}
                  width={160}
                  height={40}
                  className="h-8 w-auto object-contain opacity-70 brightness-0 invert transition-opacity hover:opacity-100"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
