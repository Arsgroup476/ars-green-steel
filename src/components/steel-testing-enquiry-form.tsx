"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Phone } from "lucide-react";
import { FormEvent, useState } from "react";
import { verifiedContactDetails } from "@/data/business-verification";
import { trackGenerateLead, trackMetaLead } from "@/lib/analytics";

type FormStatus = { tone: "idle" | "success" | "error"; message: string };

const projectTypes = ["Residential", "Commercial"] as const;
const fieldOrder = ["fullName", "phone", "projectType", "area", "city", "state", "description"];

function RequiredLabel({ children }: { children: string }) {
  return <span>{children}<span className="text-brand-red" aria-hidden="true"> *</span><span className="sr-only"> required</span></span>;
}

export function SteelTestingEnquiryForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>({ tone: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionId, setSubmissionId] = useState(() => crypto.randomUUID());
  const phoneHref = verifiedContactDetails.mobile.replace(/\s/g, "");
  const controlClass = "focus-ring h-12 w-full min-w-0 max-w-full rounded-[6px] border bg-[#f8f9fb] px-4 text-base font-normal outline-none transition focus:border-brand-blue";
  const labelClass = "grid min-w-0 gap-2 text-sm font-bold text-ink-900";

  function clearFieldError(field: string) {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    if (status.tone === "error") setStatus({ tone: "idle", message: "" });
  }

  function focusFirstError(form: HTMLFormElement, nextErrors: Record<string, string>) {
    const firstField = fieldOrder.find((name) => nextErrors[name]);
    const control = firstField ? form.elements.namedItem(firstField) : null;
    if (control instanceof HTMLElement) control.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const fullName = String(data.get("fullName") ?? "").trim();
    const phoneInput = String(data.get("phone") ?? "");
    const phoneDigits = phoneInput.replace(/\D/g, "");
    const localPhone = phoneDigits.startsWith("91") && phoneDigits.length === 12 ? phoneDigits.slice(2) : phoneDigits;
    const projectType = String(data.get("projectType") ?? "");
    const area = String(data.get("area") ?? "").trim();
    const city = String(data.get("city") ?? "").trim();
    const state = String(data.get("state") ?? "").trim();
    const description = String(data.get("description") ?? "").trim();
    const nextErrors: Record<string, string> = {};

    if (fullName.length < 2) nextErrors.fullName = "Please enter your full name.";
    else if (fullName.length > 100) nextErrors.fullName = "Full name must be 100 characters or fewer.";
    if (!/^[6-9]\d{9}$/.test(localPhone)) nextErrors.phone = "Please enter a valid Indian mobile number.";
    if (!projectTypes.includes(projectType as (typeof projectTypes)[number])) nextErrors.projectType = "Please select a project type.";
    if (area.length < 2) nextErrors.area = "Please enter the project area.";
    else if (area.length > 120) nextErrors.area = "Project area must be 120 characters or fewer.";
    if (city.length < 2) nextErrors.city = "Please enter the project city.";
    else if (city.length > 120) nextErrors.city = "Project city must be 120 characters or fewer.";
    if (state.length < 2) nextErrors.state = "Please enter the project state.";
    else if (state.length > 120) nextErrors.state = "Project state must be 120 characters or fewer.";
    if (description.length < 2) nextErrors.description = "Please describe the testing requirement.";
    else if (description.length > 1000) nextErrors.description = "Description must be 1,000 characters or fewer.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus({ tone: "error", message: "Please correct the highlighted fields." });
      focusFirstError(form, nextErrors);
      return;
    }

    setIsSubmitting(true);
    setStatus({ tone: "idle", message: "" });
    let isRedirecting = false;
    try {
      const response = await fetch("/api/steel-testing-enquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          fullName, phone: phoneInput, projectType, area, city, state, description,
          sourcePage: "/steel-testing", website: String(data.get("website") ?? ""), submissionId,
        }),
      });
      const result = await response.json() as { ok?: boolean; replayed?: boolean; message?: string; errors?: Record<string, string> };
      if (!response.ok || !result.ok) {
        const serverErrors = result.errors ?? {};
        setErrors(serverErrors);
        setStatus({ tone: "error", message: result.message ?? "We could not send your enquiry. Please try again or call the ARS sales team." });
        focusFirstError(form, serverErrors);
        return;
      }

      if (response.status === 201 || result.replayed === true) {
        isRedirecting = true;
        if (response.status === 201) {
          trackGenerateLead({ formType: "steel_testing_enquiry", formId: "steel_testing_enquiry" });
          trackMetaLead({ eventId: submissionId, formType: "steel_testing_enquiry" });
        }
        router.replace("/thank-you?form=steel-testing");
        return;
      }

      form.reset();
      setErrors({});
      setSubmissionId(crypto.randomUUID());
      setStatus({ tone: "success", message: result.message ?? "Thank you. Your steel testing enquiry has been sent to the ARS team." });
    } catch {
      setStatus({ tone: "error", message: "We could not send your enquiry. Please check your connection and try again." });
    } finally {
      if (!isRedirecting) setIsSubmitting(false);
    }
  }

  const describedBy = (field: string) => errors[field] ? `steel-testing-${field}-error` : undefined;
  const errorMessage = (field: string) => errors[field] && <span id={`steel-testing-${field}-error`} className="text-sm font-normal text-brand-red">{errors[field]}</span>;

  return (
    <form className="grid min-w-0 gap-5" data-lead-form onSubmit={handleSubmit} noValidate aria-busy={isSubmitting}>
      <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true"><label htmlFor="steel-testing-website">Website</label><input id="steel-testing-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <div className="grid gap-5 md:grid-cols-2">
        <label className={labelClass} htmlFor="steel-testing-fullName"><RequiredLabel>Name</RequiredLabel><input id="steel-testing-fullName" name="fullName" autoComplete="name" required maxLength={100} className={`${controlClass} ${errors.fullName ? "border-brand-red" : "border-ink-900/12"}`} aria-invalid={Boolean(errors.fullName)} aria-describedby={describedBy("fullName")} onChange={() => clearFieldError("fullName")} />{errorMessage("fullName")}</label>
        <label className={labelClass} htmlFor="steel-testing-phone"><RequiredLabel>Phone</RequiredLabel><input id="steel-testing-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="+91 98765 43210" className={`${controlClass} ${errors.phone ? "border-brand-red" : "border-ink-900/12"}`} aria-invalid={Boolean(errors.phone)} aria-describedby={describedBy("phone")} onChange={() => clearFieldError("phone")} />{errorMessage("phone")}</label>
      </div>
      <label className={labelClass} htmlFor="steel-testing-projectType"><RequiredLabel>Project Type</RequiredLabel><select id="steel-testing-projectType" name="projectType" defaultValue="" required className={`${controlClass} ${errors.projectType ? "border-brand-red" : "border-ink-900/12"}`} aria-invalid={Boolean(errors.projectType)} aria-describedby={describedBy("projectType")} onChange={() => clearFieldError("projectType")}><option value="" disabled>Select project type</option>{projectTypes.map((type) => <option key={type} value={type}>{type}</option>)}</select>{errorMessage("projectType")}</label>
      <div className="grid gap-5 md:grid-cols-3">
        <label className={labelClass} htmlFor="steel-testing-area"><RequiredLabel>Area / Locality</RequiredLabel><input id="steel-testing-area" name="area" autoComplete="address-level3" required maxLength={120} placeholder="Neighbourhood or site locality" className={`${controlClass} ${errors.area ? "border-brand-red" : "border-ink-900/12"}`} aria-invalid={Boolean(errors.area)} aria-describedby={describedBy("area")} onChange={() => clearFieldError("area")} />{errorMessage("area")}</label>
        <label className={labelClass} htmlFor="steel-testing-city"><RequiredLabel>City</RequiredLabel><input id="steel-testing-city" name="city" autoComplete="address-level2" required maxLength={120} className={`${controlClass} ${errors.city ? "border-brand-red" : "border-ink-900/12"}`} aria-invalid={Boolean(errors.city)} aria-describedby={describedBy("city")} onChange={() => clearFieldError("city")} />{errorMessage("city")}</label>
        <label className={labelClass} htmlFor="steel-testing-state"><RequiredLabel>State</RequiredLabel><input id="steel-testing-state" name="state" autoComplete="address-level1" required maxLength={120} className={`${controlClass} ${errors.state ? "border-brand-red" : "border-ink-900/12"}`} aria-invalid={Boolean(errors.state)} aria-describedby={describedBy("state")} onChange={() => clearFieldError("state")} />{errorMessage("state")}</label>
      </div>
      <label className={labelClass} htmlFor="steel-testing-description"><RequiredLabel>Description</RequiredLabel><textarea id="steel-testing-description" name="description" required maxLength={1000} className={`focus-ring min-h-36 w-full min-w-0 max-w-full rounded-[6px] border bg-[#f8f9fb] px-4 py-3 text-base font-normal outline-none transition focus:border-brand-blue ${errors.description ? "border-brand-red" : "border-ink-900/12"}`} placeholder="Tell us about the steel testing requirement." aria-invalid={Boolean(errors.description)} aria-describedby={describedBy("description")} onChange={() => clearFieldError("description")} />{errorMessage("description")}</label>
      <p className="text-sm leading-6 text-steel-700">By submitting this form, you agree to be contacted by ARS Green Steel regarding your enquiry. View our <Link href="/privacy-policy" className="focus-ring font-bold text-brand-blue underline decoration-brand-blue/30 underline-offset-4 hover:text-brand-red">Privacy Policy</Link>.</p>
      <button type="submit" disabled={isSubmitting} className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] bg-brand-red px-6 py-3 text-sm font-bold text-white transition hover:bg-[#c90f16] disabled:cursor-wait disabled:opacity-65">{isSubmitting ? "Submitting…" : "Request Testing"}{!isSubmitting && <ArrowRight size={16} aria-hidden="true" />}</button>
      <div aria-live="polite" aria-atomic="true">{status.message && <p className={`text-sm font-semibold leading-6 ${status.tone === "success" ? "text-brand-blue" : "text-brand-red"}`}>{status.message}</p>}</div>
      <a className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] border border-ink-900/12 px-5 text-sm font-bold text-ink-900 transition hover:border-brand-blue hover:text-brand-blue sm:w-fit" href={`tel:${phoneHref}`}><Phone size={17} aria-hidden="true" /> Call {verifiedContactDetails.mobile}</a>
    </form>
  );
}
