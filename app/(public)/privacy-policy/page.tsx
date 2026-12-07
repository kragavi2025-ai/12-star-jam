import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Lock, Eye, Mail } from 'lucide-react';
import SectionBg from '@/components/SectionBg';

export default function PrivacyPolicyPage() {
  const sections = [
    {
      title: '1. Information We Collect',
      body: 'When you submit an admission enquiry or contact form on the 12 * JAM School PRV LTD website, we collect the parent name, child age/program preference, mobile number, email address, and any message you voluntarily provide.',
    },
    {
      title: '2. How We Use Your Information',
      body: 'We use your contact details solely to respond to admission enquiries, schedule campus visits, share academic and event updates you request, and communicate with parents regarding enrollment.',
    },
    {
      title: '3. Data Protection & Access',
      body: 'All enquiry records and school media are stored securely with role-based access controls. Only authorized school administrators can access submitted enquiry details. We never sell, rent, or trade parent or student information to third parties.',
    },
    {
      title: '4. Children’s Privacy',
      body: 'We take the privacy and safety of young children seriously. Photos or event highlights shared on our website are published only with appropriate school authorization and without exposing sensitive personal data.',
    },
    {
      title: '5. Your Rights & Contact',
      body: 'You may request to update or delete your submitted enquiry details at any time by contacting our school office in Chennai at +91 70105 85486 or emailing info.12starjampvtltd@gmail.com.',
    },
  ];

  return (
    <div className="font-sans">
      <SectionBg variant="corner-tr" tone="pink" className="py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 text-left">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-pink-600 hover:text-purple-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100 border border-pink-200 block w-fit">
            <ShieldCheck className="w-3.5 h-3.5 text-pink-600" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-deep-forest">
              Legal &amp; Privacy
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold font-serif text-deep-forest leading-tight">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-dark-text/80 leading-relaxed max-w-2xl">
            12 * JAM School PRV LTD, Chennai is committed to protecting the privacy of our students, parents, and website visitors.
          </p>
        </div>
      </SectionBg>

      <SectionBg variant="center" tone="blush" className="py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-pink-100 shadow-xs space-y-2 text-left">
              <Lock className="w-5 h-5 text-pink-600" />
              <h2 className="text-sm font-bold font-serif text-deep-forest">Secure Storage</h2>
              <p className="text-xs text-dark-text/75">Protected enquiry records with restricted admin access.</p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-pink-100 shadow-xs space-y-2 text-left">
              <Eye className="w-5 h-5 text-purple-600" />
              <h2 className="text-sm font-bold font-serif text-deep-forest">Zero Third-Party Sale</h2>
              <p className="text-xs text-dark-text/75">We never sell or share parent contact information.</p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-pink-100 shadow-xs space-y-2 text-left">
              <Mail className="w-5 h-5 text-pink-600" />
              <h2 className="text-sm font-bold font-serif text-deep-forest">Parent Control</h2>
              <p className="text-xs text-dark-text/75">Request updates or removal of your details anytime.</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-pink-100 shadow-sm p-6 sm:p-10 space-y-8 text-left">
            {sections.map((sec) => (
              <div key={sec.title} className="space-y-2 border-b border-pink-100/70 last:border-b-0 pb-6 last:pb-0">
                <h3 className="text-base sm:text-lg font-bold font-serif text-deep-forest">
                  {sec.title}
                </h3>
                <p className="text-xs sm:text-sm text-dark-text/85 leading-relaxed">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </SectionBg>
    </div>
  );
}
