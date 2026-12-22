import type { LegalDoc } from './types'

const privacyEn: LegalDoc = {
  slug: 'privacy',
  locale: 'en',
  title: 'Privacy Policy',
  metaTitle: 'Privacy Policy | CodeAgentSwarm',
  metaDescription:
    'How CodeAgentSwarm handles your data: what we collect, what we never collect, who processes it, how long we keep it and how to exercise your GDPR rights.',
  lastUpdated: '2026-12-22',
  intro:
    'This Privacy Policy explains what personal data CodeAgentSwarm collects when you use the desktop application, the CodeAgentSwarm mobile app for iOS and Android, and this website, why we collect it, who we share it with, and the rights you have over it. We have written it to match exactly what our software actually does. If anything here is unclear, email us at hello@codeagentswarm.com.',
  sections: [
    {
      id: 'controller',
      title: 'Who is responsible for your data',
      blocks: [
        {
          type: 'paragraph',
          text: 'The data controller is Arturo Garcia, an individual based in Ciudad Real, Spain (the "Provider", "we", "us"). You can contact us about anything related to your data at hello@codeagentswarm.com.',
        },
        {
          type: 'paragraph',
          text: 'We process personal data in accordance with Regulation (EU) 2016/679 (GDPR) and Spanish Organic Law 3/2018 on Data Protection and Digital Rights (LOPDGDD).',
        },
      ],
    },
    {
      id: 'summary',
      title: 'The short version',
      blocks: [
        {
          type: 'callout',
          variant: 'tip',
          text: 'CodeAgentSwarm is a desktop app that runs third-party AI coding tools (Claude Code, OpenAI Codex, Antigravity CLI and similar) in terminals on your own computer. The code, files, prompts and AI responses inside those terminals travel directly from the CLI on your machine to the AI provider you chose, using your own account or API key. We do not sit in the middle of that and we do not receive or store that content.',
        },
        {
          type: 'paragraph',
          text: 'What we do collect is limited to: usage and error information that helps us keep the app working; the account details you give us if you choose to sign in; the messages you send to our in-app help assistant or to our support, feedback and survey forms; and billing status if you ever subscribe to a paid plan. Each of these is described in detail below.',
        },
      ],
    },
    {
      id: 'not-collected',
      title: 'What we do NOT collect',
      blocks: [
        {
          type: 'paragraph',
          text: 'To be explicit, we do not receive, store or have access to:',
        },
        {
          type: 'list',
          items: [
            'The contents of your terminals, your source code, your files or your project data.',
            'The prompts you send to, or the responses you receive from, the AI CLIs you run (Claude Code, Codex, Antigravity CLI, etc.). Those are governed by the privacy policy of the provider you use (Anthropic, OpenAI, Google).',
            'Your AI provider API keys or credentials. They stay on your machine.',
            'When the app generates a git commit message, it runs the Claude CLI that is already installed on your computer and passes it your local git diff. That happens on your machine; we never see the diff.',
          ],
        },
      ],
    },
    {
      id: 'collected',
      title: 'What we collect and why',
      blocks: [
        {
          type: 'heading',
          text: 'a) Usage analytics (desktop app)',
          id: 'collected-analytics',
        },
        {
          type: 'paragraph',
          text: 'Optional desktop usage analytics stay off until you choose to share them, when the app asks you once or later in Settings > Privacy. You can withdraw consent there at any time; this stops new collection and discards unsent events. With consent, production builds send feature actions and outcomes, provider and public model choices (custom model names become "custom"), worktree usage, and the names of settings controls used, never their free-text values. Events also include app version, operating system, processor architecture, and random session and installation identifiers. Installation identifiers are stored locally after consent and help measure returning installations. Events go to our own backend; development builds and automated tests do not send production usage events. We do not include project names or paths, file names, prompts, code, terminal commands or output, screenshots, or credentials in usage analytics. Events are pseudonymous: while signed out they have no account association; while signed in they can be linked to your account. They are therefore not described as fully anonymous.',
        },
        {
          type: 'heading',
          text: 'b) Error and crash reports (desktop app)',
          id: 'collected-errors',
        },
        {
          type: 'paragraph',
          text: 'In production builds, when the app hits an unexpected error it sends a report to our backend so we can fix it. A report contains the error message and technical stack trace (which may include file paths from your system), the app version, operating system, architecture and a random anonymous installation identifier. It does not include your account email. These reports are received by our backend and forwarded to our error-monitoring provider, Sentry, to help us diagnose and fix issues.',
        },
        {
          type: 'heading',
          text: 'c) Account data (only if you sign in)',
          id: 'collected-account',
        },
        {
          type: 'paragraph',
          text: 'Signing in is optional and uses third-party OAuth providers (GitHub, Google, Discord or Apple). When you sign in we receive and store the profile data those providers share: your email address, name, username, avatar URL, the provider and provider user ID, and OAuth access and refresh tokens (used to keep you signed in). We also record your last login time and, for each session, your IP address and basic device information.',
        },
        {
          type: 'paragraph',
          text: 'While you are signed in, the desktop app checks your account and plan with our backend when it starts, when you return to it and about every 15 minutes while it is open. For each day the app is used we record the date, the times of the first and last check, how many checks there were, and the app version and operating system the app reports. This service activity tells us how many people use the app each day, week and month, keeps the service and support working and lets us send account emails. It does not include what you do inside the app and does not depend on your usage analytics choice.',
        },
        {
          type: 'paragraph',
          text: 'We may email registered users about their account, to ask for feedback and about CodeAgentSwarm features and plans. Every email includes an unsubscribe link, and you can also ask us to stop by writing to hello@codeagentswarm.com.',
        },
        {
          type: 'heading',
          text: 'd) In-app AI help assistant ("Swarmi")',
          id: 'collected-swarmi',
        },
        {
          type: 'paragraph',
          text: 'Swarmi is the AI help assistant built into the app that answers questions about how to use CodeAgentSwarm. When you ask it something, your question and a short recent history are sent to our backend, which generates a reply. We store the text of your questions and the assistant’s responses to operate the feature, monitor quality and prevent abuse. To enforce daily usage limits we also keep a hashed (non-reversible) form of your IP address and an anonymous identifier. Please do not paste secrets or sensitive personal data into the assistant.',
        },
        {
          type: 'heading',
          text: 'e) Support, feedback, surveys and beta sign-up',
          id: 'collected-support',
        },
        {
          type: 'paragraph',
          text: 'If you contact us or submit a feedback form, a survey or a beta sign-up, we store what you send us: your email address, the message, title, description or answers, any screenshots you attach, and technical metadata such as your IP address, app version and platform.',
        },
        {
          type: 'heading',
          text: 'f) Billing (only if you subscribe to a paid plan)',
          id: 'collected-billing',
        },
        {
          type: 'paragraph',
          text: 'If we offer paid plans and you subscribe, payments are processed by Stripe. Stripe handles your card details directly; we never receive or store your full card number. We store your Stripe customer identifier, subscription status, plan and related dates so we can give you access to the features you paid for.',
        },
        {
          type: 'heading',
          text: 'g) Update checks',
          id: 'collected-updates',
        },
        {
          type: 'paragraph',
          text: 'To tell you about new versions, the app periodically asks our update server whether an update exists, sending only the current version, platform and architecture. No personal or device identifier is sent with update checks.',
        },
        {
          type: 'heading',
          text: 'h) Mobile app (iOS and Android)',
          id: 'collected-mobile',
        },
        {
          type: 'paragraph',
          text: 'The CodeAgentSwarm mobile app is a companion to the desktop app. It works without an account: you pair it once with a QR code or a pairing code shown by CodeAgentSwarm Desktop. If you prefer, you can sign in with Google, GitHub, Discord or Apple to connect the computers on your account. In that case the app receives the name and email of your account to show who is signed in, and we store which devices you have allowed. Point c) describes the account data we keep. Your conversations, messages, attachments and agent output travel between your phone and your computer through our relay with end-to-end encryption, so neither we nor the relay provider can read them, and we do not store them.',
        },
        {
          type: 'paragraph',
          text: 'To run the service we store, for each paired device: a random device identifier, the device name, its public key, a hashed access token, when it was paired and last seen, and, if you allow notifications, the push token used to alert you when an agent finishes or needs input. The app also sends connection diagnostics (how long reconnections and commands take, whether they succeeded, and the app and desktop versions) so we can keep it fast and reliable. These diagnostics contain no conversation content.',
        },
        {
          type: 'paragraph',
          text: 'If you record a voice message, the audio is sent to our backend and to our transcription provider, Groq, only to turn it into text. The audio is processed in memory and is not stored; we only keep the number of seconds transcribed per day to enforce usage limits. The camera is used only to scan the pairing QR code, and the microphone only while you record. The mobile app shows no ads and does not use an advertising identifier.',
        },
        {
          type: 'paragraph',
          text: 'To remove this data, unpair the phone from CodeAgentSwarm Desktop, or email hello@codeagentswarm.com from the address of your account and we will delete your paired devices, push tokens and mobile diagnostics.',
        },
      ],
    },
    {
      id: 'legal-bases',
      title: 'Legal bases for processing',
      blocks: [
        {
          type: 'paragraph',
          text: 'Under the GDPR we rely on the following legal bases:',
        },
        {
          type: 'list',
          items: [
            'Performance of a contract (Art. 6.1.b): to provide your account, the help assistant and any paid subscription you request, including the plan check that records service activity.',
            'Legitimate interest (Art. 6.1.f): to keep the app secure and working, fix errors, prevent abuse, measure how many people use the app from service activity, and email registered users about CodeAgentSwarm with an unsubscribe link in every email, in a way that is proportionate and does not override your rights.',
            'Consent (Art. 6.1.a): for optional desktop usage analytics, such as which features, providers and models you use, which you choose in the app or in Settings > Privacy. You can withdraw consent at any time.',
            'Legal obligation (Art. 6.1.c): to comply with accounting, tax or other legal duties when applicable.',
          ],
        },
      ],
    },
    {
      id: 'subprocessors',
      title: 'Who we share your data with',
      blocks: [
        {
          type: 'paragraph',
          text: 'We do not sell your personal data. We share it only with the service providers ("processors") that help us run the product, and only as needed:',
        },
        {
          type: 'table',
          headers: ['Provider', 'Purpose', 'Location'],
          rows: [
            ['Railway', 'Hosting of our backend and analytics service', 'United States'],
            ['Sentry', 'Error and crash monitoring (receives the error reports described above)', 'United States'],
            ['Supabase', 'Database and file storage (accounts, support content, analytics)', 'European Union / United States'],
            ['Stripe', 'Payment processing for paid plans', 'United States / EU'],
            ['GitHub, Google, Discord', 'OAuth sign-in (only if you choose to sign in)', 'United States'],
            ['Anthropic, OpenAI, Google', 'The AI CLIs you run connect to these directly with your own account', 'United States'],
            ['Umami (self-hosted)', 'Privacy-friendly, cookieless website analytics', 'Hosted by us on Railway'],
            ['Cloudflare', 'End-to-end encrypted relay between the mobile app and your computer', 'Global'],
            ['Expo, Apple Push Notification service, Firebase Cloud Messaging', 'Delivery of mobile notifications', 'United States'],
            ['Groq', 'Transcription of voice messages recorded in the mobile app (not stored)', 'United States'],
          ],
        },
        {
          type: 'paragraph',
          text: 'We may also disclose data if required by law, to comply with a legal request, or to protect our rights, safety or property.',
        },
      ],
    },
    {
      id: 'transfers',
      title: 'International data transfers',
      blocks: [
        {
          type: 'paragraph',
          text: 'Some of our providers are located outside the European Economic Area, primarily in the United States. When personal data is transferred there, it is protected by appropriate safeguards such as the European Commission’s Standard Contractual Clauses or equivalent mechanisms offered by those providers.',
        },
      ],
    },
    {
      id: 'retention',
      title: 'How long we keep your data',
      blocks: [
        {
          type: 'list',
          items: [
            'Account data: while your account exists, and deleted when you ask us to delete it.',
            'Paired mobile devices, push tokens and mobile connection diagnostics: while the device is paired or your account exists, and deleted when you unpair the device or ask us to delete them. Voice recordings are not stored.',
            'Support, feedback and survey messages: kept while needed to handle your request and for a reasonable period afterwards.',
            'Desktop usage events and service activity days: retained for up to 14 months, then deleted by our retention process. Error reports have their own retention schedule.',
            'Billing records: kept for as long as legally required for accounting and tax purposes.',
          ],
        },
        {
          type: 'paragraph',
          text: 'When you exercise your right to erasure, we delete the personal data we hold about you unless we are legally required to keep part of it (for example, invoices).',
        },
      ],
    },
    {
      id: 'rights',
      title: 'Your rights and how to exercise them',
      blocks: [
        {
          type: 'paragraph',
          text: 'You have the following rights over your personal data under the GDPR:',
        },
        {
          type: 'list',
          items: [
            'Access: get a copy of the data we hold about you.',
            'Rectification: correct data that is inaccurate or incomplete.',
            'Erasure ("right to be forgotten"): ask us to delete your data.',
            'Restriction: ask us to limit how we use your data.',
            'Portability: receive your data in a portable format.',
            'Objection: object to processing based on our legitimate interest.',
            'Withdraw consent: at any time, where processing is based on consent.',
          ],
        },
        {
          type: 'callout',
          variant: 'info',
          text: 'To exercise any of these rights, including deleting your account and data, email hello@codeagentswarm.com from the address associated with your account. We will respond and act within one month. There is no charge for this.',
        },
        {
          type: 'paragraph',
          text: 'If you believe we have not handled your data correctly, you have the right to lodge a complaint with the Spanish Data Protection Agency (Agencia Espanola de Proteccion de Datos, www.aepd.es) or your local supervisory authority.',
        },
      ],
    },
    {
      id: 'security',
      title: 'Security',
      blocks: [
        {
          type: 'paragraph',
          text: 'We use reasonable technical and organisational measures to protect your data, such as encrypted connections (HTTPS), hashing of sensitive identifiers and access controls. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.',
        },
      ],
    },
    {
      id: 'children',
      title: 'Children',
      blocks: [
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm is intended for developers and is not directed at children. You must be at least 16 years old to create an account. If you believe a minor has provided us with personal data, contact us and we will delete it.',
        },
      ],
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      blocks: [
        {
          type: 'paragraph',
          text: 'We may update this Privacy Policy as the product evolves or the law changes. We will update the "Last updated" date at the top and, for significant changes, provide a more prominent notice. Continued use after an update means you accept the revised policy.',
        },
      ],
    },
    {
      id: 'contact',
      title: 'Contact',
      blocks: [
        {
          type: 'paragraph',
          text: 'For any privacy question or request, email hello@codeagentswarm.com.',
        },
      ],
    },
  ],
}

export default privacyEn
