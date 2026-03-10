import React from 'react'

export default function PrivacyPage() {
  return (
    <div className="space-y-8 max-w-3xl pb-16">
      <div className="border-b border-border/50 pb-6">
        <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-foreground mb-3">Privacy Policy</h1>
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
          This Privacy Policy explains how Spenat Labs Inc. (d/b/a Walk and Code) (&ldquo;Walk and Code,&rdquo; &ldquo;Company,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) collects, uses, stores, shares, and otherwise processes personal information and other data in connection with walkandcode.com, our web application, and any related software, voice features, integrations, APIs, plugins, extensions, desktop or mobile applications, future products, and related services (collectively, the &ldquo;Service&rdquo;).
        </p>
        <p>
          This Privacy Policy is intended to be read together with our Terms and Conditions. By accessing or using the Service, you acknowledge the practices described in this Privacy Policy.
        </p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">1. Scope</h2>
        <p>This Privacy Policy applies to information we collect:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">when you visit our website;</li>
          <li className="pl-2">when you create an account or use the Service;</li>
          <li className="pl-2">when you use voice or microphone-enabled features;</li>
          <li className="pl-2">when you connect repositories, coding tools, third-party accounts, or integrations;</li>
          <li className="pl-2">when you communicate with us;</li>
          <li className="pl-2">when we receive information from vendors, service providers, analytics providers, payment processors, or third-party integrations; and</li>
          <li className="pl-2">when we otherwise collect information in connection with operating, improving, protecting, and developing the Service.</li>
        </ul>
        <p>This Privacy Policy does not apply to third-party websites, products, services, or integrations that are subject to their own privacy policies and terms.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">2. Information We Collect</h2>
        <p>We may collect, receive, generate, infer, store, and process the following categories of information.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">2.1 Account and Contact Information</h3>
        <p>This may include:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">your name;</li>
          <li className="pl-2">email address;</li>
          <li className="pl-2">account credentials or authentication-related information;</li>
          <li className="pl-2">account preferences and settings;</li>
          <li className="pl-2">billing contact information; and</li>
          <li className="pl-2">any information you provide when contacting us.</li>
        </ul>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">2.2 Payment and Transaction Information</h3>
        <p>If you purchase a subscription or otherwise pay for the Service, we and our payment providers may process billing and transaction information, such as:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">billing address;</li>
          <li className="pl-2">subscription plan details;</li>
          <li className="pl-2">payment status;</li>
          <li className="pl-2">invoices, receipts, and transaction history; and</li>
          <li className="pl-2">limited payment-related metadata.</li>
        </ul>
        <p>We generally rely on third-party payment processors to handle payment card and related payment information.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">2.3 Voice, Audio, and Recording Information</h3>
        <p>When you use voice-enabled functionality, we may collect and process:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">microphone audio;</li>
          <li className="pl-2">voice recordings;</li>
          <li className="pl-2">transcripts;</li>
          <li className="pl-2">timing, session, and interaction metadata;</li>
          <li className="pl-2">annotations and quality review data; and</li>
          <li className="pl-2">derivative data generated from recordings or transcripts.</li>
        </ul>
        <p>After onboarding and acceptance of our Terms, microphone audio may be recorded during active sessions.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">2.4 Inputs, Prompts, Code, Repositories, and User Content</h3>
        <p>We may collect and process information you submit to or connect with the Service, including:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">prompts, instructions, chats, and requests;</li>
          <li className="pl-2">source code, files, folders, repositories, snippets, commits, diffs, configurations, logs, terminals, outputs, and related materials;</li>
          <li className="pl-2">project information, settings, and metadata;</li>
          <li className="pl-2">content you upload, paste, dictate, type, connect, sync, or otherwise make available; and</li>
          <li className="pl-2">data associated with connected development tools, repositories, cloud environments, coding agents, and related systems.</li>
        </ul>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">2.5 Device, Technical, and Usage Information</h3>
        <p>We may automatically collect information such as:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">IP address;</li>
          <li className="pl-2">browser type and version;</li>
          <li className="pl-2">device type and identifiers;</li>
          <li className="pl-2">operating system;</li>
          <li className="pl-2">language and time zone settings;</li>
          <li className="pl-2">log data;</li>
          <li className="pl-2">pages viewed and features used;</li>
          <li className="pl-2">timestamps, session information, clicks, navigation paths, and interaction data;</li>
          <li className="pl-2">crash reports, diagnostics, debugging data, and performance metrics; and</li>
          <li className="pl-2">approximate location inferred from IP address.</li>
        </ul>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">2.6 Cookies and Similar Technologies</h3>
        <p>We may use cookies, pixels, SDKs, local storage, and similar technologies to operate the Service, remember preferences, authenticate users, analyze usage, secure the Service, and improve performance.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">2.7 Information from Third Parties</h3>
        <p>We may receive information from:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">third-party coding tools and agents;</li>
          <li className="pl-2">model providers and voice providers;</li>
          <li className="pl-2">repository providers and cloud platforms;</li>
          <li className="pl-2">authentication providers;</li>
          <li className="pl-2">analytics providers;</li>
          <li className="pl-2">payment processors;</li>
          <li className="pl-2">customer support tools;</li>
          <li className="pl-2">contractors and service providers; and</li>
          <li className="pl-2">other third parties you connect to or use with the Service.</li>
        </ul>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">2.8 Inferred and Derived Information</h3>
        <p>We may create or infer additional information from the data we collect, including:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">usage patterns;</li>
          <li className="pl-2">behavioral analytics;</li>
          <li className="pl-2">performance metrics;</li>
          <li className="pl-2">preferences and product interest signals;</li>
          <li className="pl-2">transcripts, summaries, annotations, classifications, embeddings, vectors, or other machine-generated representations;</li>
          <li className="pl-2">service integrity and fraud signals; and</li>
          <li className="pl-2">product improvement and research data.</li>
        </ul>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">3. How We Use Information</h2>
        <p>We may use personal information and other data for any lawful purpose, including to:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">provide, operate, maintain, host, support, and administer the Service;</li>
          <li className="pl-2">authenticate users and manage accounts;</li>
          <li className="pl-2">process subscriptions, payments, overages, and billing-related activities;</li>
          <li className="pl-2">process prompts, instructions, code, repositories, voice input, and other content to generate outputs and perform requested actions;</li>
          <li className="pl-2">record, transcribe, analyze, and review microphone audio during active sessions;</li>
          <li className="pl-2">enable connected tools, integrations, repositories, development environments, automations, and third-party services;</li>
          <li className="pl-2">improve, debug, monitor, evaluate, secure, and develop the Service and related products;</li>
          <li className="pl-2">develop new features, workflows, models, tools, and technologies;</li>
          <li className="pl-2">conduct analytics, research, testing, quality assurance, product improvement, and internal business operations;</li>
          <li className="pl-2">train, tune, evaluate, improve, and develop machine learning models, AI systems, speech systems, automation systems, and related technologies, whether by us or with vendors acting on our behalf;</li>
          <li className="pl-2">detect, investigate, prevent, and address fraud, abuse, security incidents, misuse, harmful activity, technical problems, and policy violations;</li>
          <li className="pl-2">enforce our Terms and other policies;</li>
          <li className="pl-2">communicate with you about the Service, updates, notices, billing, security, support, and administrative matters;</li>
          <li className="pl-2">send service-related messages and, where permitted by law, marketing or promotional communications;</li>
          <li className="pl-2">comply with legal obligations, lawful requests, court orders, and regulatory requirements; and</li>
          <li className="pl-2">protect the rights, property, safety, and interests of Walk and Code, our users, vendors, service providers, and others.</li>
        </ul>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">4. Legal Bases for Processing</h2>
        <p>To the extent applicable under laws such as the GDPR or UK GDPR, we may process personal data on the following legal bases:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">performance of a contract;</li>
          <li className="pl-2">compliance with legal obligations;</li>
          <li className="pl-2">our legitimate interests, including operating, securing, improving, and developing the Service and our business;</li>
          <li className="pl-2">consent, where required or obtained; and</li>
          <li className="pl-2">other lawful bases available under applicable law.</li>
        </ul>
        <p>Where we rely on consent, you may withdraw it where permitted by law, but this will not affect processing already undertaken and may affect your ability to use parts of the Service.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">5. Voice Recording and Microphone Data</h2>
        <p>The Service includes voice-enabled features. By using voice-enabled features after onboarding and acceptance of our Terms, you acknowledge that microphone audio may be recorded during active sessions.</p>
        <p>We may:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">collect and store microphone recordings;</li>
          <li className="pl-2">create and store transcripts;</li>
          <li className="pl-2">review recordings and transcripts using automated systems and human reviewers;</li>
          <li className="pl-2">use recordings, transcripts, metadata, and derivative data for service operation, support, analytics, quality assurance, training, product improvement, research, abuse prevention, safety, and business purposes; and</li>
          <li className="pl-2">share or store such data with third-party service providers, cloud vendors, infrastructure providers, model providers, contractors, and analytics providers.</li>
        </ul>
        <p>Recordings, transcripts, metadata, and related derivative data may be retained indefinitely unless and until you explicitly request deletion by emailing hello@walkandcode.com, subject to our right to retain information for legal, security, operational, backup, compliance, dispute, fraud prevention, product integrity, and business purposes.</p>
        <p>You are solely responsible for ensuring that your use of the Service, including any recording of your microphone audio, complies with applicable law and any obligations you may owe to others.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">6. How We Share Information</h2>
        
        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">6.1 Affiliates and Corporate Group Members</h3>
        <p>We may share information with our affiliates, subsidiaries, parent entities, successors, or related companies.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">6.2 Service Providers and Vendors</h3>
        <p>We may share information with vendors, contractors, consultants, cloud providers, hosting providers, model providers, speech and transcription providers, repository and tooling providers, analytics providers, payment processors, customer support providers, security providers, communications providers, and other service providers that help us operate, improve, secure, or develop the Service.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">6.3 Third-Party Integrations and Connected Services</h3>
        <p>If you connect third-party accounts, repositories, tools, environments, or services, information may be shared with and received from those third parties as necessary to enable the Service.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">6.4 Legal, Compliance, and Protection Purposes</h3>
        <p>We may disclose information where we believe it is necessary or appropriate to:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">comply with applicable law, regulation, court order, subpoena, legal process, or governmental request;</li>
          <li className="pl-2">enforce our Terms or other policies;</li>
          <li className="pl-2">detect, investigate, or prevent fraud, abuse, security incidents, illegal activity, or policy violations;</li>
          <li className="pl-2">protect the rights, property, safety, and interests of Walk and Code, our users, vendors, service providers, or others; or</li>
          <li className="pl-2">establish, exercise, or defend legal claims.</li>
        </ul>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">6.5 Corporate Transactions</h3>
        <p>We may disclose or transfer information in connection with an actual or proposed merger, acquisition, financing, asset sale, bankruptcy, reorganization, dissolution, or similar transaction.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">6.6 With Your Direction or Consent</h3>
        <p>We may share information where you direct us to do so or otherwise consent.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">7. Data Retention</h2>
        <p>We retain personal information and other data for as long as we determine is necessary or appropriate for the purposes described in this Privacy Policy, including to provide the Service, maintain accounts, improve products, develop technologies, maintain backups, satisfy legal obligations, resolve disputes, prevent fraud and abuse, enforce our agreements, and protect our business.</p>
        <p>Some categories of data, including recordings, transcripts, logs, account history, code, chats, prompts, metadata, analytics, and derivative data, may be retained indefinitely unless we decide otherwise or you submit a deletion request that we choose to honor to the extent required by law or our policies.</p>
        <p>Even if you request deletion or close your account, we may retain information as permitted or required by law, for security, legal, tax, accounting, backup, operational, compliance, dispute resolution, fraud prevention, abuse prevention, model integrity, product improvement, and business continuity purposes.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">8. Data Deletion Requests</h2>
        <p>You may request deletion of certain data by emailing hello@walkandcode.com.</p>
        <p>We may require verification before processing a request. We may deny, limit, or delay a request where permitted by law, where we cannot verify the request, where deletion is technically infeasible, or where retention is necessary or appropriate for legal, security, operational, backup, fraud prevention, abuse prevention, dispute, compliance, product integrity, or business purposes.</p>
        <p>Deletion from active systems may not result in immediate deletion from backups, logs, archives, caches, derived datasets, or systems maintained by our vendors.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">9. Cookies and Similar Technologies</h2>
        <p>We may use cookies and similar technologies for authentication, security, fraud prevention, session management, preferences, analytics, diagnostics, measurement, performance, and product improvement.</p>
        <p>You may be able to manage certain cookie settings through your browser or device settings, but disabling cookies may affect functionality.</p>
        <p>We may publish a separate Cookie Policy in the future. If we do, it will supplement this Privacy Policy.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">10. Analytics and Tracking</h2>
        <p>We may use third-party analytics and related tools to understand how users interact with the Service, improve the Service, monitor performance, detect issues, and support marketing or product decisions.</p>
        <p>These tools may collect information such as IP address, device information, browser information, pages viewed, user actions, session duration, referral information, and identifiers.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">11. Security</h2>
        <p>We use administrative, technical, organizational, and physical measures designed to help protect information. However, no method of transmission, storage, or processing is completely secure, and we do not guarantee the security, confidentiality, or integrity of any information.</p>
        <p>You use the Service and transmit information at your own risk.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">12. International Data Transfers</h2>
        <p>We and our vendors may process, store, and transfer information in the United States and in other countries where we or our service providers operate.</p>
        <p>Those jurisdictions may have data protection laws that differ from those of your jurisdiction. By using the Service, you acknowledge that your information may be transferred to, stored in, and processed in jurisdictions outside your place of residence.</p>
        <p>Where required by applicable law, we may rely on lawful transfer mechanisms.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">13. Children&rsquo;s Privacy</h2>
        <p>The Service is not intended for children, and we do not intend for anyone under 18 to use the Service. If we learn that we have collected personal information from a person under 18 in violation of applicable law, we may delete that information and terminate the associated account.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">14. Your Privacy Rights</h2>
        <p>Depending on where you live, you may have certain rights under applicable privacy laws, which may include the right to:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">request access to certain personal information;</li>
          <li className="pl-2">request correction of inaccurate information;</li>
          <li className="pl-2">request deletion of certain information;</li>
          <li className="pl-2">object to or restrict certain processing;</li>
          <li className="pl-2">withdraw consent where processing is based on consent;</li>
          <li className="pl-2">request portability of certain information; and</li>
          <li className="pl-2">appeal certain privacy decisions, where applicable.</li>
        </ul>
        <p>These rights are not absolute and may be limited by law. To exercise rights, email hello@walkandcode.com. We may need to verify your identity before responding.</p>
        <p>We will not discriminate against you for exercising rights granted by applicable law, except as permitted by law.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">15. California Privacy Disclosures</h2>
        <p>If you are a California resident, this section provides additional disclosures under applicable California privacy laws.</p>
        
        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">15.1 Categories of Personal Information We Collect</h3>
        <p>In the preceding 12 months, we may have collected the following categories of personal information:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">identifiers;</li>
          <li className="pl-2">customer records information;</li>
          <li className="pl-2">commercial information;</li>
          <li className="pl-2">internet or other electronic network activity information;</li>
          <li className="pl-2">audio information;</li>
          <li className="pl-2">professional or employment-related information if you choose to provide it;</li>
          <li className="pl-2">inferences drawn from personal information; and</li>
          <li className="pl-2">other information that relates to or is reasonably capable of being associated with you.</li>
        </ul>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">15.2 Sources of Personal Information</h3>
        <p>We collect personal information from:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">you directly;</li>
          <li className="pl-2">your devices and browsers;</li>
          <li className="pl-2">your use of the Service;</li>
          <li className="pl-2">third-party integrations and connected services;</li>
          <li className="pl-2">vendors and service providers; and</li>
          <li className="pl-2">analytics, payment, authentication, and support providers.</li>
        </ul>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">15.3 Purposes for Collection, Use, and Disclosure</h3>
        <p>We collect, use, disclose, and otherwise process personal information for the purposes described in this Privacy Policy, including operating the Service, processing voice and code inputs, improving products, model training and development, analytics, research, fraud prevention, support, billing, legal compliance, and enforcement.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">15.4 Sharing and Disclosure</h3>
        <p>We may disclose personal information to service providers, contractors, affiliates, analytics providers, cloud vendors, model providers, payment processors, support providers, legal authorities, and others as described in this Privacy Policy.</p>
        <p>We do not sell personal information for money in the traditional sense. However, some privacy laws define &ldquo;sale,&rdquo; &ldquo;share,&rdquo; or similar terms broadly. To the extent applicable law characterizes certain analytics, advertising, or related disclosures as a sale or sharing, you may contact us at hello@walkandcode.com regarding your applicable rights.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">15.5 Sensitive Information</h3>
        <p>We may collect and process audio recordings, transcripts, account credentials, payment-related information, precise codebase content, repository information, and other potentially sensitive information as necessary to operate, improve, secure, and develop the Service.</p>
        <p>We do not use or disclose sensitive personal information for purposes other than those permitted by applicable law and the business purposes described in this Privacy Policy, except where you direct us to do so or where otherwise permitted by law.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">16. Do Not Track</h2>
        <p>Some browsers transmit &ldquo;Do Not Track&rdquo; signals. Because there is no universally accepted standard for responding to such signals, we do not currently respond to them.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">17. Third-Party Services</h2>
        <p>The Service may contain links to, connect with, or interoperate with third-party services. We are not responsible for the privacy, security, or data practices of those third parties. Your use of third-party services is governed by their own terms and policies.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">18. Changes to This Privacy Policy</h2>
        <p>We may update this Privacy Policy at any time in our sole discretion. The updated version becomes effective when posted, unless we state otherwise. Your continued use of the Service after an updated Privacy Policy becomes effective means you acknowledge the updated Privacy Policy.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">19. Contact Us</h2>
        <p>If you have questions or requests regarding this Privacy Policy, contact:</p>
        <p className="mt-4">
          <strong className="text-foreground">Spenat Labs Inc. (d/b/a Walk and Code)</strong><br />
          Email: <a href="mailto:hello@walkandcode.com" className="text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors">hello@walkandcode.com</a>
        </p>
      </div>
    </div>
  )
}
