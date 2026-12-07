'use client';

import React, { useState, useEffect } from 'react';
import { X, ArrowRight, CheckCircle2, Loader2, AlertCircle, Sparkles } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabaseClient';

interface FormErrors {
  parentName?: string;
  mobile?: string;
  email?: string;
}

const PROGRAMS = ['Play School (Montessori Education)', 'Pre-KG', 'LKG', 'UKG'];

export default function FloatingEnquiryDrawer() {
  const [isOpen, setIsOpen] = useState(false);

  const [parentName, setParentName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [childAge, setChildAge] = useState('');
  const [program, setProgram] = useState('Play School (Montessori Education)');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const normalizeIndianMobile = (raw: string): string => {
    const digits = raw.replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) {
      return digits.slice(2);
    }
    if (digits.length === 11 && digits.startsWith('0')) {
      return digits.slice(1);
    }
    return digits;
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!parentName.trim()) {
      nextErrors.parentName = 'Please enter parent name.';
    }

    const cleanedMobile = normalizeIndianMobile(mobile);
    if (!cleanedMobile) {
      nextErrors.mobile = 'Please enter a 10-digit mobile number.';
    } else if (!/^[6-9]\d{9}$/.test(cleanedMobile)) {
      nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number (starts with 6–9).';
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (!validate()) return;

    if (!isSupabaseConfigured) {
      setSubmitError('Database connection is not configured. Please check environment variables.');
      return;
    }

    setSubmitting(true);
    try {
      const cleanedMobile = normalizeIndianMobile(mobile);
      const { error } = await supabase.from('enquiries').insert([
        {
          parent_name: parentName.trim(),
          student_name: childAge.trim() ? `Age: ${childAge.trim()}` : 'Not specified',
          intended_grade: program,
          email: email.trim(),
          phone: cleanedMobile,
          message: message.trim(),
          created_at: new Date().toISOString(),
        },
      ]);

      if (error) {
        throw error;
      }

      setSubmitted(true);
      setParentName('');
      setMobile('');
      setEmail('');
      setChildAge('');
      setProgram('Play School (Montessori Education)');
      setMessage('');
      setErrors({});
    } catch (err: unknown) {
      const errMsg =
        err instanceof Error
          ? err.message
          : typeof err === 'object' && err !== null && 'message' in err
            ? String((err as { message: unknown }).message)
            : 'Unable to submit enquiry. Please try again.';
      setSubmitError(errMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Fixed Bottom-Right Floating Enquiry Pill Button */}
      <button
        type="button"
        onClick={() => {
          setSubmitError('');
          setIsOpen(true);
        }}
        aria-label="Enquire Now"
        className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 inline-flex items-center gap-2.5 px-5 py-3 sm:px-6 sm:py-3.5 rounded-full bg-gradient-to-r from-[#7E22CE] via-[#C026D3] to-[#FF2A85] text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-[0_10px_28px_-4px_rgba(236,72,153,0.55),0_0_18px_rgba(126,34,206,0.45)] hover:shadow-[0_14px_34px_-2px_rgba(255,42,133,0.75),0_0_24px_rgba(147,51,234,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer border border-white/25"
      >
        <span>Enquire Now</span>
        <ArrowRight className="w-4 h-4 text-white cta-arrow-glide" />
      </button>

      {/* Backdrop Overlay */}
      <div
        onClick={() => setIsOpen(false)}
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-50 bg-[#150225]/55 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
      />

      {/* Right-Side Slide-In Enquiry Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="floating-enquiry-title"
        className={`fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-gradient-to-b from-white via-[#FCF7FC] to-[#FDF2F8] shadow-2xl border-l border-pink-200/70 flex flex-col transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="px-6 py-5 border-b border-pink-100 flex items-start justify-between gap-4 bg-white/80 backdrop-blur-sm">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-pink-100 text-[#7E22CE] text-[10px] font-extrabold uppercase tracking-widest">
              <Sparkles className="w-3 h-3 text-[#FF2A85]" />
              Admissions Open
            </span>
            <h2
              id="floating-enquiry-title"
              className="mt-1.5 text-xl font-bold font-serif text-[#280544]"
            >
              Admission Enquiry
            </h2>
            <p className="text-xs text-[#581C87]/80 mt-0.5">
              Play School (Montessori Education) • Pre-KG • LKG • UKG (ICSE Syllabus)
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close enquiry form"
            className="p-2 rounded-full text-[#280544] hover:bg-pink-100/80 hover:text-[#FF2A85] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {submitted ? (
            <div className="my-8 p-6 rounded-2xl bg-white border border-pink-200 shadow-sm text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-pink-100 text-[#FF2A85] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold font-serif text-[#280544]">
                Enquiry Submitted!
              </h3>
              <p className="text-xs text-[#581C87]/85 leading-relaxed">
                Thank you for reaching out to 12 * JAM School PRV LTD. Our admissions team will contact you shortly.
              </p>
              <div className="pt-2 flex gap-3 justify-center">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setSubmitError('');
                  }}
                  className="px-4 py-2 rounded-full text-xs font-bold text-[#7E22CE] border border-purple-200 hover:bg-purple-50 transition-colors cursor-pointer"
                >
                  Submit Another
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-5 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#7E22CE] to-[#FF2A85] hover:opacity-95 transition-opacity cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4 text-left">
              {submitError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="space-y-1">
                <label
                  htmlFor="drawer-parent-name"
                  className="block text-[11px] font-bold uppercase tracking-wider text-[#280544]"
                >
                  Parent Name <span className="text-[#FF2A85]">*</span>
                </label>
                <input
                  id="drawer-parent-name"
                  type="text"
                  required
                  value={parentName}
                  onChange={(e) => {
                    setParentName(e.target.value);
                    if (errors.parentName) setErrors({ ...errors, parentName: undefined });
                  }}
                  placeholder="Enter parent's full name"
                  className="w-full px-4 py-2.5 text-sm bg-white border border-pink-200 rounded-xl text-[#1E042E] placeholder:text-[#581C87]/40 focus:border-[#7E22CE] focus:ring-2 focus:ring-pink-200/70 outline-none transition-all"
                />
                {errors.parentName && (
                  <p className="text-[11px] font-medium text-red-600">{errors.parentName}</p>
                )}
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="drawer-mobile"
                  className="block text-[11px] font-bold uppercase tracking-wider text-[#280544]"
                >
                  Mobile Number <span className="text-[#FF2A85]">*</span>
                </label>
                <input
                  id="drawer-mobile"
                  type="tel"
                  required
                  inputMode="numeric"
                  value={mobile}
                  onChange={(e) => {
                    setMobile(e.target.value);
                    if (errors.mobile) setErrors({ ...errors, mobile: undefined });
                  }}
                  placeholder="10-digit mobile number (e.g. 7010585486)"
                  className="w-full px-4 py-2.5 text-sm bg-white border border-pink-200 rounded-xl text-[#1E042E] placeholder:text-[#581C87]/40 focus:border-[#7E22CE] focus:ring-2 focus:ring-pink-200/70 outline-none transition-all"
                />
                {errors.mobile && (
                  <p className="text-[11px] font-medium text-red-600">{errors.mobile}</p>
                )}
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="drawer-email"
                  className="block text-[11px] font-bold uppercase tracking-wider text-[#280544]"
                >
                  Email Address
                </label>
                <input
                  id="drawer-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  placeholder="parent@example.com"
                  className="w-full px-4 py-2.5 text-sm bg-white border border-pink-200 rounded-xl text-[#1E042E] placeholder:text-[#581C87]/40 focus:border-[#7E22CE] focus:ring-2 focus:ring-pink-200/70 outline-none transition-all"
                />
                {errors.email && (
                  <p className="text-[11px] font-medium text-red-600">{errors.email}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label
                    htmlFor="drawer-child-age"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#280544]"
                  >
                    Child&apos;s Age
                  </label>
                  <input
                    id="drawer-child-age"
                    type="text"
                    value={childAge}
                    onChange={(e) => setChildAge(e.target.value)}
                    placeholder="e.g. 3 Years"
                    className="w-full px-4 py-2.5 text-sm bg-white border border-pink-200 rounded-xl text-[#1E042E] placeholder:text-[#581C87]/40 focus:border-[#7E22CE] focus:ring-2 focus:ring-pink-200/70 outline-none transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="drawer-program"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#280544]"
                  >
                    Interested Program
                  </label>
                  <select
                    id="drawer-program"
                    value={program}
                    onChange={(e) => setProgram(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-pink-200 rounded-xl text-[#1E042E] focus:border-[#7E22CE] focus:ring-2 focus:ring-pink-200/70 outline-none transition-all cursor-pointer"
                  >
                    {PROGRAMS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="drawer-message"
                  className="block text-[11px] font-bold uppercase tracking-wider text-[#280544]"
                >
                  Additional Message
                </label>
                <textarea
                  id="drawer-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Any questions or preferred visit time (optional)"
                  className="w-full px-4 py-2.5 text-sm bg-white border border-pink-200 rounded-xl text-[#1E042E] placeholder:text-[#581C87]/40 focus:border-[#7E22CE] focus:ring-2 focus:ring-pink-200/70 outline-none transition-all resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#7E22CE] via-[#C026D3] to-[#FF2A85] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-pink-500/30 hover:shadow-pink-500/45 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Enquiry</span>
                      <ArrowRight className="w-4 h-4 cta-arrow-glide" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </aside>
    </>
  );
}

