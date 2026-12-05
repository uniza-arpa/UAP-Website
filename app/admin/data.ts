export type ContentStatus = "Published" | "Draft" | "Pending";

export interface AdminNotice {
  id: number;
  title: string;
  department: string;
  category: "Academic" | "Admission" | "Events";
  semester: string;
  date: string;
  status: ContentStatus;
}

export interface AdminNews {
  id: number;
  title: string;
  category: string;
  date: string;
  author: string;
  status: ContentStatus;
}

export interface AdminPage {
  id: number;
  title: string;
  slug: string;
  section: string;
  updatedAt: string;
  status: ContentStatus;
}

export interface AdminProgram {
  id: number;
  name: string;
  department: string;
  level: "Undergraduate" | "Graduate";
  credits: number;
  status: ContentStatus;
}

export interface AdminResource {
  id: number;
  title: string;
  category: "Exams" | "Fees" | "Forms" | "Useful Links";
  type: "PDF" | "External" | "Page";
  url: string;
  status: ContentStatus;
}

export interface AdminMedia {
  id: number;
  name: string;
  url: string;
  type: "Image" | "Document";
  size: string;
  uploadedAt: string;
}

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: "Super Admin" | "Editor" | "Publisher";
  office: string;
  status: "Active" | "Inactive";
}

export interface ActivityLog {
  id: number;
  action: string;
  target: string;
  user: string;
  time: string;
}

export const initialNotices: AdminNotice[] = [
  {
    id: 1,
    title: "Schedule of Fall 2026 Semester Final Examinations & Central Seat Plan",
    department: "Office of the Controller of Examinations",
    category: "Academic",
    semester: "Fall 2026",
    date: "13 Dec 2026",
    status: "Published",
  },
  {
    id: 2,
    title: "Admission Open for Spring 2027: Undergraduate & Graduate Programs",
    department: "Admission Office & International Relations",
    category: "Admission",
    semester: "Fall 2026",
    date: "11 Dec 2026",
    status: "Published",
  },
  {
    id: 3,
    title: "Revised Class Schedule during the Holy Month of Ramadan & Winter Recess",
    department: "Office of the Registrar",
    category: "Academic",
    semester: "Fall 2026",
    date: "08 Dec 2026",
    status: "Pending",
  },
  {
    id: 4,
    title: "Payment of Semester Tuition Fees & Tuition Fee Waiver Application Deadline",
    department: "Finance & Accounts Section",
    category: "Academic",
    semester: "Fall 2026",
    date: "05 Dec 2026",
    status: "Published",
  },
  {
    id: 5,
    title: "Registration Open for UAP Annual Inter-Department Sports Tournament 2026–27",
    department: "Directorate of Students' Welfare (DSW)",
    category: "Events",
    semester: "Fall 2026",
    date: "28 Nov 2026",
    status: "Draft",
  },
];

export const initialNews: AdminNews[] = [
  {
    id: 1,
    title: "UAP Project 'Shastho Shokhi' Secures Place Among Top 20 at Bangladesh AI Business Summit 2026",
    category: "AI & Innovation",
    date: "11 Nov 2026",
    author: "Public Relations Office",
    status: "Published",
  },
  {
    id: 2,
    title: "UAP Forms Central Basketball Team Following a Three-Day Selection Camp",
    category: "Sports & Athletics",
    date: "10 Nov 2026",
    author: "DSW Media",
    status: "Published",
  },
  {
    id: 3,
    title: "UAP Hosted Grand Finale of YC Bangladesh Presents AdBlitz Season 9 by IMC",
    category: "Club & Campus Life",
    date: "10 Nov 2026",
    author: "School of Business",
    status: "Published",
  },
  {
    id: 4,
    title: "Department of Civil Engineering Receives 6-Year BAETE Washington Accord Re-Accreditation",
    category: "Accreditation",
    date: "04 Nov 2026",
    author: "IQAC Office",
    status: "Pending",
  },
];

export const initialPages: AdminPage[] = [
  { id: 1, title: "UAP Profile", slug: "/about", section: "About Us", updatedAt: "05 Dec 2026", status: "Published" },
  { id: 2, title: "University Authorities", slug: "/authorities", section: "About Us", updatedAt: "05 Dec 2026", status: "Published" },
  { id: 3, title: "Admissions & How to Apply", slug: "/admissions", section: "Admissions", updatedAt: "02 Dec 2026", status: "Published" },
  { id: 4, title: "Academic Programs", slug: "/programs", section: "Academics", updatedAt: "02 Dec 2026", status: "Published" },
  { id: 5, title: "Contact Us", slug: "/contact", section: "General", updatedAt: "06 Dec 2026", status: "Published" },
  { id: 6, title: "Research & Innovation", slug: "/research", section: "Research", updatedAt: "01 Dec 2026", status: "Draft" },
];

