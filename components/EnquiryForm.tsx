'use client';

import React, { useState, useRef } from 'react';
import { ArrowRight, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabaseClient';

interface FormErrors {
  parentName?: string;
  studentName?: string;
  mobile?: string;
  email?: string;
}

interface EnquiryFormProps {
  idPrefix: string;
  onDone?: () => void;
  showDoneButton?: boolean;
}

const PROGRAMS = [
  'Play School (Montessori Education)',
  'Pre-KG',
  'LKG',
  'UKG',
];

export default function EnquiryForm({
  idPrefix,
  onDone,
  showDoneButton = false,
}: EnquiryFormProps) {
  const [parentName, setParentName] = useState('');
  const [studentName, setStudentName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [childAge, setChildAge] = useState('');
  const [program, setProgram] = useState('Play School (Montessori Education)');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const submittingRef = useRef(false);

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

    if (!studentName.trim()) {
      nextErrors.studentName = 'Please enter student name.';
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
    if (submittingRef.current) return;
    setSubmitError('');

    if (!validate()) return;

    submittingRef.current = true;
    setSubmitting(true);
    try {
      const cleanedMobile = normalizeIndianMobile(mobile);

      // 1. Save to Google Sheets via secure server-side API route
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          parentName: parentName.trim(),
          studentName: studentName.trim(),
          mobile: cleanedMobile,
          email: email.trim(),
          childAge: childAge.trim(),
          program,
          message: message.trim(),
        }),
      });

      const result = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !result.ok) {
        throw new Error(result.error || 'Unable to submit enquiry. Please try again.');
      }

      // 2. Also save to Supabase if configured (keeps existing DB sync intact)
      if (isSupabaseConfigured) {
        const formattedMessage = childAge.trim()
          ? message.trim()
            ? `Child's Age: ${childAge.trim()}\n${message.trim()}`
            : `Child's Age: ${childAge.trim()}`
          : message.trim();

        const { error: sbError } = await supabase.from('enquiries').insert([
          {
            parent_name: parentName.trim(),
            student_name: studentName.trim(),
            intended_grade: program,
            email: email.trim(),
            phone: cleanedMobile,
            message: formattedMessage,
            created_at: new Date().toISOString(),
          },
        ]);
        if (sbError) {
          console.warn('Supabase enquiry sync warning:', sbError.message);
        }
      }

      setSubmitted(true);
      setParentName('');
      setStudentName('');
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
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="my-4 p-6 rounded-2xl bg-white border border-pink-200 shadow-sm text-center space-y-4">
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
          {showDoneButton && onDone && (
            <button
              type="button"
              onClick={onDone}
              className="px-5 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#7E22CE] to-[#FF2A85] hover:opacity-95 transition-opacity cursor-pointer"
            >
              Done
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 text-left">
      {submitError && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <span>{submitError}</span>
        </div>
      )}

      {/* 1. Parent Name */}
      <div className="space-y-1">
        <label
          htmlFor={`${idPrefix}-parent-name`}
          className="block text-[11px] font-bold uppercase tracking-wider text-[#280544]"
        >
          Parent Name <span className="text-[#FF2A85]">*</span>
        </label>
        <input
          id={`${idPrefix}-parent-name`}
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

      {/* 2. Student Name (mandatory, immediately below Parent Name) */}
      <div className="space-y-1">
        <label
          htmlFor={`${idPrefix}-student-name`}
          className="block text-[11px] font-bold uppercase tracking-wider text-[#280544]"
        >
          Student Name <span className="text-[#FF2A85]">*</span>
        </label>
        <input
          id={`${idPrefix}-student-name`}
          type="text"
          required
          value={studentName}
          onChange={(e) => {
            setStudentName(e.target.value);
            if (errors.studentName) setErrors({ ...errors, studentName: undefined });
          }}
          placeholder="Enter student's full name"
          className="w-full px-4 py-2.5 text-sm bg-white border border-pink-200 rounded-xl text-[#1E042E] placeholder:text-[#581C87]/40 focus:border-[#7E22CE] focus:ring-2 focus:ring-pink-200/70 outline-none transition-all"
        />
        {errors.studentName && (
          <p className="text-[11px] font-medium text-red-600">{errors.studentName}</p>
        )}
      </div>

      {/* 3. Mobile Number */}
      <div className="space-y-1">
        <label
          htmlFor={`${idPrefix}-mobile`}
          className="block text-[11px] font-bold uppercase tracking-wider text-[#280544]"
        >
          Mobile Number <span className="text-[#FF2A85]">*</span>
        </label>
        <input
          id={`${idPrefix}-mobile`}
          type="tel"
          required
          inputMode="numeric"
          value={mobile}
          onChange={(e) => {
            setMobile(e.target.value);
            if (errors.mobile) setErrors({ ...errors, mobile: undefined });
          }}
          placeholder="10-digit mobile number (e.g. 9876543210)"
          className="w-full px-4 py-2.5 text-sm bg-white border border-pink-200 rounded-xl text-[#1E042E] placeholder:text-[#581C87]/40 focus:border-[#7E22CE] focus:ring-2 focus:ring-pink-200/70 outline-none transition-all"
        />
        {errors.mobile && (
          <p className="text-[11px] font-medium text-red-600">{errors.mobile}</p>
        )}
      </div>

      {/* 4. Email Address */}
      <div className="space-y-1">
        <label
          htmlFor={`${idPrefix}-email`}
          className="block text-[11px] font-bold uppercase tracking-wider text-[#280544]"
        >
          Email Address
        </label>
        <input
          id={`${idPrefix}-email`}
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

      {/* 5. Child's Age & Interested Program */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="space-y-1">
          <label
            htmlFor={`${idPrefix}-child-age`}
            className="block text-[11px] font-bold uppercase tracking-wider text-[#280544]"
          >
            Child&apos;s Age
          </label>
          <input
            id={`${idPrefix}-child-age`}
            type="text"
            value={childAge}
            onChange={(e) => setChildAge(e.target.value)}
            placeholder="e.g. 3 Years"
            className="w-full px-4 py-2.5 text-sm bg-white border border-pink-200 rounded-xl text-[#1E042E] placeholder:text-[#581C87]/40 focus:border-[#7E22CE] focus:ring-2 focus:ring-pink-200/70 outline-none transition-all"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor={`${idPrefix}-program`}
            className="block text-[11px] font-bold uppercase tracking-wider text-[#280544]"
          >
            Interested Program
          </label>
          <select
            id={`${idPrefix}-program`}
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

      {/* 6. Additional Message */}
      <div className="space-y-1">
        <label
          htmlFor={`${idPrefix}-message`}
          className="block text-[11px] font-bold uppercase tracking-wider text-[#280544]"
        >
          Additional Message
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Any questions or preferred visit time (optional)"
          className="w-full px-4 py-2.5 text-sm bg-white border border-pink-200 rounded-xl text-[#1E042E] placeholder:text-[#581C87]/40 focus:border-[#7E22CE] focus:ring-2 focus:ring-pink-200/70 outline-none transition-all resize-none"
        />
      </div>

      {/* Submit Button */}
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
  );
}
