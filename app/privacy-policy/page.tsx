import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How ScholarGrid collects and uses information, including cookies, Google AdSense advertising, analytics, and the on-site AI chatbot.",
  alternates: { canonical: "/privacy-policy" },
};

const linkClass = "text-blue-600 font-semibold underline";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans py-12 px-4 sm:px-8 lg:px-12">
      <article className="max-w-5xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900 mb-8 transition-colors"
        >
          <ArrowLeft size={16} /> Back to ScholarGrid Home
        </Link>

        <div className="flex items-center gap-3 text-xs font-bold text-blue-800 uppercase tracking-widest bg-blue-50 border border-blue-200 px-3.5 py-1.5 rounded-full w-fit mb-4">
          <ShieldCheck size={16} /> Legal &amp; Compliance
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight mb-4">
          Privacy Policy
        </h1>
        <p className="text-sm font-medium text-slate-500 pb-8 border-b border-slate-200 mb-10">
          Last updated: December 2026
        </p>

        <div className="space-y-8 text-slate-700 text-lg leading-relaxed">
          <div>
            <h2 className="text-2xl font-bold text-slate-950 mb-3">1. Introduction</h2>
            <p>
              At ScholarGrid (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;),
              accessible from scholargrid.org, the privacy of our visitors is
              one of our top priorities. This Privacy Policy explains what
              information we collect, how we use it, and the choices you have.
              By using our website, you agree to this policy.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-950 mb-3">2. Information We Collect</h2>
            <p className="mb-3">We may collect the following types of information:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Usage and device data:</strong> IP address, browser
                type, device type, Internet Service Provider, date and time
                stamps, referring pages, and pages visited.
              </li>
              <li>
                <strong>Information you send us:</strong> your name, email
                address, phone number, and any files or messages you share when
                you contact us.
              </li>
              <li>
                <strong>Chatbot messages:</strong> the content of messages you
                type into our on-site chatbot, which is sent to Google&apos;s
                Gemini API to generate a reply and is not stored by us.
              </li>
              <li>
                <strong>Cookie data:</strong> information collected through
                cookies and similar technologies, as described below.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-950 mb-3">
              3. Google AdSense, Cookies &amp; Advertising
            </h2>
            <p className="mb-3">
              We use Google AdSense to display ads on our website. Google and
              its partners use cookies and similar technologies to serve ads
              based on your prior visits to this website and other sites on the
              internet.
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-3">
              <li>
                You can opt out of personalized advertising at{" "}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Google Ads Settings
                </a>
                .
              </li>
              <li>
                You can learn how Google uses data from sites that use its
                services at{" "}
                <a
                  href="https://policies.google.com/technologies/partner-sites"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  policies.google.com/technologies/partner-sites
                </a>
                .
              </li>
              <li>
                You can opt out of some third-party vendors&apos; use of
                cookies for personalized advertising at{" "}
                <a
                  href="https://www.aboutads.info"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  www.aboutads.info
                </a>
                .
              </li>
              <li>
                You can also manage or delete cookies in your browser settings.
                Blocking cookies may affect how some parts of the site work.
              </li>
            </ul>
            <p>
              Third-party vendors, including Google, may place and read cookies
              or use web beacons on our site to measure and serve advertising.
              We do not have access to or control over these cookies.
            </p>
          </div>

          {/*
            SECTION 4 (EEA/UK consent): keep this block hidden until you turn on
            Google's consent message in AdSense > Privacy & messaging.
            To publish it, change SHOW_EEA_SECTION to true.
          */}
          {SHOW_EEA_SECTION && (
            <div>
              <h2 className="text-2xl font-bold text-slate-950 mb-3">
                4. Consent for Visitors in the EEA, UK &amp; Switzerland
              </h2>
              <p>
                If you visit our website from the European Economic Area, the
                United Kingdom or Switzerland, we use a consent management
                platform to ask for your consent before cookies are used for
                advertising and personalization. You can change or withdraw
                your consent at any time using the privacy settings option on
                our site.
              </p>
            </div>
          )}

          <div>
            <h2 className="text-2xl font-bold text-slate-950 mb-3">
              {SHOW_EEA_SECTION ? "5" : "4"}. Log Files &amp; Analytics
            </h2>
            <p>
              Like most websites, we use log files and analytics. We use Vercel
              Analytics to understand how visitors use the site and to improve
              it. This data is used in aggregate to analyze trends, administer
              the site, and maintain security. We do not use analytics data to
              identify individual visitors.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-950 mb-3">
              {SHOW_EEA_SECTION ? "6" : "5"}. AI Chatbot
            </h2>
            <p className="mb-3">
              Messages you type into our on-site chatbot are sent to Google&apos;s
              Gemini API to generate replies. We do not store your chat
              messages or keep a chat history on our servers. Google processes
              the messages under its own terms and privacy policy, which you
              can read at{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                policies.google.com/privacy
              </a>
              .
            </p>
            <p>
              Please do not enter passwords, financial details, health
              information, or other sensitive personal information into the
              chatbot. Chatbot replies are generated automatically and should
              not be treated as professional, legal, or financial advice.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-950 mb-3">
              {SHOW_EEA_SECTION ? "7" : "6"}. Information You Send Us
            </h2>
            <p>
              If you contact us by email or WhatsApp, we receive the details
              you share, such as your name, contact information, and any files
              or messages. We use this information only to respond to you and
              to provide the services you request. We do not sell it or use it
              for unrelated marketing without your consent. We keep this
              information only as long as needed to handle your request, after
              which we delete it unless we are required to keep it by law.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-950 mb-3">
              {SHOW_EEA_SECTION ? "8" : "7"}. How We Use Information
            </h2>
            <p className="mb-3">We use the information we collect to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>operate, maintain, and improve our website and content</li>
              <li>respond to your messages and requests</li>
              <li>display advertising</li>
              <li>understand traffic and usage trends</li>
              <li>detect and prevent abuse, fraud, and security issues</li>
              <li>comply with legal obligations</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-950 mb-3">
              {SHOW_EEA_SECTION ? "9" : "8"}. Sharing of Information
            </h2>
            <p>
              We do not sell your personal information. We share information
              only with service providers that help us run the site (such as
              hosting, analytics, advertising, and AI providers), when required
              by law, or to protect our rights and the safety of our users.
              These providers may process data only as needed to perform their
              services.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-950 mb-3">
              {SHOW_EEA_SECTION ? "10" : "9"}. Data Security &amp; International Transfers
            </h2>
            <p>
              We take reasonable steps to protect the information we collect,
              but no method of transmission or storage is completely secure.
              Our service providers may process data in countries other than
              your own, including the United States.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-950 mb-3">
              {SHOW_EEA_SECTION ? "11" : "10"}. Third-Party Links
            </h2>
            <p>
              Our pages link to external sites such as journals, publishers,
              Google Scholar, and ResearchGate. We are not responsible for the
              content or privacy practices of these sites, and we encourage you
              to read their policies.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-950 mb-3">
              {SHOW_EEA_SECTION ? "12" : "11"}. Your Choices &amp; Rights
            </h2>
            <p>
              You may ask us to access, correct, or delete personal information
              you have sent us. Depending on where you live (for example the
              EEA, UK, or California), you may also have the right to object to
              or restrict certain processing, withdraw consent, or request a
              copy of your data. We do not sell personal information. To make a
              request, contact us using the details below.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-950 mb-3">
              {SHOW_EEA_SECTION ? "13" : "12"}. Children&apos;s Privacy
            </h2>
            <p>
              The site is intended for students, researchers, and academics. We
              do not knowingly collect personal information from children under
              13. If you believe a child has sent us personal information,
              please contact us and we will delete it.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-950 mb-3">
              {SHOW_EEA_SECTION ? "14" : "13"}. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. Changes will
              be posted on this page with a new &quot;Last updated&quot; date.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-950 mb-3">
              {SHOW_EEA_SECTION ? "15" : "14"}. Contact Information
            </h2>
            <p>
              For questions about this policy, use our{" "}
              <Link href="/contact" className={linkClass}>
                Contact page
              </Link>{" "}
              or email{" "}
              <span className="font-bold text-slate-900">scholargrid030@gmail.com</span>.
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}

// Set to true after you enable Google's consent message (AdSense > Privacy & messaging).
const SHOW_EEA_SECTION = false;