export const initialPrograms: AdminProgram[] = [
  { id: 1, name: "B.Sc. in Computer Science & Engineering", department: "CSE", level: "Undergraduate", credits: 148, status: "Published" },
  { id: 2, name: "B.Sc. in Civil Engineering (BAETE Accredited)", department: "CE", level: "Undergraduate", credits: 160, status: "Published" },
  { id: 3, name: "B.Sc. in Electrical & Electronic Engineering", department: "EEE", level: "Undergraduate", credits: 150, status: "Published" },
  { id: 4, name: "Bachelor of Architecture (B.Arch.)", department: "Architecture", level: "Undergraduate", credits: 194, status: "Published" },
  { id: 5, name: "Bachelor of Business Administration (BBA)", department: "DBA", level: "Undergraduate", credits: 126, status: "Published" },
  { id: 6, name: "M.Sc. in Computer Science & Engineering", department: "CSE", level: "Graduate", credits: 36, status: "Pending" },
];

export const initialResources: AdminResource[] = [
  { id: 1, title: "Controller of Examinations – Timing & Services", category: "Exams", type: "Page", url: "/#news", status: "Published" },
  { id: 2, title: "Academic Calendar", category: "Exams", type: "PDF", url: "/demo-notice.pdf", status: "Published" },
  { id: 3, title: "Tuition, Service Fees & Payment Options", category: "Fees", type: "PDF", url: "/demo-notice.pdf", status: "Published" },
  { id: 4, title: "Bank Deposit Slip", category: "Fees", type: "PDF", url: "/demo-notice.pdf", status: "Published" },
  { id: 5, title: "WES Form Fillup Guidelines", category: "Forms", type: "PDF", url: "/demo-notice.pdf", status: "Published" },
  { id: 6, title: "Student & Faculty Portal (UCAM)", category: "Useful Links", type: "External", url: "https://ucam.uap-bd.edu", status: "Published" },
];

export const initialMedia: AdminMedia[] = [
  { id: 1, name: "uap-campus-exterior.jpg", url: "/uap-campus-exterior.jpg", type: "Image", size: "224 KB", uploadedAt: "05 Dec 2026" },
  { id: 2, name: "uap-campus-atrium.jpg", url: "/uap-campus-atrium.jpg", type: "Image", size: "113 KB", uploadedAt: "28 Nov 2026" },
  { id: 3, name: "uap-convocation.jpg", url: "/uap-convocation.jpg", type: "Image", size: "68 KB", uploadedAt: "28 Nov 2026" },
  { id: 4, name: "uap-news-shastho-shokhi.jpg", url: "/uap-news-shastho-shokhi.jpg", type: "Image", size: "118 KB", uploadedAt: "28 Nov 2026" },
  { id: 5, name: "uap-news-basketball.jpg", url: "/uap-news-basketball.jpg", type: "Image", size: "106 KB", uploadedAt: "28 Nov 2026" },
  { id: 6, name: "demo-notice.pdf", url: "/demo-notice.pdf", type: "Document", size: "12 KB", uploadedAt: "01 Dec 2026" },
];

export const initialUsers: AdminUser[] = [
  { id: 1, name: "Faisal Mohammad Masud", email: "pstovc@uap-bd.edu", role: "Super Admin", office: "Office of the Vice Chancellor", status: "Active" },
  { id: 2, name: "Anika Abida", email: "anikaabida@uap-bd.edu", role: "Editor", office: "Office of the Vice Chancellor", status: "Active" },
  { id: 3, name: "Registrar Office Admin", email: "registrar@uap-bd.edu", role: "Publisher", office: "Office of the Registrar", status: "Active" },
  { id: 4, name: "Admission Desk", email: "admission@uap-bd.edu", role: "Editor", office: "Admission Office", status: "Active" },
];

export const initialActivities: ActivityLog[] = [
  { id: 1, action: "Published notice", target: "Schedule of Fall 2026 Semester Final Examinations", user: "Registrar Office", time: "12 mins ago" },
  { id: 2, action: "Updated page", target: "Contact Us (/contact)", user: "Super Admin", time: "1 hour ago" },
  { id: 3, action: "Submitted for review", target: "Revised Class Schedule during Ramadan", user: "Anika Abida", time: "3 hours ago" },
  { id: 4, action: "Uploaded media", target: "uap-campus-exterior.jpg", user: "Public Relations", time: "Yesterday" },
];
