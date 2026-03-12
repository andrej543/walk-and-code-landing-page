import Image from "next/image"

export function About() {
  return (
    <section id="about" className="mt-32 max-w-5xl mx-auto w-full px-6 mb-24">
      <div className="relative rounded-3xl overflow-hidden bg-card border border-border/50 shadow-sm p-8 md:p-12 lg:p-16">
        {/* Subtle decorative background noise or gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-background/40 to-background/5 pointer-events-none" />
        
        <div className="relative z-10 block">
          
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-balance leading-[1.1] mb-10">
            Leave the desk.<br />
            <span className="italic text-muted-foreground font-light">Keep building.</span>
          </h2>
          
          <div className="text-muted-foreground text-lg leading-relaxed block">
            
            {/* Image - Right Side Floated */}
            <div className="w-full sm:w-2/3 lg:w-5/12 mx-auto lg:mx-0 lg:float-right lg:ml-12 mb-10 lg:mb-6 mt-4 lg:mt-2">
              <div className="relative group">
                {/* Decorative elements behind image */}
                <div className="absolute -inset-2 bg-gradient-to-tr from-accent-gold/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="absolute -inset-4 border border-foreground/5 rounded-2xl rotate-2" />
                <div className="absolute -inset-4 border border-foreground/5 rounded-2xl -rotate-1" />
                
                <div className="relative rounded-xl overflow-hidden aspect-[4/5] md:aspect-square lg:aspect-[3/4] bg-secondary border border-border/50 shadow-xl">
                  <Image 
                    src="/founders-photo.png" 
                    alt="Walk and Code Founders in San Francisco"
                    fill
                    className="object-cover object-center grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 400px"
                    priority
                  />
                </div>
                <p className="mt-4 text-xs text-center text-muted-foreground/70 uppercase tracking-widest font-medium">Adam & Andrej</p>
              </div>
            </div>

            {/* Text Content */}
            <div className="space-y-6">
              <p>
                <strong className="text-foreground font-medium">Walk and Code</strong> is building a voice-native interface for coding and other computer work, so you can build from anywhere: while walking, meal prepping, grocery shopping, or doing any other part of daily life.
              </p>
              
              <p>
                When we were building our previous fintech company, Adam fell while skiing and got a concussion. As CTO, he was responsible for the architecture - but suddenly he could not look at screens for long periods of time. It became a brutal bottleneck for the company.
              </p>
              
              <p>
                We looked for a tool that would let him code with voice in a real, conversational way. Not just dictate words into a code editor, but actually work through software problems naturally, without being tied to a screen. We could not find one, so we built it.
              </p>
              
              <p>
                Then something unexpected happened. Founder friends in San Francisco started asking for the same tool - not because of injury, but because they wanted to code while commuting, walking the dog, meal prepping, or exercising.
              </p>
              
              <p>
                Walk and Code is based on a simple belief: people should be able to work on important things while living their lives, not only when sitting at a desk. In fact, many of our best ideas come when we are away from the screen.
              </p>
              
              <p>
                Walk and Code is built specifically for coding, not generic dictation, with cloud-based workflows that make software creation mobile by default.
              </p>
              
              <p>
                We believe voice will become a major interface for coding and many other tasks. Walk and Code is our step toward that future.
              </p>
              
              <p>
                We previously built a Robinhood-like platform in Europe, and we bring the same focus on security and efficiency to Walk and Code.
              </p>
            </div>
            
            <div className="clear-both pt-8 mt-8 border-t border-border/50">
              <p className="text-foreground font-medium mb-1">Feedback? <a href="mailto:hello@walkandcode.com" className="text-muted-foreground hover:text-foreground transition-colors underline decoration-border underline-offset-4">hello@walkandcode.com</a></p>
              <p className="text-muted-foreground">Join our journey!</p>
              <p className="mt-8 font-serif italic text-xl">With love from San Francisco.</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
