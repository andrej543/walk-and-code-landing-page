import React from 'react'

export default function CookiesPage() {
  return (
    <div className="space-y-8 max-w-3xl pb-16">
      <div className="border-b border-border/50 pb-6">
        <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-foreground mb-3">Cookies Policy</h1>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Active
          </span>
          <span>&middot;</span>
          <span>Effective Date: March 8, 2026</span>
        </div>
      </div>
      <div className="space-y-6 text-muted-foreground leading-relaxed text-sm md:text-base">
        <p>
          This Cookie Policy explains how Spenat Labs Inc. (d/b/a Walk and Code) (&ldquo;Walk and Code,&rdquo; &ldquo;Company,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) uses cookies and similar technologies in connection with walkandcode.com, our web application, and any related software, voice features, integrations, APIs, plugins, extensions, desktop or mobile applications, future products, and related services (collectively, the &ldquo;Service&rdquo;).
        </p>
        <p>
          This Cookie Policy should be read together with our Privacy Policy and Terms and Conditions.
        </p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">1. What Are Cookies and Similar Technologies?</h2>
        <p>
          Cookies are small text files placed on your browser, device, or system when you visit or use a website or online service. We may also use similar technologies, including pixels, tags, local storage, SDKs, scripts, device identifiers, session replay tools, APIs, and other tracking or storage technologies. In this Cookie Policy, we refer to all of these collectively as &ldquo;Cookies.&rdquo;
        </p>
        <p>
          Cookies may be set by us (first-party Cookies) or by third parties that provide services to us (third-party Cookies).
        </p>
        <p>
          Cookies may remain on your device only for the duration of your browsing session (session Cookies) or may remain for a longer period until they expire or are deleted (persistent Cookies).
        </p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">2. How We Use Cookies</h2>
        <p>We may use Cookies for any lawful purpose related to operating, securing, maintaining, improving, analyzing, commercializing, and developing the Service, including to:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">enable the core functionality of the Service;</li>
          <li className="pl-2">authenticate users and maintain login sessions;</li>
          <li className="pl-2">remember user settings, account preferences, and choices;</li>
          <li className="pl-2">support voice-enabled features and session continuity;</li>
          <li className="pl-2">store interface state, configuration, and product settings;</li>
          <li className="pl-2">prevent fraud, abuse, account compromise, misuse, and security threats;</li>
          <li className="pl-2">detect, diagnose, debug, and fix technical issues;</li>
          <li className="pl-2">monitor availability, performance, reliability, and errors;</li>
          <li className="pl-2">analyze how users interact with the Service;</li>
          <li className="pl-2">understand product usage, engagement, retention, and user behavior;</li>
          <li className="pl-2">measure feature adoption, product effectiveness, and operational metrics;</li>
          <li className="pl-2">conduct research, testing, and experimentation;</li>
          <li className="pl-2">improve the Service, our products, our models, and our technologies;</li>
          <li className="pl-2">support billing-related workflows and subscription administration;</li>
          <li className="pl-2">remember form entries and onboarding progress;</li>
          <li className="pl-2">personalize content, user experience, and product flows;</li>
          <li className="pl-2">support communications, support workflows, and internal operations;</li>
          <li className="pl-2">comply with legal obligations and enforce our Terms and policies; and</li>
          <li className="pl-2">support marketing, attribution, campaign measurement, and business analytics where permitted by law.</li>
        </ul>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">3. Categories of Cookies We May Use</h2>
        
        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">3.1 Strictly Necessary Cookies</h3>
        <p>These Cookies are used to operate the Service and are generally necessary for core functionality. They may be used to:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">keep you logged in;</li>
          <li className="pl-2">authenticate your account;</li>
          <li className="pl-2">maintain security controls;</li>
          <li className="pl-2">manage network traffic and load balancing;</li>
          <li className="pl-2">preserve session integrity;</li>
          <li className="pl-2">enable navigation and core product functionality; and</li>
          <li className="pl-2">remember privacy choices or other system-required settings.</li>
        </ul>
        <p>Without these Cookies, some parts of the Service may not function properly.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">3.2 Functional Cookies</h3>
        <p>These Cookies help us remember your settings and improve convenience. They may be used to:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">remember preferences such as language, layout, or feature settings;</li>
          <li className="pl-2">preserve onboarding state;</li>
          <li className="pl-2">remember prior choices or product configurations; and</li>
          <li className="pl-2">improve usability and continuity across sessions.</li>
        </ul>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">3.3 Analytics and Performance Cookies</h3>
        <p>These Cookies help us understand how the Service is used and how it performs. They may be used to:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">measure visits, usage patterns, and engagement;</li>
          <li className="pl-2">identify pages, features, or workflows that are popular or not working well;</li>
          <li className="pl-2">diagnose bugs, crashes, latency, and reliability issues;</li>
          <li className="pl-2">evaluate product changes and experiments; and</li>
          <li className="pl-2">generate reports and insights for internal analytics, product improvement, business operations, and service development.</li>
        </ul>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">3.4 Security and Integrity Cookies</h3>
        <p>These Cookies may be used to:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">detect suspicious activity;</li>
          <li className="pl-2">help prevent fraud, abuse, and unauthorized access;</li>
          <li className="pl-2">protect against bots, credential stuffing, and other attacks;</li>
          <li className="pl-2">support account security and service integrity; and</li>
          <li className="pl-2">investigate violations of our Terms or policies.</li>
        </ul>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">3.5 Advertising, Attribution, and Marketing Cookies</h3>
        <p>Where permitted by law, we may use Cookies to:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">measure the effectiveness of marketing campaigns;</li>
          <li className="pl-2">attribute signups, visits, or conversions to particular channels or campaigns;</li>
          <li className="pl-2">understand the source of traffic to our website or Service;</li>
          <li className="pl-2">support audience measurement, remarketing, or similar activities; and</li>
          <li className="pl-2">help tailor communications, promotions, or outreach.</li>
        </ul>
        <p>We do not promise that we currently use all such Cookies at all times, but we reserve the right to do so as part of operating and growing the Service.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">3.6 Session Replay, Interaction, and Product Experience Technologies</h3>
        <p>Where permitted by law, we may use tools that record or reconstruct interactions with our website or Service, such as clicks, scrolls, navigation paths, text inputs before submission, session timing, and related behavioral events, in order to understand product usage, troubleshoot issues, improve product design, and support operations.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">4. Third-Party Cookies</h2>
        <p>We may allow third parties to place or access Cookies in connection with the Service, including vendors and providers that support:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">hosting and infrastructure;</li>
          <li className="pl-2">authentication;</li>
          <li className="pl-2">analytics and product intelligence;</li>
          <li className="pl-2">payment processing;</li>
          <li className="pl-2">security and fraud prevention;</li>
          <li className="pl-2">communications and support;</li>
          <li className="pl-2">performance monitoring and debugging;</li>
          <li className="pl-2">embedded content or integrations; and</li>
          <li className="pl-2">advertising, attribution, or marketing tools.</li>
        </ul>
        <p>These third parties may collect information directly from your browser or device and may use that information in accordance with their own privacy policies and terms. We are not responsible for the privacy practices of third parties.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">5. Information Collected Through Cookies</h2>
        <p>Cookies and similar technologies may collect or help us infer information such as:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">IP address;</li>
          <li className="pl-2">browser type and version;</li>
          <li className="pl-2">device type, identifiers, and operating system;</li>
          <li className="pl-2">session identifiers;</li>
          <li className="pl-2">timestamps and time zone information;</li>
          <li className="pl-2">pages viewed and navigation paths;</li>
          <li className="pl-2">clicks, feature usage, interactions, and engagement data;</li>
          <li className="pl-2">referral URLs and campaign identifiers;</li>
          <li className="pl-2">login state and authentication signals;</li>
          <li className="pl-2">approximate location inferred from IP address;</li>
          <li className="pl-2">diagnostic, crash, and performance data; and</li>
          <li className="pl-2">preferences, behavior signals, and other usage-related information.</li>
        </ul>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">6. Legal Bases</h2>
        <p>To the extent required by applicable law, we use Cookies based on one or more lawful grounds, including:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">where necessary to provide the Service you request;</li>
          <li className="pl-2">where necessary for our legitimate interests, including security, analytics, product improvement, fraud prevention, and business operations;</li>
          <li className="pl-2">where necessary to comply with legal obligations; and</li>
          <li className="pl-2">where required, with your consent.</li>
        </ul>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">7. Your Choices</h2>
        
        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">7.1 Browser Controls</h3>
        <p>Most browsers allow you to control Cookies through settings that let you block, limit, or delete Cookies. If you block or disable Cookies, some parts of the Service may not function correctly.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">7.2 Device and Platform Controls</h3>
        <p>Your device or operating system may provide controls over certain identifiers or tracking technologies.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">7.3 Consent Tools</h3>
        <p>Where required by applicable law, we may provide a cookie banner, consent manager, or similar tool that allows you to accept, reject, or modify certain Cookie preferences.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">7.4 Do Not Track</h3>
        <p>Some browsers transmit &ldquo;Do Not Track&rdquo; signals. Because there is no universally accepted standard for responding to such signals, we do not currently respond to them.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">7.5 Effect of Disabling Cookies</h3>
        <p>Disabling or removing Cookies may affect functionality, account access, preferences, session continuity, performance, and the availability of certain features.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">8. Retention</h2>
        <p>Cookies may persist for different periods depending on their purpose and configuration. Some expire when your session ends, while others remain until deleted or until they expire automatically.</p>
        <p>Information derived from or associated with Cookies may be retained for as long as we determine necessary or appropriate for the purposes described in our Privacy Policy and other applicable notices, including for analytics, security, product improvement, compliance, dispute resolution, and business operations.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">9. International Data Transfers</h2>
        <p>Information collected through Cookies may be processed, stored, or transferred in the United States and other countries where we or our vendors operate. Those jurisdictions may have data protection laws that differ from those in your location.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">10. Changes to This Cookie Policy</h2>
        <p>We may update this Cookie Policy at any time in our sole discretion. The updated version becomes effective when posted, unless we state otherwise. Your continued use of the Service after an updated Cookie Policy becomes effective means you acknowledge the updated Cookie Policy.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">11. Contact Us</h2>
        <p>If you have questions about this Cookie Policy, contact:</p>
        <p className="mt-4">
          <strong className="text-foreground">Spenat Labs Inc. (d/b/a Walk and Code)</strong><br />
          Email: <a href="mailto:hello@walkandcode.com" className="text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors">hello@walkandcode.com</a>
        </p>
      </div>
    </div>
  )
}
