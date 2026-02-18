"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { submitContact } from "@/lib/actions/contact";
import { ContactFormState } from "@/types";

const subjectOptions = [
  { value: "", label: "Select a subject" },
  { value: "workforce", label: "Workforce Solutions Inquiry" },
  { value: "partnership", label: "Partnership Discussion" },
  { value: "general", label: "General Inquiry" },
  { value: "other", label: "Other" },
];

export function ContactForm() {
  const [state, setState] = useState<ContactFormState | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(formData: FormData) {
    setPending(true);
    const result = await submitContact(formData);
    setState(result);
    setPending(false);

    if (result.success) {
      const form = document.getElementById("contact-form") as HTMLFormElement;
      form?.reset();
    }
  }

  return (
    <form id="contact-form" action={handleSubmit} className="space-y-5">
      {state?.success && (
        <div className="bg-accent-50 border border-accent-200 text-accent-800 rounded-lg p-4 font-body text-sm">
          <p className="font-semibold">Message sent successfully.</p>
          <p className="mt-1 text-accent-600">
            We&apos;ll get back to you as soon as possible.
          </p>
        </div>
      )}

      {state?.message && !state.success && (
        <div className="bg-red-50 border border-red-200 text-red-800 rounded-lg p-4 font-body text-sm">
          {state.message}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-body font-medium text-navy-800 mb-1.5"
          >
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full px-4 py-3 rounded-lg border border-steel-200 bg-white text-navy-800 font-body text-sm placeholder:text-steel-400 focus:outline-none focus:ring-2 focus:ring-accent-400/50 focus:border-accent-400 transition-colors"
            placeholder="Your full name"
          />
          {state?.errors?.name && (
            <p className="mt-1 text-red-600 text-xs font-body">
              {state.errors.name[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="company"
            className="block text-sm font-body font-medium text-navy-800 mb-1.5"
          >
            Company <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="company"
            name="company"
            required
            className="w-full px-4 py-3 rounded-lg border border-steel-200 bg-white text-navy-800 font-body text-sm placeholder:text-steel-400 focus:outline-none focus:ring-2 focus:ring-accent-400/50 focus:border-accent-400 transition-colors"
            placeholder="Your company"
          />
          {state?.errors?.company && (
            <p className="mt-1 text-red-600 text-xs font-body">
              {state.errors.company[0]}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-body font-medium text-navy-800 mb-1.5"
          >
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-4 py-3 rounded-lg border border-steel-200 bg-white text-navy-800 font-body text-sm placeholder:text-steel-400 focus:outline-none focus:ring-2 focus:ring-accent-400/50 focus:border-accent-400 transition-colors"
            placeholder="you@company.com"
          />
          {state?.errors?.email && (
            <p className="mt-1 text-red-600 text-xs font-body">
              {state.errors.email[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-body font-medium text-navy-800 mb-1.5"
          >
            Phone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className="w-full px-4 py-3 rounded-lg border border-steel-200 bg-white text-navy-800 font-body text-sm placeholder:text-steel-400 focus:outline-none focus:ring-2 focus:ring-accent-400/50 focus:border-accent-400 transition-colors"
            placeholder="+1 (555) 000-0000"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="subject"
          className="block text-sm font-body font-medium text-navy-800 mb-1.5"
        >
          Subject <span className="text-red-500">*</span>
        </label>
        <select
          id="subject"
          name="subject"
          required
          className="w-full px-4 py-3 rounded-lg border border-steel-200 bg-white text-navy-800 font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent-400/50 focus:border-accent-400 transition-colors"
        >
          {subjectOptions.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={!opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {state?.errors?.subject && (
          <p className="mt-1 text-red-600 text-xs font-body">
            {state.errors.subject[0]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-body font-medium text-navy-800 mb-1.5"
        >
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full px-4 py-3 rounded-lg border border-steel-200 bg-white text-navy-800 font-body text-sm placeholder:text-steel-400 focus:outline-none focus:ring-2 focus:ring-accent-400/50 focus:border-accent-400 transition-colors resize-y"
          placeholder="Tell us about your workforce needs..."
        />
        {state?.errors?.message && (
          <p className="mt-1 text-red-600 text-xs font-body">
            {state.errors.message[0]}
          </p>
        )}
      </div>

      <Button type="submit" variant="primary" size="lg" disabled={pending}>
        {pending ? (
          <span className="flex items-center gap-2">
            <svg
              className="animate-spin w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Sending...
          </span>
        ) : (
          "Send Message"
        )}
      </Button>
    </form>
  );
}
