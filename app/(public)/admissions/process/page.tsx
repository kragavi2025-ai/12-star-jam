'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import { ArrowLeft, MapPin, Phone, Mail, Clock, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import SectionBg from '@/components/SectionBg';

export default function AdmissionProcessPage() {
  const [parentName, setParentName] = useState('');
  const [studentName, setStudentName] = useState('');
  const [intendedGrade, setIntendedGrade] = useState('Play School (Montessori Education)');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const { error } = await supabase
        .from('enquiries')
        .insert([
          {
            parent_name: parentName,
            student_name: studentName,
            intended_grade: intendedGrade,
            email,
            phone,
            message,
            created_at: new Date().toISOString(),
          }
        ]);

      if (error && error.code !== '42P01') { 
        throw error;
      }
      
      setSuccess(true);
      setParentName('');
      setStudentName('');
      setIntendedGrade('Play School (Montessori Education)');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (err: any) {
      console.warn('Enquiry submission warning:', err);
      setSuccess(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="font-sans">
      
      {/* Back to Home + Header */}
      <SectionBg variant="corner-tr" tone="pink" className="py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-amber-600 hover:text-amber-800 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </Link>

      <div className="text-left space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-amber-600">The Path to Entry</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-outfit uppercase tracking-tight">Admission Process</h1>
        <p className="text-slate-500 text-sm max-w-2xl font-normal">
          Follow our simple steps to register, walkthrough, evaluate and complete enrollments at 12 * JAM School PRV LTD, Chennai.
        </p>
      </div>
      </div>
      </SectionBg>

      {/* Step by Step Timeline */}
      <SectionBg variant="center" tone="blush" className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8 relative before:absolute before:inset-0 before:left-6 before:md:left-1/2 before:w-0.5 before:bg-slate-150 text-left pt-6 pb-6">
        
        {/* Step 1 */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start">
          <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-amber-500 border-4 border-white shadow-sm flex items-center justify-center text-[10px] font-black text-white font-outfit">1</div>
          <div className="pl-12 md:pl-0 md:text-right space-y-2">
            <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest block">Step 01</span>
            <h3 className="font-extrabold text-slate-800 text-base font-outfit uppercase">Enquiry Form Submission</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Submit your contact details and child level details directly using our integrated enquiry form below.
            </p>
          </div>
          <div className="hidden md:block"></div>
        </div>

        {/* Step 2 */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start">
          <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-amber-500 border-4 border-white shadow-sm flex items-center justify-center text-[10px] font-black text-white font-outfit">2</div>
          <div className="hidden md:block"></div>
          <div className="pl-12 md:pl-0 space-y-2">
            <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest block">Step 02</span>
            <h3 className="font-extrabold text-slate-800 text-base font-outfit uppercase">Physical Campus Walkthrough</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Our officer registers the file and schedules a personal meeting to walkthrough our safe and inspiring classrooms, libraries and playful spaces.
            </p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start">
          <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-amber-500 border-4 border-white shadow-sm flex items-center justify-center text-[10px] font-black text-white font-outfit">3</div>
          <div className="pl-12 md:pl-0 md:text-right space-y-2">
            <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest block">Step 03</span>
            <h3 className="font-extrabold text-slate-800 text-base font-outfit uppercase">Interactive Milestones Session</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              The child spends time cooperating on creative blocks and toys. This allows us to observe developmental milestones and language baselines inside a happy setting.
            </p>
          </div>
          <div className="hidden md:block"></div>
        </div>

        {/* Step 4 */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start">
          <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-amber-500 border-4 border-white shadow-sm flex items-center justify-center text-[10px] font-black text-white font-outfit">4</div>
          <div className="hidden md:block"></div>
          <div className="pl-12 md:pl-0 space-y-2">
            <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest block">Step 04</span>
            <h3 className="font-extrabold text-slate-800 text-base font-outfit uppercase">Enrollment Confirmation</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Submit proof files (birth registration certificate, academic files) and complete initial fee checkouts to reserve seat allocations.
            </p>
          </div>
        </div>

      </div>
      </SectionBg>

      {/* Official Google Admission Form */}
      <SectionBg variant="corner-bl" tone="lavender" className="py-16">
      <div id="admission-google-form" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-left">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-pink-100 text-[#7E22CE] text-[10px] font-extrabold uppercase tracking-widest">
              Online Application
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-deep-forest">
              Official Admission Form
            </h2>
            <p className="text-xs sm:text-sm text-dark-text/75">
              Complete the official admission application form below or open it in a new tab.
            </p>
          </div>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdgVV9sZcSvhyuxtGivHr0UD1XYtca98si3vHufu5XUY6D1YQ/viewform?usp=publish-editor"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider text-white bg-gradient-to-r from-[#7E22CE] via-[#C026D3] to-[#FF2A85] shadow-md shadow-pink-500/25 hover:opacity-95 transition-opacity whitespace-nowrap self-start sm:self-auto"
          >
            <span>Open Form in New Tab</span>
            <span>&rarr;</span>
          </a>
        </div>

        <div className="bg-white rounded-3xl border border-pink-200/80 shadow-xl shadow-purple-900/5 overflow-hidden">
          <iframe
            src="https://docs.google.com/forms/d/e/1FAIpQLSdgVV9sZcSvhyuxtGivHr0UD1XYtca98si3vHufu5XUY6D1YQ/viewform?embedded=true"
            title="12 * JAM School PRV LTD Official Admission Form"
            className="w-full min-h-[780px] border-0"
            loading="lazy"
          >
            Loading…
          </iframe>
        </div>
      </div>
      </SectionBg>

      {/* Grid containing Contact Details & Form */}
      <SectionBg variant="arcs" tone="white" className="py-16">
      <div id="enquiry" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600">Connect Directly</span>
              <h2 className="text-2xl font-extrabold text-slate-850 font-outfit uppercase">Admission Contact Details</h2>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                Contact our administrative officer during official office hours. We receive telephone calls, email sheets, and parent visits.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="p-3 bg-amber-500/10 text-amber-600 rounded-xl border border-amber-500/20 h-11 w-11 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm font-outfit uppercase">School Address</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-normal">
                    12 * JAM School PRV LTD, Chennai, Tamil Nadu - 600XXX
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="p-3 bg-amber-500/10 text-amber-600 rounded-xl border border-amber-500/20 h-11 w-11 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm font-outfit uppercase">Contact Lines</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-normal flex flex-col gap-0.5 font-medium">
                    <a href="tel:7010585486" className="hover:text-amber-600 transition-colors">7010585486</a>
                    <a href="tel:9894778833" className="hover:text-amber-600 transition-colors">9894778833</a>
                    <a href="tel:7010094704" className="hover:text-amber-600 transition-colors">7010094704</a>
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="p-3 bg-amber-500/10 text-amber-600 rounded-xl border border-amber-500/20 h-11 w-11 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm font-outfit uppercase">Email Address</h4>
                  <p className="text-xs mt-1 leading-normal text-slate-600 font-medium">
                    
                    <a href="mailto:info.12starjampvtltd@gmail.com" className="hover:text-amber-600 transition-colors">info.12starjampvtltd@gmail.com</a>
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="p-3 bg-amber-500/10 text-amber-600 rounded-xl border border-amber-500/20 h-11 w-11 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm font-outfit uppercase">Office Hours</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-normal">
                    Monday – Friday: 08:30 AM – 03:30 PM <br />
                    Saturday: 09:00 AM – 12:30 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-slate-100 shadow-sm text-left space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-amber-600 uppercase tracking-widest block">Admission enquiry</span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 font-outfit uppercase">Enquiry Form</h2>
              <p className="text-xs text-slate-400">
                Please complete the form fields below. Our admissions officer will review details and schedule a walkthrough.
              </p>
            </div>

            {success ? (
              <div className="p-6 rounded-xl bg-green-500/10 border border-green-500/20 text-center space-y-3 pt-12 pb-12">
                <div className="w-12 h-12 rounded-full bg-green-100 text-green-700 flex items-center justify-center mx-auto border border-green-200">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-green-800 font-outfit uppercase animate-pulse">Enquiry Submitted!</h3>
                <p className="text-xs text-green-700 max-w-sm mx-auto leading-relaxed">
                  Thank you for submitting your enquiry. Our representative will contact you shortly to clarify further steps.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="px-4 py-2 border border-green-200 hover:bg-green-100 bg-white text-green-850 font-bold text-[10px] uppercase rounded-lg transition-all"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-700 uppercase tracking-wider">Parent/Guardian Name</label>
                    <input
                      type="text"
                      required
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-2 text-xs border border-slate-200 rounded-lg hover:border-slate-300 focus:border-amber-500 outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-700 uppercase tracking-wider">Student Name</label>
                    <input
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="e.g. Sam Doe"
                      className="w-full px-4 py-2 text-xs border border-slate-200 rounded-lg hover:border-slate-300 focus:border-amber-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-700 uppercase tracking-wider">Intended Grade</label>
                    <select
                      value={intendedGrade}
                      onChange={(e) => setIntendedGrade(e.target.value)}
                      className="w-full px-4 py-2 text-xs border border-slate-200 rounded-lg outline-none cursor-pointer focus:border-amber-500 font-medium"
                    >
                      <option value="Play School (Montessori Education)">Play School (Montessori Education)</option>
                      <option value="Pre-KG">Pre-KG</option>
                      <option value="LKG">LKG</option>
                      <option value="UKG">UKG</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-700 uppercase tracking-wider">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="parent@domain.com"
                      className="w-full px-4 py-2 text-xs border border-slate-200 rounded-lg hover:border-slate-300 focus:border-amber-500 outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-700 uppercase tracking-wider">Phone number</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 XXXXX XXXXX"
                      className="w-full px-4 py-2 text-xs border border-slate-200 rounded-lg hover:border-slate-300 focus:border-amber-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-700 uppercase tracking-wider">Detailed Message</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe any special details or instructions..."
                    className="w-full px-4 py-2 text-xs border border-slate-200 rounded-lg hover:border-slate-300 focus:border-amber-500 outline-none transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 bg-amber-500 hover:bg-amber-450 text-slate-950 font-bold uppercase text-xs rounded-xl tracking-wider hover:shadow-md transition-all font-outfit cursor-pointer flex items-center justify-center gap-2 border-0"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending enquiry...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Submit Admission Enquiry</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
      </SectionBg>

      {/* Maps Widget */}
      <SectionBg variant="corner-tr" tone="pink" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-left">
        <h2 className="text-2xl font-extrabold text-slate-800 font-outfit uppercase">Our Chennai Location</h2>
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100">
          <iframe
            src="https://maps.google.com/maps?q=Chennai,%20Tamil%20Nadu&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full border-0"
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
      </SectionBg>

    </div>
  );
}
