"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import {
  CONTACT_INQUIRY_TYPES,
  CONTACT_SUBMISSIONS_STORAGE_KEY,
  type ContactInquiryType,
  type ContactSubmission,
} from "../contact-submissions";

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  inquiryType: ContactInquiryType | "";
  message: string;
  attachment: FileList | null;
};

const initialValues: FormValues = {
  fullName: "",
  email: "",
  phone: "",
  inquiryType: "",
  message: "",
  attachment: null,
};

const countryCodes = [
  { label: "Bangladesh", flag: "🇧🇩", code: "+880" },
  { label: "United States", flag: "🇺🇸", code: "+1" },
  { label: "United Kingdom", flag: "🇬🇧", code: "+44" },
  { label: "India", flag: "🇮🇳", code: "+91" },
  { label: "Malaysia", flag: "🇲🇾", code: "+60" },
  { label: "United Arab Emirates", flag: "🇦🇪", code: "+971" },
];

const allowedExtensions = ["pdf", "doc", "docx", "jpg", "jpeg", "png"];
const allowedMimeTypes = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/jpeg",
  "image/png",
];
const maxAttachmentBytes = 2 * 1024 * 1024;

function validatePhoneNumber(value: string, countryCode: string): string | undefined {
  if (!/^[\d\s().-]+$/.test(value.trim())) return "Use digits and standard phone number separators only.";
  const digits = value.replace(/\D/g, "");
  if (!digits) return undefined;

  const validByCountry: Record<string, boolean> = {
    "+880": /^01[3-9]\d{8}$/.test(digits),
    "+1": /^[2-9]\d{2}[2-9]\d{6}$/.test(digits),
    "+44": /^7[1-57-9]\d{8}$/.test(digits),
    "+91": /^[6-9]\d{9}$/.test(digits),
    "+60": /^1\d{8,9}$/.test(digits),
    "+971": /^5[056]\d{7}$/.test(digits),
  };

  if (validByCountry[countryCode]) return undefined;
  if (countryCode === "+880") return "Enter an 11-digit Bangladesh mobile number beginning 013–019.";
  if (countryCode === "+1") return "Enter a valid 10-digit US or Canada phone number.";
  if (countryCode === "+44") return "Enter a valid 10-digit UK mobile number beginning 71–75 or 77–79.";
  if (countryCode === "+91") return "Enter a valid 10-digit India mobile number beginning 6–9.";
  if (countryCode === "+60") return "Enter a valid Malaysia mobile number (9 or 10 digits beginning with 1).";
  return "Enter a valid 9-digit UAE mobile number beginning 50, 55, or 56.";
}

function validateAttachment(files: FileList | null): true | string {
  const attachment = files?.[0];
  if (attachment) {
    const extension = attachment.name.split(".").pop()?.toLowerCase() || "";
    if (!allowedExtensions.includes(extension) || (attachment.type !== "" && !allowedMimeTypes.includes(attachment.type))) {
      return "Attach a PDF, DOC, DOCX, JPG, JPEG, or PNG file.";
    } else if (attachment.size > maxAttachmentBytes) {
      return "The attachment must be 2 MB or smaller.";
    }
  }
  return true;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("Could not read the attachment."));
    reader.onerror = () => reject(new Error("Could not read the attachment. Please try again."));
    reader.readAsDataURL(file);
  });
}

