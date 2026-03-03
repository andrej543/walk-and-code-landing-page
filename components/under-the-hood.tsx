import { Cpu, Server, Eye, GitBranch, Mail, Mic, Terminal } from "lucide-react"

export function UnderTheHood() {
  return (
    <section id="under-the-hood" className="mt-32 mb-24 max-w-5xl mx-auto w-full px-6">
      <h2 className="text-center text-sm font-medium text-muted-foreground uppercase tracking-wider mb-16">
        How it actually works
      </h2>

      <div className="flex flex-col items-center relative">
        
        {/* 1. User Voice */}
        <div className="flex flex-col items-center text-center z-10">
          <div className="w-14 h-14 rounded-2xl bg-foreground flex items-center justify-center mb-4 shadow-lg">
            <Mic className="w-6 h-6 text-background" />
          </div>
          <h3 className="font-semibold text-lg mb-1">You Speak</h3>
          <p className="text-sm text-muted-foreground max-w-[260px]">
            Call in or talk through the web app. Describe what you want naturally.
          </p>
        </div>

        {/* Connector */}
        <div className="h-10 w-px bg-border my-2 relative">
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 border-b border-r border-border"></div>
        </div>

        {/* 2. Voice Layer */}
        <div className="p-6 rounded-2xl border border-primary/20 bg-primary/5 text-center max-w-lg w-full relative z-10 backdrop-blur-sm">
          <h3 className="font-semibold text-primary mb-2 flex items-center justify-center gap-2 text-lg">
            <Cpu className="w-5 h-5" />
            Walk & Code Voice Layer
          </h3>
          <p className="text-sm text-muted-foreground">
            Processes your request in real time, understanding context and intent just as if you were talking directly to a human engineer.
          </p>
        </div>

        {/* Connector */}
        <div className="h-12 w-px bg-border my-2 relative">
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 border-b border-r border-border"></div>
        </div>

        {/* 3. Private EC2 Container */}
        <div className="w-full rounded-3xl border border-border bg-card/30 p-6 md:p-10 relative z-10">
          {/* Badge for EC2 */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full border border-border bg-background text-xs font-semibold flex items-center gap-2 shadow-sm whitespace-nowrap">
            <Server className="w-3.5 h-3.5 text-muted-foreground" />
            Your Dedicated Private Machine
          </div>

          <p className="text-center text-sm text-muted-foreground mb-8 max-w-lg mx-auto">
            Zero shared resources. Your code lives exclusively on your own private cloud dev environment.
          </p>

          {/* Inside EC2: Agent */}
          <div className="flex flex-col items-center relative z-20">
            <div className="p-6 rounded-2xl border border-border bg-card text-center w-full max-w-sm shadow-xl">
              <h4 className="font-semibold text-lg mb-2 flex items-center justify-center gap-2">
                <Terminal className="w-5 h-5" />
                Coding Agent
              </h4>
              <p className="text-sm text-muted-foreground">
                A dedicated instance of Claude Code or Cursor reads your codebase, plans, and executes your requests.
              </p>
            </div>
          </div>

          {/* Connectors to outputs */}
          <div className="relative mt-8 md:mt-12">
            {/* Desktop Branch Lines */}
            <div className="hidden md:block absolute -top-12 left-1/2 w-px h-6 bg-border -translate-x-1/2"></div>
            <div className="hidden md:block absolute -top-6 left-[16.66%] right-[16.66%] h-px bg-border"></div>
            
            <div className="hidden md:block absolute -top-6 left-[16.66%] w-px h-6 bg-border -translate-x-1/2">
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rotate-45 border-b border-r border-border"></div>
            </div>
            
            <div className="hidden md:block absolute -top-6 left-1/2 w-px h-6 bg-border -translate-x-1/2">
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rotate-45 border-b border-r border-border"></div>
            </div>
            
            <div className="hidden md:block absolute -top-6 right-[16.66%] w-px h-6 bg-border translate-x-1/2">
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rotate-45 border-b border-r border-border"></div>
            </div>

            {/* Mobile Branch Lines */}
            <div className="md:hidden absolute -top-8 left-1/2 w-px h-8 bg-border -translate-x-1/2">
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rotate-45 border-b border-r border-border"></div>
            </div>

            {/* Output Cards */}
            <div className="grid md:grid-cols-3 gap-6 relative z-20">
              {/* Output 1 */}
              <div className="p-6 rounded-2xl border border-border bg-card/80 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mb-4">
                  <Eye className="w-5 h-5 text-foreground" />
                </div>
                <h5 className="font-semibold mb-2">Live Preview</h5>
                <p className="text-sm text-muted-foreground">
                  View through an ngrok tunnel or generated artifacts. Iterate live via voice.
                </p>
              </div>

              {/* Output 2 */}
              <div className="p-6 rounded-2xl border border-border bg-card/80 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mb-4">
                  <GitBranch className="w-5 h-5 text-foreground" />
                </div>
                <h5 className="font-semibold mb-2">Push to Git</h5>
                <p className="text-sm text-muted-foreground">
                  When you're completely happy with the results, ship it directly to your repository.
                </p>
              </div>

              {/* Output 3 */}
              <div className="p-6 rounded-2xl border border-border bg-card/80 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mb-4">
                  <Mail className="w-5 h-5 text-foreground" />
                </div>
                <h5 className="font-semibold mb-2">Offline Handoff</h5>
                <p className="text-sm text-muted-foreground">
                  If you need to finish something yourself, the agent creates TODOs and emails you instructions.
                </p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}
