import React from 'react';
import Link from 'next/link';
import { ArrowLeft, FileText, CheckCircle2 } from 'lucide-react';
import SectionBg from '@/components/SectionBg';

export default function TermsAndConditionsPage() {
  const clauses = [
    {
      title: '1. Acceptance of Terms',
      body: 'By accessing and using the 12 * JAM School PRV LTD website, you agree to comply with these Terms & Conditions and all applicable school policies. If you do not agree with any part of these terms, please refrain from using the website.',
    },
    {
      title: '2. Admissions & Enquiries',
      body: 'Submitting an online admission enquiry or scheduling a campus visit does not guarantee enrollment. Admission is subject to age eligibility, seat availability, document verification, and completion of the school’s enrollment formalities.',
    },
    {
      title: '3. Courses, Timings & Fees',
      body: 'Program details (Play School (Montessori Education), Pre-KG, LKG, UKG — ICSE Syllabus), session timings, and curriculum activities displayed on this site are for general guidance. 12 * JAM School PRV LTD reserves the right to update schedules, events, or program structures as needed.',
    },
    {
      title: '4. Campus Safety & Code of Conduct',
      body: 'Parents, guardians, and visitors are expected to follow campus security procedures, drop-off/pick-up guidelines, and respectful communication with educators and staff at all times.',
    },
    {
      title: '5. Intellectual Property',
      body: 'All school branding, logos, photographs, text, and design elements on this website belong to 12 * JAM School PRV LTD, Chennai and may not be copied, reproduced, or redistributed without prior written permission.',
    },
    {
      title: '6. Limitation of Liability',
      body: 'While we strive to keep all event dates, notices, and course information accurate and up to date, 12 * JAM School PRV LTD is not liable for temporary service interruptions or inadvertent typographical errors.',
    },
    {
      title: '7. Updates to Terms',
      body: 'We may revise these Terms & Conditions periodically. Any updates take effect immediately upon posting on this page. For questions, contact us at +91 70105 85486 or info.12starjampvtltd@gmail.com.',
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
            <FileText className="w-3.5 h-3.5 text-pink-600" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-deep-forest">
              School Guidelines
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold font-serif text-deep-forest leading-tight">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs sm:text-sm text-dark-text/80 leading-relaxed max-w-2xl">
            Clear guidelines governing the use of the 12 * JAM School PRV LTD website, admission enquiries, and campus services in Chennai.
          </p>
        </div>
      </SectionBg>

      <SectionBg variant="center" tone="blush" className="py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white rounded-3xl border border-pink-100 shadow-sm p-6 sm:p-10 space-y-7 text-left">
            {clauses.map((clause) => (
              <div
                key={clause.title}
                className="space-y-2 border-b border-pink-100/70 last:border-b-0 pb-6 last:pb-0"
              >
                <h2 className="text-base sm:text-lg font-bold font-serif text-deep-forest flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-pink-600 flex-shrink-0" />
                  <span>{clause.title}</span>
                </h2>
                <p className="text-xs sm:text-sm text-dark-text/85 leading-relaxed pl-6">
                  {clause.body}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 bg-white rounded-2xl border border-pink-100 p-6 shadow-xs">
            <div className="text-left space-y-1">
              <p className="text-sm font-bold font-serif text-deep-forest">
                Have questions about our policies or admissions?
              </p>
              <p className="text-xs text-dark-text/75">
                Reach out to our admissions desk for clarification.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-6 py-2.5 rounded-full bg-gradient-pink-purple text-white text-xs font-extrabold uppercase tracking-wider shadow-md shadow-pink-500/20 hover:opacity-95 transition-opacity"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </SectionBg>
    </div>
  );
}
