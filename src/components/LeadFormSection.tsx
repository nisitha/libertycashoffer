"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { Reveal } from "./Reveal";

const propertyTypes = [
  "Select…",
  "Single family / rowhome",
  "Duplex or triplex",
  "Multi-family (4+ units)",
  "Condo or townhouse",
  "Vacant lot or land",
  "Commercial / mixed use",
];

const propertyConditions = [
  "Select…",
  "Move-in ready",
  "Needs minor updates",
  "Needs major repairs",
  "Distressed / uninhabitable",
  "Currently tenant occupied",
  "Vacant",
];

const sellingReasons = [
  "Select…",
  "Inherited the property",
  "Behind on payments / foreclosure",
  "Tired landlord",
  "Divorce or separation",
  "Relocating or job change",
  "Too many repairs needed",
  "Downsizing or retiring",
  "Tax or lien issues",
  "Vacant property I no longer want",
  "Other",
];

const timelines = [
  "Select…",
  "As soon as possible",
  "Within 30 days",
  "Within 60 days",
  "Within 90 days",
  "More than 90 days",
  "Just exploring my options",
];

const valueProps = [
  {
    icon: Clock,
    title: "24-Hour Written Offer",
    description:
      "We review local Philadelphia comps and send a clear, no-obligation cash offer within one business day.",
  },
  {
    icon: ShieldCheck,
    title: "Zero Pressure, Zero Fees",
    description:
      "No agent commissions, no hidden junk fees, and no obligation to accept if the numbers don't work for you.",
  },
  {
    icon: CheckCircle2,
    title: "Private & Direct",
    description:
      "You deal directly with our local team—never a call center or a middleman wholesaling your contract.",
  },
];

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  streetAddress: string;
  city: string;
  state: string;
  zipCode: string;
  propertyType: string;
  propertyCondition: string;
  reasonForSelling: string;
  timeline: string;
  reasonDetails: string;
  askingPrice: string;
  bestTime: string;
}

const initialFormState: FormState = {
  fullName: "",
  phone: "",
  email: "",
  streetAddress: "",
  city: "",
  state: "PA",
  zipCode: "",
  propertyType: "Select…",
  propertyCondition: "Select…",
  reasonForSelling: "Select…",
  timeline: "Select…",
  reasonDetails: "",
  askingPrice: "",
  bestTime: "",
};

