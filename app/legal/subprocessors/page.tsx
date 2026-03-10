import React from 'react'

export default function SubprocessorsPage() {
  return (
    <div className="space-y-8 max-w-3xl pb-16">
      <div className="border-b border-border/50 pb-6">
        <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-foreground mb-3">Subprocessor List</h1>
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
          This Subprocessor List identifies third-party subprocessors that Spenat Labs Inc. (d/b/a Walk and Code) (&ldquo;Walk and Code&rdquo;) may use to process customer data and personal data on behalf of customers in connection with the Walk and Code services.
        </p>
        <p>
          This list is provided for transparency and may be updated from time to time as our services, vendors, infrastructure, and operations evolve. Use of a vendor in a category below does not mean that every vendor is used for every customer or every feature.
        </p>

        <div className="bg-secondary/30 border border-border/50 rounded-xl p-6 my-8">
          <h3 className="font-semibold text-foreground mb-2">Important Note</h3>
          <p className="text-sm">
            This list is based on the vendor information currently provided to us and should be reviewed periodically to ensure it remains accurate as your stack evolves.
          </p>
        </div>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">How to Read This List</h2>
        <p>For each subprocessor, we generally identify:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">the subprocessor name;</li>
          <li className="pl-2">the service or processing purpose;</li>
          <li className="pl-2">the category of data involved; and</li>
          <li className="pl-2">the primary processing location, if known.</li>
        </ul>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-6 tracking-tight">Current Subprocessors</h2>

        <div className="space-y-12">
          {/* Section 1 */}
          <section>
            <h3 className="text-lg font-semibold text-foreground mb-4">1. Cloud Hosting and Infrastructure</h3>
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full text-sm text-left">
                <thead className="bg-secondary/50 text-foreground text-xs uppercase border-b border-border">
                  <tr>
                    <th className="px-4 py-3 font-medium">Subprocessor</th>
                    <th className="px-4 py-3 font-medium">Purpose</th>
                    <th className="px-4 py-3 font-medium">Categories of Data Processed</th>
                    <th className="px-4 py-3 font-medium">Primary Processing Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Amazon Web Services, Inc. (AWS)</td>
                    <td className="px-4 py-4">Cloud hosting, compute, storage, networking, backups, infrastructure operations, database hosting</td>
                    <td className="px-4 py-4 text-xs">Account data, code, repositories, prompts, chats, recordings, transcripts, logs, metadata, usage data, support data</td>
                    <td className="px-4 py-4">United States / other regions as configured</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Vercel Inc.</td>
                    <td className="px-4 py-4">Web application hosting, deployment, edge delivery, performance, frontend infrastructure</td>
                    <td className="px-4 py-4 text-xs">Account data, application data, logs, metadata, usage data, support data</td>
                    <td className="px-4 py-4">United States / global</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 2 */}
          <section>
            <h3 className="text-lg font-semibold text-foreground mb-4">2. Database and Storage Providers</h3>
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full text-sm text-left">
                <thead className="bg-secondary/50 text-foreground text-xs uppercase border-b border-border">
                  <tr>
                    <th className="px-4 py-3 font-medium">Subprocessor</th>
                    <th className="px-4 py-3 font-medium">Purpose</th>
                    <th className="px-4 py-3 font-medium">Categories of Data Processed</th>
                    <th className="px-4 py-3 font-medium">Primary Processing Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Amazon Web Services, Inc. (AWS)</td>
                    <td className="px-4 py-4">Data storage, object storage, backups, operational storage</td>
                    <td className="px-4 py-4 text-xs">Account data, code, prompts, chats, recordings, transcripts, logs, metadata, usage data</td>
                    <td className="px-4 py-4">United States / other regions as configured</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Amazon DynamoDB (via AWS)</td>
                    <td className="px-4 py-4">Managed database services</td>
                    <td className="px-4 py-4 text-xs">Account data, metadata, prompts, chats, transcripts, logs, usage data, operational records</td>
                    <td className="px-4 py-4">United States / other regions as configured</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 3 */}
          <section>
            <h3 className="text-lg font-semibold text-foreground mb-4">3. AI / Model Providers</h3>
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full text-sm text-left">
                <thead className="bg-secondary/50 text-foreground text-xs uppercase border-b border-border">
                  <tr>
                    <th className="px-4 py-3 font-medium">Subprocessor</th>
                    <th className="px-4 py-3 font-medium">Purpose</th>
                    <th className="px-4 py-3 font-medium">Categories of Data Processed</th>
                    <th className="px-4 py-3 font-medium">Primary Processing Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">OpenAI, L.L.C. / affiliates</td>
                    <td className="px-4 py-4">AI model inference, generation, coding assistance, prompt and output processing, audio processing</td>
                    <td className="px-4 py-4 text-xs">Prompts, chats, instructions, code, repository content, transcripts, metadata, outputs, audio inputs</td>
                    <td className="px-4 py-4">United States / as provided by vendor</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Anthropic, PBC</td>
                    <td className="px-4 py-4">AI model inference, coding assistance, prompt and output processing</td>
                    <td className="px-4 py-4 text-xs">Prompts, chats, instructions, code, repository content, transcripts, metadata, outputs</td>
                    <td className="px-4 py-4">United States / as provided by vendor</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Moonshot AI (Kimi)</td>
                    <td className="px-4 py-4">AI model inference, generation, coding assistance, prompt and output processing</td>
                    <td className="px-4 py-4 text-xs">Prompts, chats, instructions, code, repository content, transcripts, metadata, outputs</td>
                    <td className="px-4 py-4">As provided by vendor</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Meta Platforms, Inc. / affiliates</td>
                    <td className="px-4 py-4">AI model access, inference, generation, and related processing where used through hosted offerings or integrations</td>
                    <td className="px-4 py-4 text-xs">Prompts, chats, instructions, code, repository content, transcripts, metadata, outputs</td>
                    <td className="px-4 py-4">As provided by vendor</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">xAI</td>
                    <td className="px-4 py-4">AI model inference, generation, coding assistance, prompt and output processing</td>
                    <td className="px-4 py-4 text-xs">Prompts, chats, instructions, code, repository content, transcripts, metadata, outputs</td>
                    <td className="px-4 py-4">As provided by vendor</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">DeepSeek</td>
                    <td className="px-4 py-4">AI model inference, generation, coding assistance, prompt and output processing</td>
                    <td className="px-4 py-4 text-xs">Prompts, chats, instructions, code, repository content, transcripts, metadata, outputs</td>
                    <td className="px-4 py-4">As provided by vendor</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Google LLC / Google Cloud</td>
                    <td className="px-4 py-4">AI model inference, speech processing, transcription, and related AI services</td>
                    <td className="px-4 py-4 text-xs">Prompts, chats, instructions, code, repository content, transcripts, metadata, outputs, audio inputs</td>
                    <td className="px-4 py-4">United States / global / as provided by vendor</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Other AI and model providers engaged by Walk and Code from time to time</td>
                    <td className="px-4 py-4">AI model inference, generation, ranking, routing, multimodal processing, coding assistance, and related features</td>
                    <td className="px-4 py-4 text-xs">Prompts, chats, instructions, code, repository content, transcripts, metadata, outputs, audio inputs</td>
                    <td className="px-4 py-4">As provided by vendor</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 4 */}
          <section>
            <h3 className="text-lg font-semibold text-foreground mb-4">4. Voice, Audio, and Transcription Providers</h3>
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full text-sm text-left">
                <thead className="bg-secondary/50 text-foreground text-xs uppercase border-b border-border">
                  <tr>
                    <th className="px-4 py-3 font-medium">Subprocessor</th>
                    <th className="px-4 py-3 font-medium">Purpose</th>
                    <th className="px-4 py-3 font-medium">Categories of Data Processed</th>
                    <th className="px-4 py-3 font-medium">Primary Processing Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Soniox Inc.</td>
                    <td className="px-4 py-4">Speech-to-text and transcription services</td>
                    <td className="px-4 py-4 text-xs">Microphone recordings, transcripts, session metadata, audio-derived data</td>
                    <td className="px-4 py-4">As provided by vendor</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">ElevenLabs, Inc.</td>
                    <td className="px-4 py-4">Text-to-speech, voice synthesis, voice generation, audio processing</td>
                    <td className="px-4 py-4 text-xs">Text inputs, generated outputs, audio data, session metadata</td>
                    <td className="px-4 py-4">As provided by vendor</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Deepgram, Inc.</td>
                    <td className="px-4 py-4">Speech-to-text, transcription, audio intelligence</td>
                    <td className="px-4 py-4 text-xs">Microphone recordings, transcripts, session metadata, audio-derived data</td>
                    <td className="px-4 py-4">As provided by vendor</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">AssemblyAI, Inc.</td>
                    <td className="px-4 py-4">Speech-to-text, transcription, audio analysis</td>
                    <td className="px-4 py-4 text-xs">Microphone recordings, transcripts, session metadata, audio-derived data</td>
                    <td className="px-4 py-4">As provided by vendor</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">OpenAI, L.L.C. / affiliates</td>
                    <td className="px-4 py-4">Audio processing, speech-to-text, text-to-speech, multimodal processing</td>
                    <td className="px-4 py-4 text-xs">Microphone recordings, transcripts, prompts, outputs, metadata</td>
                    <td className="px-4 py-4">United States / as provided by vendor</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Google LLC / Google Cloud</td>
                    <td className="px-4 py-4">Audio processing, speech-to-text, text-to-speech, related AI services</td>
                    <td className="px-4 py-4 text-xs">Microphone recordings, transcripts, prompts, outputs, metadata</td>
                    <td className="px-4 py-4">United States / global / as provided by vendor</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Other voice, speech, and transcription vendors</td>
                    <td className="px-4 py-4">Voice processing, speech recognition, synthesis, transcription, audio analytics</td>
                    <td className="px-4 py-4 text-xs">Microphone recordings, transcripts, prompts, outputs, metadata</td>
                    <td className="px-4 py-4">As provided by vendor</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 5, 6, 7, 8, 9 */}
          <section>
            <h3 className="text-lg font-semibold text-foreground mb-4">5. Authentication and Identity Providers</h3>
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full text-sm text-left">
                <thead className="bg-secondary/50 text-foreground text-xs uppercase border-b border-border">
                  <tr>
                    <th className="px-4 py-3 font-medium">Subprocessor</th>
                    <th className="px-4 py-3 font-medium">Purpose</th>
                    <th className="px-4 py-3 font-medium">Categories of Data Processed</th>
                    <th className="px-4 py-3 font-medium">Primary Processing Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Amazon Cognito (via AWS)</td>
                    <td className="px-4 py-4">User authentication, login, account access, identity and session management</td>
                    <td className="px-4 py-4 text-xs">Name, email, account identifiers, login/session data, authentication metadata</td>
                    <td className="px-4 py-4">United States / other regions as configured</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-foreground mb-4">6. Payments and Billing</h3>
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full text-sm text-left">
                <thead className="bg-secondary/50 text-foreground text-xs uppercase border-b border-border">
                  <tr>
                    <th className="px-4 py-3 font-medium">Subprocessor</th>
                    <th className="px-4 py-3 font-medium">Purpose</th>
                    <th className="px-4 py-3 font-medium">Categories of Data Processed</th>
                    <th className="px-4 py-3 font-medium">Primary Processing Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Stripe, Inc.</td>
                    <td className="px-4 py-4">Payment processing, subscriptions, invoicing, billing operations, fraud prevention</td>
                    <td className="px-4 py-4 text-xs">Billing data, payment metadata, subscription data, transaction history, customer contact data</td>
                    <td className="px-4 py-4">United States / global</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-foreground mb-4">7. Analytics, Session Replay, Error Monitoring, and Observability</h3>
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full text-sm text-left">
                <thead className="bg-secondary/50 text-foreground text-xs uppercase border-b border-border">
                  <tr>
                    <th className="px-4 py-3 font-medium">Subprocessor</th>
                    <th className="px-4 py-3 font-medium">Purpose</th>
                    <th className="px-4 py-3 font-medium">Categories of Data Processed</th>
                    <th className="px-4 py-3 font-medium">Primary Processing Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Better Stack, Inc. / Better Uptime</td>
                    <td className="px-4 py-4">Logging, uptime monitoring, observability, incident monitoring</td>
                    <td className="px-4 py-4 text-xs">Logs, metadata, uptime and infrastructure data, limited diagnostic data</td>
                    <td className="px-4 py-4">As provided by vendor</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Sentry (Functional Software, Inc.)</td>
                    <td className="px-4 py-4">Error tracking, performance monitoring, debugging</td>
                    <td className="px-4 py-4 text-xs">Logs, device/browser info, usage metadata, crash/performance diagnostics, limited content in error traces</td>
                    <td className="px-4 py-4">United States / as provided by vendor</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Datadog, Inc.</td>
                    <td className="px-4 py-4">Infrastructure monitoring, observability, logging, performance and security monitoring</td>
                    <td className="px-4 py-4 text-xs">Logs, usage metadata, infrastructure data, diagnostic information</td>
                    <td className="px-4 py-4">United States / global</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">PostHog, Inc.</td>
                    <td className="px-4 py-4">Product analytics, event tracking, feature usage, session analysis</td>
                    <td className="px-4 py-4 text-xs">Device data, usage data, clicks, session data, metadata, IP address, diagnostic data</td>
                    <td className="px-4 py-4">United States / EU / as configured</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Mixpanel, Inc.</td>
                    <td className="px-4 py-4">Product analytics, behavioral analytics, retention and engagement measurement</td>
                    <td className="px-4 py-4 text-xs">Device data, usage data, clicks, session data, metadata, IP address, diagnostic data</td>
                    <td className="px-4 py-4">United States / global</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Amplitude, Inc.</td>
                    <td className="px-4 py-4">Product analytics, event measurement, feature adoption analysis</td>
                    <td className="px-4 py-4 text-xs">Device data, usage data, clicks, session data, metadata, IP address, diagnostic data</td>
                    <td className="px-4 py-4">United States / global</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-foreground mb-4">8. Communications, Transactional Email, and Customer Support</h3>
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full text-sm text-left">
                <thead className="bg-secondary/50 text-foreground text-xs uppercase border-b border-border">
                  <tr>
                    <th className="px-4 py-3 font-medium">Subprocessor</th>
                    <th className="px-4 py-3 font-medium">Purpose</th>
                    <th className="px-4 py-3 font-medium">Categories of Data Processed</th>
                    <th className="px-4 py-3 font-medium">Primary Processing Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Resend, Inc.</td>
                    <td className="px-4 py-4">Transactional email, onboarding emails, product notices, service communications</td>
                    <td className="px-4 py-4 text-xs">Name, email, message metadata, communication history</td>
                    <td className="px-4 py-4">As provided by vendor</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">Zendesk, Inc.</td>
                    <td className="px-4 py-4">Customer support, support ticketing, issue resolution, customer communications</td>
                    <td className="px-4 py-4 text-xs">Name, email, support communications, account metadata, troubleshooting data</td>
                    <td className="px-4 py-4">United States / global</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">SendGrid, Inc. / Twilio</td>
                    <td className="px-4 py-4">Transactional and support-related email delivery</td>
                    <td className="px-4 py-4 text-xs">Name, email, message metadata, communication history</td>
                    <td className="px-4 py-4">United States / global</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-foreground mb-4">9. Repository and Integration Providers</h3>
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full text-sm text-left">
                <thead className="bg-secondary/50 text-foreground text-xs uppercase border-b border-border">
                  <tr>
                    <th className="px-4 py-3 font-medium">Subprocessor</th>
                    <th className="px-4 py-3 font-medium">Purpose</th>
                    <th className="px-4 py-3 font-medium">Categories of Data Processed</th>
                    <th className="px-4 py-3 font-medium">Primary Processing Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="px-4 py-4 font-medium text-foreground">GitHub, Inc. / Microsoft</td>
                    <td className="px-4 py-4">Repository integration, code access, workflow integration, metadata sync</td>
                    <td className="px-4 py-4 text-xs">Repository metadata, code, diffs, commits, access tokens, integration metadata</td>
                    <td className="px-4 py-4">United States / global</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">Customer Data Categories Potentially Processed by Subprocessors</h2>
        <p>Depending on the feature used and vendor involved, subprocessors may process some or all of the following:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">account and contact information;</li>
          <li className="pl-2">billing and subscription information;</li>
          <li className="pl-2">prompts, chats, instructions, and outputs;</li>
          <li className="pl-2">source code, repositories, diffs, files, logs, and configurations;</li>
          <li className="pl-2">microphone recordings, transcripts, and related metadata;</li>
          <li className="pl-2">device information, IP addresses, session data, and usage analytics;</li>
          <li className="pl-2">support requests and communications; and</li>
          <li className="pl-2">operational, security, debugging, and diagnostic data.</li>
        </ul>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">Geographic Processing</h2>
        <p>Customer data may be processed in the United States and in other jurisdictions where Walk and Code or its subprocessors operate or maintain infrastructure. Exact locations may vary depending on product configuration, vendor architecture, routing, and customer settings.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">How We Update This List</h2>
        <p>We may update this Subprocessor List from time to time to reflect changes to our vendors, infrastructure, product features, or operations. Updated versions become effective when posted or otherwise made available, unless we state otherwise.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">Contact</h2>
        <p>If you have questions about this Subprocessor List, contact:</p>
        <p className="mt-4">
          <strong className="text-foreground">Spenat Labs Inc. (d/b/a Walk and Code)</strong><br />
          Email: <a href="mailto:hello@walkandcode.com" className="text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors">hello@walkandcode.com</a>
        </p>
      </div>
    </div>
  )
}
