import React from 'react'

export default function DPAPage() {
  return (
    <div className="space-y-8 max-w-3xl pb-16">
      <div className="border-b border-border/50 pb-6">
        <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-foreground mb-3">Data Processing Addendum</h1>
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
          This Data Processing Addendum (this &ldquo;DPA&rdquo;) forms part of and supplements the agreement between Spenat Labs Inc. (d/b/a Walk and Code) (&ldquo;Walk and Code,&rdquo; &ldquo;Company,&rdquo; &ldquo;Processor,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) and the customer entity agreeing to this DPA (&ldquo;Customer&rdquo; or &ldquo;Controller&rdquo;) for the provision of Walk and Code services (the &ldquo;Agreement&rdquo;).
        </p>
        <p>
          This DPA applies where and to the extent Walk and Code processes Personal Data on behalf of Customer as a processor or service provider in connection with the Services under the Agreement.
        </p>
        <p>
          If there is a conflict between this DPA and the Agreement, this DPA controls with respect to the subject matter of this DPA. Capitalized terms not defined in this DPA have the meanings given in the Agreement.
        </p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">1. Definitions</h2>
        <p>For purposes of this DPA:</p>
        <ul className="space-y-3">
          <li><strong>&ldquo;Applicable Data Protection Law&rdquo;</strong> means any law or regulation applicable to the processing of Personal Data under the Agreement, including, where applicable, the EU GDPR, UK GDPR, Swiss data protection law, and U.S. state privacy laws.</li>
          <li><strong>&ldquo;Controller&rdquo;</strong> means the entity that determines the purposes and means of the processing of Personal Data. Where applicable under U.S. state privacy laws, this may include a business.</li>
          <li><strong>&ldquo;Customer Personal Data&rdquo;</strong> means Personal Data processed by Walk and Code on behalf of Customer in connection with the Services.</li>
          <li><strong>&ldquo;Data Subject&rdquo;</strong> means the identified or identifiable natural person to whom Personal Data relates.</li>
          <li><strong>&ldquo;Personal Data&rdquo;</strong> means information that is protected as personal data, personal information, or a similar term under Applicable Data Protection Law.</li>
          <li><strong>&ldquo;Process&rdquo; or &ldquo;Processing&rdquo;</strong> means any operation performed on Personal Data, whether or not by automated means, including collection, access, storage, use, disclosure, transfer, analysis, organization, adaptation, deletion, or destruction.</li>
          <li><strong>&ldquo;Processor&rdquo;</strong> means an entity that processes Personal Data on behalf of a Controller. Where applicable under U.S. state privacy laws, this may include a service provider or contractor.</li>
          <li><strong>&ldquo;Restricted Transfer&rdquo;</strong> means a transfer of Personal Data for which Applicable Data Protection Law requires an approved transfer mechanism.</li>
          <li><strong>&ldquo;Security Incident&rdquo;</strong> means a confirmed breach of security leading to the accidental or unlawful destruction, loss, alteration, unauthorized disclosure of, or access to Customer Personal Data processed by Walk and Code as Processor under this DPA. Security Incident does not include unsuccessful attempts or activities that do not compromise the security of Customer Personal Data, such as pings, scans, denial of service attempts, or firewall attacks.</li>
          <li><strong>&ldquo;Subprocessor&rdquo;</strong> means a third party engaged by Walk and Code to process Customer Personal Data on behalf of Customer in connection with the Services.</li>
        </ul>
        <p>The terms &ldquo;business,&rdquo; &ldquo;consumer,&rdquo; &ldquo;controller,&rdquo; &ldquo;processor,&rdquo; &ldquo;service provider,&rdquo; &ldquo;contractor,&rdquo; &ldquo;sell,&rdquo; &ldquo;share,&rdquo; and &ldquo;sensitive personal information&rdquo; shall have the meanings given in Applicable Data Protection Law where such law applies.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">2. Roles of the Parties</h2>
        <p>The parties agree that:</p>
        <ol className="list-decimal pl-6 space-y-2 marker:text-foreground/50">
          <li className="pl-2">Customer is the Controller of Customer Personal Data, except to the extent Customer acts as a Processor on behalf of another controller, in which case Customer represents that it is duly authorized to instruct Walk and Code on behalf of that controller.</li>
          <li className="pl-2">Walk and Code is the Processor or service provider of Customer Personal Data processed on behalf of Customer under the Agreement.</li>
          <li className="pl-2">Each party will comply with Applicable Data Protection Law as it applies to that party&rsquo;s role and processing activities.</li>
        </ol>
        <p className="mt-4">Customer remains solely responsible for:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">the lawfulness of the collection and use of Customer Personal Data;</li>
          <li className="pl-2">providing notices and obtaining consents, authorizations, and rights necessary for Walk and Code to process Customer Personal Data under the Agreement and this DPA;</li>
          <li className="pl-2">the accuracy, quality, and legality of Customer Personal Data and the means by which Customer acquired it; and</li>
          <li className="pl-2">its decisions, instructions, configurations, and use of the Services.</li>
        </ul>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">3. Subject Matter, Duration, Purpose, and Nature of Processing</h2>
        
        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">3.1 Subject Matter</h3>
        <p>The subject matter of the Processing is the provision of the Services under the Agreement.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">3.2 Duration</h3>
        <p>Walk and Code will process Customer Personal Data for the duration of the Agreement, and thereafter only for as long as necessary to comply with the Agreement, this DPA, our documented retention practices, legal obligations, dispute resolution needs, security purposes, backup processes, or as otherwise permitted by Applicable Data Protection Law.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">3.3 Purpose and Nature of Processing</h3>
        <p>Walk and Code may process Customer Personal Data as necessary to provide, operate, secure, support, maintain, improve, and develop the Services, including to:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">host, store, organize, retrieve, display, and transmit Customer Personal Data;</li>
          <li className="pl-2">enable account administration, authentication, billing, support, and access management;</li>
          <li className="pl-2">process prompts, code, repositories, voice inputs, transcripts, metadata, and related materials submitted through the Services;</li>
          <li className="pl-2">provide AI-assisted coding, voice, automation, and workflow features;</li>
          <li className="pl-2">monitor, detect, investigate, prevent, and remediate bugs, abuse, fraud, policy violations, and Security Incidents;</li>
          <li className="pl-2">conduct diagnostics, debugging, troubleshooting, service analytics, product quality review, and technical support;</li>
          <li className="pl-2">maintain backups, logs, archives, and disaster recovery systems;</li>
          <li className="pl-2">comply with law and enforce the Agreement; and</li>
          <li className="pl-2">otherwise process Customer Personal Data in accordance with Customer&rsquo;s documented instructions as reflected in the Agreement, this DPA, Customer&rsquo;s configuration of the Services, and Customer&rsquo;s use of the Services.</li>
        </ul>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">4. Categories of Data Subjects and Personal Data</h2>
        <p>The categories of Data Subjects and Personal Data processed under this DPA depend on Customer&rsquo;s use of the Services and may include the categories described in Annex 1.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">5. Customer Instructions</h2>
        <p>Walk and Code will process Customer Personal Data only on Customer&rsquo;s documented instructions, as set out in the Agreement, this DPA, and Customer&rsquo;s use and configuration of the Services, unless otherwise required by applicable law to which Walk and Code is subject. If Walk and Code is required by law to process Customer Personal Data for another purpose, Walk and Code will, to the extent legally permitted, inform Customer of that requirement before processing.</p>
        <p>Customer instructs Walk and Code to process Customer Personal Data as reasonably necessary to provide the Services and related support, security, maintenance, analytics, and operational functions described in the Agreement and this DPA.</p>
        <p>Walk and Code may refuse or suspend any instruction that it reasonably believes violates law, the Agreement, this DPA, or would create a material security, technical, or legal risk.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">6. Confidentiality</h2>
        <p>Walk and Code will ensure that persons authorized to process Customer Personal Data are subject to appropriate confidentiality obligations, whether contractual, statutory, or otherwise.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">7. Security Measures</h2>
        <p>Taking into account the state of the art, the costs of implementation, the nature, scope, context, and purposes of Processing, and the risks to individuals, Walk and Code will implement and maintain reasonable and appropriate technical and organizational measures designed to protect Customer Personal Data against accidental or unlawful destruction, loss, alteration, unauthorized disclosure, or unauthorized access.</p>
        <p>Such measures may include, as appropriate:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">access controls and least-privilege practices;</li>
          <li className="pl-2">authentication measures;</li>
          <li className="pl-2">network and infrastructure protections;</li>
          <li className="pl-2">encryption in transit and, where appropriate, at rest;</li>
          <li className="pl-2">logging and monitoring;</li>
          <li className="pl-2">backup and resilience measures;</li>
          <li className="pl-2">vulnerability management and patching practices;</li>
          <li className="pl-2">personnel confidentiality measures; and</li>
          <li className="pl-2">incident response procedures.</li>
        </ul>
        <p>Customer acknowledges that no security measure is perfect and that Walk and Code does not guarantee absolute security.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">8. Security Incident Notification</h2>
        <p>If Walk and Code becomes aware of a Security Incident, Walk and Code will notify Customer without undue delay after becoming aware of the Security Incident.</p>
        <p>Such notification may:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">describe the nature of the Security Incident, if known;</li>
          <li className="pl-2">describe the categories of Customer Personal Data affected, if known;</li>
          <li className="pl-2">describe measures taken or proposed to address the Security Incident; and</li>
          <li className="pl-2">provide information reasonably available to Walk and Code at the time.</li>
        </ul>
        <p>Walk and Code may provide information in phases as it becomes available.</p>
        <p>Walk and Code&rsquo;s notification of or response to a Security Incident is not an admission of fault or liability. Walk and Code will take such measures as it considers reasonable and appropriate to contain, investigate, and mitigate the Security Incident.</p>
        <p>Customer is solely responsible for determining whether to notify regulators, affected individuals, customers, employees, or any other persons, except where applicable law expressly requires Walk and Code to do so directly.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">9. Subprocessors</h2>
        <p>Customer authorizes Walk and Code to engage Subprocessors in connection with the Services.</p>
        <p>Walk and Code will impose data protection obligations on Subprocessors that are materially protective of Customer Personal Data and appropriate to the nature of the services provided by the Subprocessor.</p>
        <p>Walk and Code will remain responsible for the performance of its Subprocessors to the extent required by Applicable Data Protection Law.</p>
        <p>Walk and Code may update its Subprocessors from time to time. Walk and Code may make a current Subprocessor list available separately.</p>
        <p>If Applicable Data Protection Law gives Customer a right to object to a new Subprocessor, Customer must notify Walk and Code promptly and in writing with a reasonable, documented basis related to data protection. If the parties cannot resolve the objection in good faith, Walk and Code may, at its option, either: (a) instruct Customer to stop using the affected feature of the Services; or (b) terminate the affected portion of the Services without liability.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">10. Assistance with Data Subject Requests</h2>
        <p>Taking into account the nature of the Processing, Walk and Code will provide reasonable assistance to Customer, to the extent reasonably possible and appropriate, to help Customer respond to requests from Data Subjects exercising their rights under Applicable Data Protection Law.</p>
        <p>Customer remains solely responsible for responding to Data Subject requests and for determining whether a request is valid or legally required.</p>
        <p>If Walk and Code receives a Data Subject request relating to Customer Personal Data, Walk and Code may refer the requester to Customer or, where appropriate, notify Customer, unless prohibited by law.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">11. Assistance with Compliance</h2>
        <p>Taking into account the nature of Processing and the information available to Walk and Code, Walk and Code will provide reasonable assistance to Customer with Customer&rsquo;s compliance obligations under Applicable Data Protection Law where such obligations are directly applicable to Walk and Code&rsquo;s role as Processor under this DPA, including with respect to:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">security of processing;</li>
          <li className="pl-2">personal data breach notifications;</li>
          <li className="pl-2">data protection impact assessments; and</li>
          <li className="pl-2">prior consultations with supervisory authorities,</li>
        </ul>
        <p>in each case only to the extent required by Applicable Data Protection Law and reasonably feasible given the nature of the Services.</p>
        <p>Walk and Code may charge reasonable fees for assistance beyond what is legally required or beyond what is reasonably included in the Services.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">12. Audits and Information Rights</h2>
        <p>To the extent required by Applicable Data Protection Law, Walk and Code will make available to Customer information reasonably necessary to demonstrate Walk and Code&rsquo;s compliance with this DPA.</p>
        <p>If such information is not sufficient and Applicable Data Protection Law gives Customer an audit right, Customer may request an audit no more than once per twelve-month period, subject to the following conditions:</p>
        <ol className="list-decimal pl-6 space-y-2 marker:text-foreground/50">
          <li className="pl-2">the audit must be limited to matters directly relevant to Walk and Code&rsquo;s compliance with this DPA;</li>
          <li className="pl-2">Customer must provide at least thirty (30) days&rsquo; prior written notice;</li>
          <li className="pl-2">the audit must occur during normal business hours and in a manner that minimizes disruption;</li>
          <li className="pl-2">the audit must be conducted either by Walk and Code providing available audit materials or, if necessary, by an independent third-party auditor reasonably acceptable to Walk and Code and bound by confidentiality obligations;</li>
          <li className="pl-2">Customer must not access information of other customers, confidential information unrelated to this DPA, or systems not relevant to the audit;</li>
          <li className="pl-2">Customer will bear all costs of the audit; and</li>
          <li className="pl-2">Walk and Code may object to any audit scope or method that would create security, confidentiality, legal, or operational risk.</li>
        </ol>
        <p className="mt-4">Nothing in this Section requires Walk and Code to disclose trade secrets, vulnerability information, information that could compromise security, or information belonging to other customers or third parties.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">13. Return and Deletion</h2>
        <p>Upon termination or expiration of the Agreement, Walk and Code may delete or render inaccessible Customer Personal Data in accordance with the Agreement and its standard retention practices, unless applicable law requires retention.</p>
        <p>If Customer requests deletion and Walk and Code agrees to process the request, deletion may not occur immediately and may be delayed by backups, archives, logs, technical constraints, legal obligations, fraud prevention needs, security needs, dispute preservation, or other legitimate retention grounds.</p>
        <p>Notwithstanding anything to the contrary, Walk and Code may retain Customer Personal Data as permitted or required by law, for security, backup, disaster recovery, fraud prevention, abuse prevention, dispute resolution, legal compliance, enforcement, tax, accounting, and other legitimate business purposes, in each case subject to appropriate protections.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">14. International Data Transfers</h2>
        <p>Customer authorizes Walk and Code to transfer Customer Personal Data to the United States and other jurisdictions where Walk and Code or its Subprocessors operate, provided that Walk and Code complies with Applicable Data Protection Law regarding Restricted Transfers.</p>
        <p>Where required by Applicable Data Protection Law for a Restricted Transfer, the parties agree that the applicable transfer mechanism shall apply, including, as applicable:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">the European Commission Standard Contractual Clauses;</li>
          <li className="pl-2">the UK International Data Transfer Addendum or UK-approved addendum to the SCCs;</li>
          <li className="pl-2">the Swiss addendum or interpretation required under Swiss law; or</li>
          <li className="pl-2">another valid transfer mechanism recognized under Applicable Data Protection Law.</li>
        </ul>
        <p>To the extent applicable, the SCCs are incorporated by reference as follows:</p>
        <ol className="list-decimal pl-6 space-y-2 marker:text-foreground/50">
          <li className="pl-2">for transfers from Customer as controller to Walk and Code as processor, Module Two applies;</li>
          <li className="pl-2">for transfers from Customer as processor to Walk and Code as subprocessor, Module Three applies;</li>
          <li className="pl-2">the optional docking clause applies;</li>
          <li className="pl-2">the audit provisions are satisfied by the audit terms in Section 12 of this DPA;</li>
          <li className="pl-2">the technical and organizational measures are described in Section 7 and Annex 2;</li>
          <li className="pl-2">the list of Subprocessors is described in Section 9 and may be supplemented by a separate Subprocessor list; and</li>
          <li className="pl-2">the governing law and forum provisions of the SCCs will apply only as required by the SCCs.</li>
        </ol>
        <p className="mt-4">If a transfer mechanism is replaced, amended, invalidated, or supplemented, the parties will cooperate in good faith to implement an alternative lawful transfer mechanism where required.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">15. U.S. State Privacy Law Terms</h2>
        <p>To the extent U.S. state privacy laws apply to Customer Personal Data processed under this DPA, the parties agree that:</p>
        <ol className="list-decimal pl-6 space-y-2 marker:text-foreground/50">
          <li className="pl-2">Walk and Code is acting as a service provider or contractor, as applicable, with respect to such Customer Personal Data.</li>
          <li className="pl-2">Walk and Code will not sell or share Customer Personal Data, as those terms are defined under applicable U.S. state privacy laws, except as permitted by the Agreement, this DPA, or Customer&rsquo;s instructions.</li>
          <li className="pl-2">Walk and Code will not retain, use, or disclose Customer Personal Data outside of the direct business relationship with Customer except as permitted by Applicable Data Protection Law, the Agreement, or this DPA.</li>
          <li className="pl-2">Walk and Code may use Customer Personal Data for internal purposes permitted by Applicable Data Protection Law, including helping to detect security incidents, protect against malicious or illegal activity, debug, repair, improve, and maintain the Services, and for other uses permitted for service providers or contractors.</li>
          <li className="pl-2">Walk and Code will comply with applicable restrictions on combining Customer Personal Data with personal data received from other sources, except as permitted by U.S. state privacy laws.</li>
          <li className="pl-2">Walk and Code will provide the level of privacy protection required by applicable U.S. state privacy laws and will notify Customer if Walk and Code determines it can no longer meet its obligations under this Section.</li>
        </ol>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">16. Liability</h2>
        <p>This DPA does not expand either party&rsquo;s liability beyond what is provided in the Agreement. Any liability arising under or in connection with this DPA will be subject to the exclusions, limitations, disclaimers, and liability caps set out in the Agreement, to the maximum extent permitted by Applicable Data Protection Law.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">17. Order of Precedence</h2>
        <p>If there is any conflict between this DPA and the Agreement regarding the processing of Customer Personal Data, this DPA controls to the extent of the conflict. In all other respects, the Agreement remains in full force and effect.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">18. Changes to this DPA</h2>
        <p>Walk and Code may update this DPA from time to time to reflect changes in the law, the Services, our processing practices, or compliance requirements. Any updated DPA will become effective as stated in the updated version or, if not stated, when posted or otherwise made available, except to the extent Applicable Data Protection Law requires a different process.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">19. Annex 1 &ndash; Details of Processing</h2>
        
        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">A. List of Parties</h3>
        <p><strong>Data Exporter / Controller:</strong> Customer entity entering into the Agreement.<br />
        <strong>Data Importer / Processor:</strong> Spenat Labs Inc. (d/b/a Walk and Code)</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">B. Categories of Data Subjects</h3>
        <p>Depending on Customer&rsquo;s use of the Services, Data Subjects may include:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">Customer&rsquo;s employees, contractors, founders, and authorized users;</li>
          <li className="pl-2">Customer&rsquo;s developers, engineers, product personnel, and operations personnel;</li>
          <li className="pl-2">Customer&rsquo;s end users, customers, prospects, vendors, or business contacts, to the extent Customer submits their Personal Data to the Services;</li>
          <li className="pl-2">persons whose information appears in Customer codebases, repositories, logs, tickets, prompts, transcripts, support materials, or connected systems; and</li>
          <li className="pl-2">other persons whose Personal Data Customer or its authorized users submit to the Services.</li>
        </ul>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">C. Categories of Personal Data</h3>
        <p>Depending on Customer&rsquo;s use of the Services, Customer Personal Data may include:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">name, email address, username, account identifiers, and contact details;</li>
          <li className="pl-2">billing and transaction metadata;</li>
          <li className="pl-2">prompts, chats, instructions, requests, and associated metadata;</li>
          <li className="pl-2">code, repositories, files, folders, snippets, diffs, commits, logs, configurations, outputs, and related materials that may contain Personal Data;</li>
          <li className="pl-2">microphone recordings, voice data, transcripts, annotations, and associated metadata;</li>
          <li className="pl-2">device information, IP address, browser information, log data, session data, usage data, and diagnostic information;</li>
          <li className="pl-2">support communications and support records; and</li>
          <li className="pl-2">any other Personal Data Customer or its authorized users submit to or connect with the Services.</li>
        </ul>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">D. Sensitive Data</h3>
        <p>Customer may choose to submit data that may be considered sensitive under applicable law. Customer is solely responsible for determining whether submission of such data is lawful and appropriate. Walk and Code does not require Customer to submit sensitive data unless Customer chooses to do so through its use of the Services.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">E. Nature of Processing</h3>
        <p>Collection, recording, organization, storage, hosting, access, retrieval, consultation, use, analysis, transmission, alignment, combination, adaptation, generation, disclosure, deletion, and destruction, as necessary to provide the Services and as otherwise described in this DPA and the Agreement.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">F. Purpose of Processing</h3>
        <p>Provision, operation, support, security, maintenance, debugging, analytics, improvement, and development of the Services, and other purposes described in the Agreement and this DPA.</p>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">G. Duration of Processing</h3>
        <p>For the duration of the Agreement and thereafter as permitted under Section 13 of this DPA.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">20. Annex 2 &ndash; Technical and Organizational Measures</h2>
        <p>Walk and Code will maintain reasonable and appropriate technical and organizational measures designed to protect Customer Personal Data, which may include measures such as:</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-border">
          <li className="pl-2">logical access controls designed to limit access to authorized personnel;</li>
          <li className="pl-2">authentication and password controls;</li>
          <li className="pl-2">role-based access restrictions where appropriate;</li>
          <li className="pl-2">encryption in transit and, where appropriate, at rest;</li>
          <li className="pl-2">logging and monitoring of systems and events;</li>
          <li className="pl-2">backup, redundancy, and recovery practices;</li>
          <li className="pl-2">patching and vulnerability management processes;</li>
          <li className="pl-2">personnel confidentiality obligations;</li>
          <li className="pl-2">incident response and escalation procedures; and</li>
          <li className="pl-2">vendor management practices for subprocessors and service providers.</li>
        </ul>
        <p>Customer acknowledges that these measures may evolve over time and that Walk and Code may update or modify them, provided that the overall security posture is not materially reduced in a manner inconsistent with Applicable Data Protection Law.</p>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mt-12 mb-4 tracking-tight">21. Contact</h2>
        <p>If you have questions regarding this DPA, contact:</p>
        <p className="mt-4">
          <strong className="text-foreground">Spenat Labs Inc. (d/b/a Walk and Code)</strong><br />
          Email: <a href="mailto:hello@walkandcode.com" className="text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors">hello@walkandcode.com</a>
        </p>
      </div>
    </div>
  )
}