export function LeadFormSection() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (
      !form.fullName.trim() ||
      !form.phone.trim() ||
      !form.streetAddress.trim() ||
      !form.city.trim() ||
      !form.state.trim() ||
      !form.zipCode.trim()
    ) {
      setError(
        "Please fill in your name, phone number, and full property address."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Something went wrong. Please try again.");
      } else {
        setSubmitted(true);
        setForm(initialFormState);
      }
    } catch {
      setError("Network error. Please call us directly or try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "mt-1.5 w-full rounded-sm border border-cream-deep bg-cream/40 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-gold focus:bg-white focus:outline-none";

  return (
    <section
      id="offer-form"
      className="bg-cream py-16 text-ink sm:py-24 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Value Props + Direct Contact Card */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-gold uppercase">
              Get Your Cash Offer
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
              Tell us about your property.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Fill out the form and we&rsquo;ll reach out within 24 hours with a
              fair, straightforward cash offer.
            </p>

            <div className="mt-8 space-y-5">
              {valueProps.map((vp) => (
                <div key={vp.title} className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-navy text-gold">
                    <vp.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-navy">
                      {vp.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      {vp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Contact Card */}
            <div className="mt-8 rounded-sm border border-navy-soft bg-navy p-6 text-cream">
              <p className="text-xs font-semibold tracking-wider text-gold uppercase">
                Prefer to talk directly?
              </p>
              <div className="mt-4 space-y-3 text-sm">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-center gap-3 text-bone transition-colors hover:text-gold"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-3 text-bone transition-colors hover:text-gold"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" />
                  <span>{siteConfig.contact.email}</span>
                </a>
                <div className="flex items-start gap-3 text-bone">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{siteConfig.contact.officeAddress}</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Full Lead Capture Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-sm border border-cream-deep bg-white p-6 shadow-sm sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-navy">
                Get your free cash offer.
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                No obligation. Your information stays 100% private.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-sm border border-gold/40 bg-cream p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-gold" />
                  <h4 className="mt-3 font-display text-xl font-semibold text-navy">
                    Request Received
                  </h4>
                  <p className="mt-2 text-sm text-ink-muted">
                    Thank you! Our team is reviewing your property details and
                    will reach out within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-gold mt-5 rounded-sm px-5 py-2.5 text-sm font-semibold"
                  >
                    Submit Another Property
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  {error && (
                    <div
                      role="alert"
                      className="rounded-sm border border-[#b4442f]/30 bg-[#b4442f]/5 px-4 py-3 text-sm font-medium text-[#8f3626]"
                    >
                      {error}
                    </div>
                  )}

                  {/* Contact Row */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-semibold text-navy">
                        Full name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => updateField("fullName", e.target.value)}
                        placeholder="Jane Doe"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-navy">
                        Phone number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        placeholder="(484) 555-0199"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-navy">
                      Email address
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                  </div>

                  {/* Address */}
                  <div>
                    <label htmlFor="streetAddress" className="block text-xs font-semibold text-navy">
                      Property street address *
                    </label>
                    <input
                      id="streetAddress"
                      type="text"
                      required
                      value={form.streetAddress}
                      onChange={(e) => updateField("streetAddress", e.target.value)}
                      placeholder="1234 Market St"
                      className={inputClass}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label htmlFor="city" className="block text-xs font-semibold text-navy">
                        City *
                      </label>
                      <input
                        id="city"
                        type="text"
                        required
                        value={form.city}
                        onChange={(e) => updateField("city", e.target.value)}
                        placeholder="Philadelphia"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="state" className="block text-xs font-semibold text-navy">
                        State *
                      </label>
                      <input
                        id="state"
                        type="text"
                        required
                        value={form.state}
                        onChange={(e) => updateField("state", e.target.value)}
                        placeholder="PA"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="zipCode" className="block text-xs font-semibold text-navy">
                        ZIP code *
                      </label>
                      <input
                        id="zipCode"
                        type="text"
                        required
                        value={form.zipCode}
                        onChange={(e) => updateField("zipCode", e.target.value)}
                        placeholder="19107"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* 4 Select Dropdowns */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="propertyType" className="block text-xs font-semibold text-navy">
                        Property type
                      </label>
                      <select
                        id="propertyType"
                        value={form.propertyType}
                        onChange={(e) => updateField("propertyType", e.target.value)}
                        className={inputClass}
                      >
                        {propertyTypes.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="propertyCondition" className="block text-xs font-semibold text-navy">
                        Property condition
                      </label>
                      <select
                        id="propertyCondition"
                        value={form.propertyCondition}
                        onChange={(e) => updateField("propertyCondition", e.target.value)}
                        className={inputClass}
                      >
                        {propertyConditions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="reasonForSelling" className="block text-xs font-semibold text-navy">
                        Reason for selling
                      </label>
                      <select
                        id="reasonForSelling"
                        value={form.reasonForSelling}
                        onChange={(e) => updateField("reasonForSelling", e.target.value)}
                        className={inputClass}
                      >
                        {sellingReasons.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="timeline" className="block text-xs font-semibold text-navy">
                        How soon do you want to sell
                      </label>
                      <select
                        id="timeline"
                        value={form.timeline}
                        onChange={(e) => updateField("timeline", e.target.value)}
                        className={inputClass}
                      >
                        {timelines.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Remaining 3 Text Inputs */}
                  <div>
                    <label htmlFor="reasonDetails" className="block text-xs font-semibold text-navy">
                      More about your reason for selling
                    </label>
                    <input
                      id="reasonDetails"
                      type="text"
                      value={form.reasonDetails}
                      onChange={(e) => updateField("reasonDetails", e.target.value)}
                      placeholder="Optional details about repairs, tenants, or timeline"
                      className={inputClass}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="askingPrice" className="block text-xs font-semibold text-navy">
                        Price you have in mind
                      </label>
                      <input
                        id="askingPrice"
                        type="text"
                        value={form.askingPrice}
                        onChange={(e) => updateField("askingPrice", e.target.value)}
                        placeholder="e.g. $185,000 or unsure"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="bestTime" className="block text-xs font-semibold text-navy">
                        Best time to reach you
                      </label>
                      <input
                        id="bestTime"
                        type="text"
                        value={form.bestTime}
                        onChange={(e) => updateField("bestTime", e.target.value)}
                        placeholder="e.g. Weekdays after 4pm"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-gold mt-2 flex w-full items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-base font-semibold disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Submitting…</span>
                      </>
                    ) : (
                      <span>Get My Free Cash Offer</span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
