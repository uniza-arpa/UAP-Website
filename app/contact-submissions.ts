export const CONTACT_SUBMISSIONS_STORAGE_KEY = "uap-contact-submissions";

export const CONTACT_INQUIRY_TYPES = [
  "General Inquiry",
  "Admission",
  "Academic",
  "Technical Support",
  "Partnership",
  "Other",
] as const;

export type ContactInquiryType = (typeof CONTACT_INQUIRY_TYPES)[number];

export interface ContactSubmission {
  id: string;
  submittedAt: string;
  fullName: string;
  email: string;
  phone: string;
  inquiryType: ContactInquiryType;
  message: string;
  attachment?: {
    name: string;
    type: string;
    size: number;
    dataUrl: string;
  };
}