function formatFileSize(bytes: number) {
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function ContactForm() {
  const [phoneCode, setPhoneCode] = useState("+880");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ defaultValues: initialValues, mode: "onBlur", shouldFocusError: true });
  const attachment = useWatch({ control, name: "attachment" })?.[0] ?? null;
  const attachmentField = register("attachment", { validate: validateAttachment });
  const fullNameField = register("fullName", {
    required: "Please enter your full name.",
    validate: (value) => !!value.trim() || "Please enter your full name.",
  });
  const emailField = register("email", {
    required: "Please enter your email address.",
    validate: (value) => {
      const email = value.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) {
        return "Enter a valid email address.";
      }

      const domain = email.split("@")[1];
      const reservedDomains = ["example.com", "example.org", "example.net", "example.edu", "example.test", "test", "localhost"];
      if (reservedDomains.some((reserved) => domain === reserved || domain.endsWith(`.${reserved}`))) {
        return "Enter your real email address, not a sample or test address.";
      }

      return true;
    },
  });
  const phoneField = register("phone", {
    validate: (value) => !value.trim() || validatePhoneNumber(value, phoneCode) || true,
  });
  const inquiryTypeField = register("inquiryType", { required: "Please choose an inquiry type." });
  const messageField = register("message", {
    required: "Please enter a message.",
    validate: (value) => !!value.trim() || "Please enter a message.",
  });

  const clearStatus = () => {
    if (status !== "idle") setStatus("idle");
    setStatusMessage("");
  };

  const submitForm = async (formValues: FormValues) => {
    setStatusMessage("");
    setStatus("loading");
    try {
      const submissions: ContactSubmission[] = JSON.parse(localStorage.getItem(CONTACT_SUBMISSIONS_STORAGE_KEY) || "[]");
      const selectedAttachment = formValues.attachment?.[0] || null;
      const submission: ContactSubmission = {
        id: globalThis.crypto.randomUUID(),
        submittedAt: new Date().toISOString(),
        fullName: formValues.fullName.trim(),
        email: formValues.email.trim(),
        phone: formValues.phone.trim()
          ? `${phoneCode} ${phoneCode === "+880" && formValues.phone.replace(/\D/g, "").startsWith("0") ? formValues.phone.replace(/\D/g, "").slice(1) : formValues.phone.replace(/\D/g, "")}`
          : "",
        inquiryType: formValues.inquiryType as ContactInquiryType,
        message: formValues.message.trim(),
        ...(selectedAttachment ? {
          attachment: {
            name: selectedAttachment.name,
            type: selectedAttachment.type,
            size: selectedAttachment.size,
            dataUrl: await readFileAsDataUrl(selectedAttachment),
          },
        } : {}),
      };
      localStorage.setItem(CONTACT_SUBMISSIONS_STORAGE_KEY, JSON.stringify([submission, ...submissions]));
      reset(initialValues);
      const input = document.getElementById("contact-attachment") as HTMLInputElement | null;
      if (input) input.value = "";
      setStatus("success");
      setStatusMessage("Thank you for getting in touch. Your message has been saved and is ready for the UAP team.");
    } catch {
      setStatus("error");
      setStatusMessage("We couldn’t save your message in this browser. Please try again or contact the relevant office directly.");
    }
  };

  const handleInvalidSubmit = () => {
    setStatus("idle");
    setStatusMessage("");
  };

  const fieldClass = (invalid: boolean) => `w-full rounded-xl border bg-[#F8FAFC] px-4 py-3 text-sm text-[#0A1E3A] outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-[#02428D]/10 ${invalid ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-[#02428D]"}`;

  return (
    <section aria-labelledby="contact-form-title" className="pb-14 md:pb-20">
      <div className="site-container">
        <div className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-sm">
          <div className="grid lg:grid-cols-[0.78fr_1.22fr]">
            <div className="relative overflow-hidden bg-[#02428D] px-6 py-7 text-white sm:px-9 sm:py-9 lg:px-10">
              <div aria-hidden="true" className="absolute -right-14 -top-20 h-64 w-64 rounded-full border-[38px] border-white/5" />
              <div aria-hidden="true" className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full border-[38px] border-white/5" />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white/90">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EF9BCF]" /> We’re here to help
                </span>
                <h2 id="contact-form-title" className="mt-5 text-2xl font-extrabold tracking-tight sm:text-3xl">Send us a message</h2>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-blue-100">Tell us how we can help. Choose a topic and the right UAP team will follow up with you.</p>
                <div className="mt-7 flex items-start gap-3 border-t border-white/15 pt-5 text-xs leading-relaxed text-blue-100">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#F1A5D5]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4m0 4h.01M10.29 3.86l-8.06 14A2 2 0 003.97 21h16.06a2 2 0 001.74-3.14l-8.06-14a2 2 0 00-3.42 0z" /></svg>
                  <span>Submissions are saved on this device for the UAP Admin Panel demo. Please don’t include sensitive personal information.</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit(submitForm, handleInvalidSubmit)} noValidate className="p-5 sm:p-8 lg:p-9" aria-busy={isSubmitting || status === "loading"}>
              <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-full-name" className="mb-1.5 block text-xs font-bold text-[#0A1E3A]">Full Name <span className="text-[#BC2087]">*</span></label>
                  <input id="contact-full-name" autoComplete="name" {...fullNameField} onChange={(event) => { void fullNameField.onChange(event); clearStatus(); }} aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "contact-full-name-error" : undefined} className={fieldClass(!!errors.fullName)} placeholder="Your full name" />
                  {errors.fullName && <p id="contact-full-name-error" className="mt-1 text-xs font-medium text-red-600">{errors.fullName.message}</p>}
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-bold text-[#0A1E3A]">Email Address <span className="text-[#BC2087]">*</span></label>
                  <input id="contact-email" type="email" autoComplete="email" {...emailField} onChange={(event) => { void emailField.onChange(event); clearStatus(); }} aria-invalid={!!errors.email} aria-describedby={errors.email ? "contact-email-error" : undefined} className={fieldClass(!!errors.email)} placeholder="you@example.com" />
                  {errors.email && <p id="contact-email-error" className="mt-1 text-xs font-medium text-red-600">{errors.email.message}</p>}
                </div>
                <div>
                  <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-bold text-[#0A1E3A]">Phone Number <span className="font-normal text-slate-400">(optional)</span></label>
                  <div className={`flex overflow-hidden rounded-xl border bg-[#F8FAFC] transition focus-within:border-[#02428D] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#02428D]/10 ${errors.phone ? "border-red-400" : "border-slate-200"}`}>
                    <select aria-label="Country calling code" value={phoneCode} onChange={(event) => { setPhoneCode(event.target.value); clearErrors("phone"); clearStatus(); }} className="max-w-[105px] border-r border-slate-200 bg-transparent px-2 text-xs font-semibold text-[#0A1E3A] outline-none sm:max-w-[112px] sm:px-2.5">
                      {countryCodes.map((country) => <option key={country.code} value={country.code}>{country.flag} {country.code}</option>)}
                    </select>
                    <input id="contact-phone" type="tel" autoComplete="tel-national" inputMode="tel" {...phoneField} onChange={(event) => { void phoneField.onChange(event); clearStatus(); }} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "contact-phone-error" : undefined} className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-[#0A1E3A] outline-none placeholder:text-slate-400" placeholder={phoneCode === "+880" ? "017 1234 5678" : "1 234 567 890"} />
                  </div>
                  {errors.phone && <p id="contact-phone-error" className="mt-1 text-xs font-medium text-red-600">{errors.phone.message}</p>}
                </div>
                <div>
                  <label htmlFor="contact-inquiry-type" className="mb-1.5 block text-xs font-bold text-[#0A1E3A]">Inquiry Type <span className="text-[#BC2087]">*</span></label>
                  <select id="contact-inquiry-type" {...inquiryTypeField} onChange={(event) => { void inquiryTypeField.onChange(event); clearStatus(); }} aria-invalid={!!errors.inquiryType} aria-describedby={errors.inquiryType ? "contact-inquiry-error" : undefined} className={fieldClass(!!errors.inquiryType)}>
                    <option value="">Select a topic</option>
                    {CONTACT_INQUIRY_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
                  </select>
                  {errors.inquiryType && <p id="contact-inquiry-error" className="mt-1 text-xs font-medium text-red-600">{errors.inquiryType.message}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="mb-1.5 block text-xs font-bold text-[#0A1E3A]">Message <span className="text-[#BC2087]">*</span></label>
                  <textarea id="contact-message" rows={4} {...messageField} onChange={(event) => { void messageField.onChange(event); clearStatus(); }} aria-invalid={!!errors.message} aria-describedby={errors.message ? "contact-message-error" : undefined} className={`${fieldClass(!!errors.message)} resize-y`} placeholder="How can we help you?" />
                  {errors.message && <p id="contact-message-error" className="mt-1 text-xs font-medium text-red-600">{errors.message.message}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="contact-attachment" className="mb-1.5 block text-xs font-bold text-[#0A1E3A]">Attachment <span className="font-normal text-slate-400">(optional)</span></label>
                  <div className={`flex flex-col gap-3 rounded-xl border border-dashed bg-[#F8FAFC] p-3.5 sm:flex-row sm:items-center sm:justify-between ${errors.attachment ? "border-red-400" : "border-slate-300"}`}>
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF3FC] text-[#02428D]"><svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l7.071-7.07a4 4 0 00-5.657-5.658l-7.07 7.071a6 6 0 108.485 8.485L20 13" /></svg></span>
                      <div className="min-w-0"><p className="truncate text-xs font-semibold text-[#0A1E3A]">{attachment ? attachment.name : "Add a supporting document"}</p><p className="mt-0.5 text-[11px] text-slate-500">PDF, DOC, DOCX, JPG or PNG · Up to 2 MB</p></div>
                    </div>
                    <label htmlFor="contact-attachment" className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#02428D] transition hover:border-[#02428D] hover:bg-[#EBF3FC]">{attachment ? "Change file" : "Choose file"}</label>
                    <input id="contact-attachment" type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,image/jpeg,image/png" className="sr-only" {...attachmentField} onChange={(event) => { void attachmentField.onChange(event); clearStatus(); }} aria-describedby={errors.attachment ? "contact-attachment-error" : undefined} />
                  </div>
                  {attachment && <div className="mt-1 flex items-center justify-between gap-2 px-1 text-[11px] text-slate-500"><span>{formatFileSize(attachment.size)}</span><button type="button" onClick={() => { setValue("attachment", null, { shouldValidate: true }); clearStatus(); const input = document.getElementById("contact-attachment") as HTMLInputElement | null; if (input) input.value = ""; }} className="font-semibold text-[#02428D] hover:text-[#BC2087]">Remove</button></div>}
                  {errors.attachment && <p id="contact-attachment-error" className="mt-1 text-xs font-medium text-red-600">{errors.attachment.message}</p>}
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div aria-live="polite" role={status === "error" ? "alert" : "status"} className={`text-xs leading-relaxed ${status === "success" ? "font-semibold text-emerald-700" : status === "error" ? "font-semibold text-red-600" : "text-slate-500"}`}>
                  {statusMessage || (attachment ? `${attachment.name} · ${formatFileSize(attachment.size)}` : "Fields marked * are required.")}
                </div>
                <button type="submit" disabled={isSubmitting || status === "loading"} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#BC2087] px-6 py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#9c156e] focus:outline-none focus:ring-4 focus:ring-[#BC2087]/20 disabled:cursor-wait disabled:opacity-70">
                  {isSubmitting || status === "loading" ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Saving…</> : status === "success" ? <>Message sent <span aria-hidden="true">✓</span></> : <>Send message <span aria-hidden="true">→</span></>}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
