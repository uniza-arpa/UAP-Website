"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { CONTACT_SUBMISSIONS_STORAGE_KEY, type ContactSubmission } from "../contact-submissions";
import {
  initialNotices,
  initialNews,
  initialPages,
  initialPrograms,
  initialResources,
  initialMedia,
  initialUsers,
  initialActivities,
  type AdminNotice,
  type AdminNews,
  type AdminPage,
  type AdminProgram,
  type AdminResource,
  type AdminMedia,
  type AdminUser,
  type ActivityLog,
  type ContentStatus,
} from "./data";

type NavKey =
  | "dashboard"
  | "notices"
  | "news"
  | "pages"
  | "programs"
  | "resources"
  | "media"
  | "users"
  | "inquiries"
  | "settings";

const navItems: { key: NavKey; label: string; icon: React.ReactNode }[] = [
  {
    key: "dashboard",
    label: "Dashboard",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
  },
  {
    key: "notices",
    label: "Notice Management",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    key: "news",
    label: "News & Events",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
      </svg>
    ),
  },
  {
    key: "pages",
    label: "Page Management",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
  },
  {
    key: "programs",
    label: "Academic Programs",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
  },
  {
    key: "resources",
    label: "Resources",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
      </svg>
    ),
  },
  {
    key: "media",
    label: "Media Library",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    key: "users",
    label: "User Management",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    key: "inquiries",
    label: "Contact Inquiries",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l8.1 5.4a1.6 1.6 0 001.8 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    key: "settings",
    label: "Settings",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

function StatusPill({ status }: { status: ContentStatus | "Active" | "Inactive" }) {
  const styles: Record<string, string> = {
    Published: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Pending: "bg-amber-50 text-amber-700 border-amber-200",
    Draft: "bg-slate-100 text-slate-600 border-slate-200",
    Inactive: "bg-slate-100 text-slate-500 border-slate-200",
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
        styles[status] || styles.Draft
      }`}
    >
      {status}
    </span>
  );
}

export default function AdminDashboardPage() {
  const [activeNav, setActiveNav] = useState<NavKey>("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // Content states (client-side demo state ready for API wiring)
  const [notices, setNotices] = useState<AdminNotice[]>(initialNotices);
  const [news, setNews] = useState<AdminNews[]>(initialNews);
  const [pages, setPages] = useState<AdminPage[]>(initialPages);
  const [programs, setPrograms] = useState<AdminProgram[]>(initialPrograms);
  const [resources, setResources] = useState<AdminResource[]>(initialResources);
  const [media, setMedia] = useState<AdminMedia[]>(initialMedia);
  const [users, setUsers] = useState<AdminUser[]>(initialUsers);
  const [activities, setActivities] = useState<ActivityLog[]>(initialActivities);
  const [contactSubmissions, setContactSubmissions] = useState<ContactSubmission[]>([]);

  useEffect(() => {
    const loadSubmissions = () => {
      try {
        const saved = JSON.parse(localStorage.getItem(CONTACT_SUBMISSIONS_STORAGE_KEY) || "[]");
        setContactSubmissions(Array.isArray(saved) ? saved : []);
      } catch {
        setContactSubmissions([]);
      }
    };
    loadSubmissions();
    window.addEventListener("storage", loadSubmissions);
    return () => window.removeEventListener("storage", loadSubmissions);
  }, []);

  // Search & filter states per module
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");

  // Delete confirmation dialog state
  const [deleteTarget, setDeleteTarget] = useState<{
    module: NavKey;
    id: number;
    label: string;
  } | null>(null);

  // Create / Edit Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formSecondary, setFormSecondary] = useState("");
  const [formCategory, setFormCategory] = useState("");
  const [formStatus, setFormStatus] = useState<ContentStatus>("Published");
  const [formExtra, setFormExtra] = useState("");

  // Settings state
  const [siteName, setSiteName] = useState("University of Asia Pacific");
  const [admissionSession, setAdmissionSession] = useState("Fall 2026");
  const [contactEmail, setContactEmail] = useState("uapadmin@uap-bd.edu");
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [settingsSaved, setSettingsSaved] = useState(false);

  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const pushActivity = (action: string, target: string) => {
    setActivities((prev) => [
      { id: Date.now(), action, target, user: "Admin User", time: "Just now" },
      ...prev.slice(0, 7),
    ]);
  };

  const pendingCount = useMemo(
    () =>
      notices.filter((n) => n.status === "Pending").length +
      news.filter((n) => n.status === "Pending").length +
      programs.filter((p) => p.status === "Pending").length,
    [notices, news, programs]
  );

  const publishedPagesCount = useMemo(
    () => pages.filter((p) => p.status === "Published").length,
    [pages]
  );

  const switchSection = (key: NavKey) => {
    setActiveNav(key);
    setSearchQuery("");
    setStatusFilter("All");
    setCategoryFilter("All");
    setMobileSidebarOpen(false);
  };

  const openCreateModal = (targetModule?: NavKey) => {
    const mod = targetModule || activeNav;
    if (targetModule) switchSection(targetModule);
    setEditingId(null);
    setFormTitle("");
    setFormSecondary("");
    setFormExtra("");
    setFormStatus("Published");
    if (mod === "notices") setFormCategory("Academic");
    else if (mod === "news") setFormCategory("AI & Innovation");
    else if (mod === "programs") setFormCategory("Undergraduate");
    else if (mod === "resources") setFormCategory("Forms");
    else if (mod === "media") setFormCategory("Image");
    else if (mod === "users") setFormCategory("Editor");
    else setFormCategory("General");
    setModalOpen(true);
  };

  const openEditNotice = (item: AdminNotice) => {
    setEditingId(item.id);
    setFormTitle(item.title);
    setFormSecondary(item.department);
    setFormCategory(item.category);
    setFormStatus(item.status);
    setFormExtra(item.semester);
    setModalOpen(true);
  };

  const openEditNews = (item: AdminNews) => {
    setEditingId(item.id);
    setFormTitle(item.title);
    setFormSecondary(item.author);
    setFormCategory(item.category);
    setFormStatus(item.status);
    setFormExtra(item.date);
    setModalOpen(true);
  };

  const openEditPage = (item: AdminPage) => {
    setEditingId(item.id);
    setFormTitle(item.title);
    setFormSecondary(item.slug);
    setFormCategory(item.section);
    setFormStatus(item.status);
    setModalOpen(true);
  };

  const openEditProgram = (item: AdminProgram) => {
    setEditingId(item.id);
    setFormTitle(item.name);
    setFormSecondary(item.department);
    setFormCategory(item.level);
    setFormStatus(item.status);
    setFormExtra(String(item.credits));
    setModalOpen(true);
  };

  const openEditResource = (item: AdminResource) => {
    setEditingId(item.id);
    setFormTitle(item.title);
    setFormSecondary(item.url);
    setFormCategory(item.category);
    setFormStatus(item.status);
    setFormExtra(item.type);
    setModalOpen(true);
  };

  const openEditUser = (item: AdminUser) => {
    setEditingId(item.id);
    setFormTitle(item.name);
    setFormSecondary(item.email);
    setFormCategory(item.role);
    setFormExtra(item.office);
    setFormStatus(item.status === "Active" ? "Published" : "Draft");
    setModalOpen(true);
  };

  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;

    const nowDate = "06 Dec 2026";
    if (activeNav === "notices") {
      if (editingId) {
        setNotices((prev) =>
          prev.map((n) =>
            n.id === editingId
              ? {
                  ...n,
                  title: formTitle.trim(),
                  department: formSecondary.trim() || "Office of the Registrar",
                  category: (formCategory as AdminNotice["category"]) || "Academic",
                  status: formStatus,
                  semester: formExtra.trim() || "Fall 2026",
                }
              : n
          )
        );
        pushActivity("Updated notice", formTitle.trim());
      } else {
        setNotices((prev) => [
          {
            id: Date.now(),
            title: formTitle.trim(),
            department: formSecondary.trim() || "Office of the Registrar",
            category: (formCategory as AdminNotice["category"]) || "Academic",
            semester: formExtra.trim() || "Fall 2026",
            date: nowDate,
            status: formStatus,
          },
          ...prev,
        ]);
        pushActivity("Created notice", formTitle.trim());
      }
    } else if (activeNav === "news") {
      if (editingId) {
        setNews((prev) =>
          prev.map((n) =>
            n.id === editingId
              ? {
                  ...n,
                  title: formTitle.trim(),
                  author: formSecondary.trim() || "Public Relations Office",
                  category: formCategory.trim() || "Campus Life",
                  status: formStatus,
                }
              : n
          )
        );
        pushActivity("Updated news", formTitle.trim());
      } else {
        setNews((prev) => [
          {
            id: Date.now(),
            title: formTitle.trim(),
            author: formSecondary.trim() || "Public Relations Office",
            category: formCategory.trim() || "Campus Life",
            date: nowDate,
            status: formStatus,
          },
          ...prev,
        ]);
        pushActivity("Created news article", formTitle.trim());
      }
    } else if (activeNav === "pages") {
      if (editingId) {
        setPages((prev) =>
          prev.map((p) =>
            p.id === editingId
              ? {
                  ...p,
                  title: formTitle.trim(),
                  slug: formSecondary.trim() || "/page",
                  section: formCategory.trim() || "General",
                  status: formStatus,
                  updatedAt: nowDate,
                }
              : p
          )
        );
        pushActivity("Updated page", formTitle.trim());
      } else {
        setPages((prev) => [
          {
            id: Date.now(),
            title: formTitle.trim(),
            slug: formSecondary.trim() || `/${formTitle.toLowerCase().replace(/\s+/g, "-")}`,
            section: formCategory.trim() || "General",
            updatedAt: nowDate,
            status: formStatus,
          },
          ...prev,
        ]);
        pushActivity("Created page", formTitle.trim());
      }
    } else if (activeNav === "programs") {
      if (editingId) {
        setPrograms((prev) =>
          prev.map((p) =>
            p.id === editingId
              ? {
                  ...p,
                  name: formTitle.trim(),
                  department: formSecondary.trim() || "CSE",
                  level: (formCategory as AdminProgram["level"]) || "Undergraduate",
                  credits: Number(formExtra) || 140,
                  status: formStatus,
                }
              : p
          )
        );
        pushActivity("Updated program", formTitle.trim());
      } else {
        setPrograms((prev) => [
          {
            id: Date.now(),
            name: formTitle.trim(),
            department: formSecondary.trim() || "CSE",
            level: (formCategory as AdminProgram["level"]) || "Undergraduate",
            credits: Number(formExtra) || 140,
            status: formStatus,
          },
          ...prev,
        ]);
        pushActivity("Added program", formTitle.trim());
      }
    } else if (activeNav === "resources") {
      if (editingId) {
        setResources((prev) =>
          prev.map((r) =>
            r.id === editingId
              ? {
                  ...r,
                  title: formTitle.trim(),
                  url: formSecondary.trim() || "/demo-notice.pdf",
                  category: (formCategory as AdminResource["category"]) || "Forms",
                  type: (formExtra as AdminResource["type"]) || "PDF",
                  status: formStatus,
                }
              : r
          )
        );
        pushActivity("Updated resource", formTitle.trim());
      } else {
        setResources((prev) => [
          {
            id: Date.now(),
            title: formTitle.trim(),
            url: formSecondary.trim() || "/demo-notice.pdf",
            category: (formCategory as AdminResource["category"]) || "Forms",
            type: (formExtra as AdminResource["type"]) || "PDF",
            status: formStatus,
          },
          ...prev,
        ]);
        pushActivity("Added resource", formTitle.trim());
      }
    } else if (activeNav === "media") {
      setMedia((prev) => [
        {
          id: Date.now(),
          name: formTitle.trim(),
          url: formSecondary.trim() || "/uap-campus-exterior.jpg",
          type: (formCategory as AdminMedia["type"]) || "Image",
          size: formExtra.trim() || "180 KB",
          uploadedAt: nowDate,
        },
        ...prev,
      ]);
      pushActivity("Uploaded media", formTitle.trim());
    } else if (activeNav === "users") {
      const userStatus = formStatus === "Published" ? "Active" : "Inactive";
      if (editingId) {
        setUsers((prev) =>
          prev.map((u) =>
            u.id === editingId
              ? {
                  ...u,
                  name: formTitle.trim(),
                  email: formSecondary.trim() || "user@uap-bd.edu",
                  role: (formCategory as AdminUser["role"]) || "Editor",
                  office: formExtra.trim() || "Administration",
                  status: userStatus,
                }
              : u
          )
        );
        pushActivity("Updated user", formTitle.trim());
      } else {
        setUsers((prev) => [
          {
            id: Date.now(),
            name: formTitle.trim(),
            email: formSecondary.trim() || "user@uap-bd.edu",
            role: (formCategory as AdminUser["role"]) || "Editor",
            office: formExtra.trim() || "Administration",
            status: userStatus,
          },
          ...prev,
        ]);
        pushActivity("Added user", formTitle.trim());
      }
    }

    setModalOpen(false);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    const { module, id, label } = deleteTarget;
    if (module === "notices") setNotices((p) => p.filter((x) => x.id !== id));
    if (module === "news") setNews((p) => p.filter((x) => x.id !== id));
    if (module === "pages") setPages((p) => p.filter((x) => x.id !== id));
    if (module === "programs") setPrograms((p) => p.filter((x) => x.id !== id));
    if (module === "resources") setResources((p) => p.filter((x) => x.id !== id));
    if (module === "media") setMedia((p) => p.filter((x) => x.id !== id));
    if (module === "users") setUsers((p) => p.filter((x) => x.id !== id));
    pushActivity("Deleted item", label);
    setDeleteTarget(null);
  };

  const togglePublishStatus = (module: "notices" | "news" | "pages" | "programs" | "resources", id: number) => {
    const flip = (s: ContentStatus): ContentStatus => (s === "Published" ? "Draft" : "Published");
    if (module === "notices") {
      setNotices((prev) => prev.map((x) => (x.id === id ? { ...x, status: flip(x.status) } : x)));
    } else if (module === "news") {
      setNews((prev) => prev.map((x) => (x.id === id ? { ...x, status: flip(x.status) } : x)));
    } else if (module === "pages") {
      setPages((prev) => prev.map((x) => (x.id === id ? { ...x, status: flip(x.status) } : x)));
    } else if (module === "programs") {
      setPrograms((prev) => prev.map((x) => (x.id === id ? { ...x, status: flip(x.status) } : x)));
    } else if (module === "resources") {
      setResources((prev) => prev.map((x) => (x.id === id ? { ...x, status: flip(x.status) } : x)));
    }
    pushActivity("Toggled publish status", `${module} #${id}`);
  };

  const q = searchQuery.trim().toLowerCase();
  const filteredNotices = notices.filter(
    (n) =>
      (!q || n.title.toLowerCase().includes(q) || n.department.toLowerCase().includes(q)) &&
      (statusFilter === "All" || n.status === statusFilter) &&
      (categoryFilter === "All" || n.category === categoryFilter)
  );
  const filteredNews = news.filter(
    (n) =>
      (!q || n.title.toLowerCase().includes(q) || n.author.toLowerCase().includes(q)) &&
      (statusFilter === "All" || n.status === statusFilter)
  );
  const filteredPages = pages.filter(
    (p) =>
      (!q || p.title.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q)) &&
      (statusFilter === "All" || p.status === statusFilter)
  );
  const filteredPrograms = programs.filter(
    (p) =>
      (!q || p.name.toLowerCase().includes(q) || p.department.toLowerCase().includes(q)) &&
      (statusFilter === "All" || p.status === statusFilter) &&
      (categoryFilter === "All" || p.level === categoryFilter)
  );
  const filteredResources = resources.filter(
    (r) =>
      (!q || r.title.toLowerCase().includes(q)) &&
      (statusFilter === "All" || r.status === statusFilter) &&
      (categoryFilter === "All" || r.category === categoryFilter)
  );
  const filteredMedia = media.filter(
    (m) =>
      (!q || m.name.toLowerCase().includes(q)) &&
      (categoryFilter === "All" || m.type === categoryFilter)
  );
  const filteredUsers = users.filter(
    (u) =>
      (!q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)) &&
      (categoryFilter === "All" || u.role === categoryFilter)
  );
  const filteredContactSubmissions = contactSubmissions.filter((submission) => {
    const q = searchQuery.trim().toLowerCase();
    return !q || [submission.fullName, submission.email, submission.phone, submission.inquiryType, submission.message]
      .some((value) => value.toLowerCase().includes(q));
  });

  const currentNavLabel = navItems.find((i) => i.key === activeNav)?.label || "Dashboard";

  return (
    <div className="min-h-screen bg-[#F1F5FA] flex text-[#0A1E3A]">
      {/* Mobile Sidebar Backdrop */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-[#0A1E3A]/40 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* LEFT SIDEBAR (Collapsible on desktop, slide-over on mobile) */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen bg-[#0A1E3A] text-white flex flex-col justify-between transition-all duration-300 shrink-0 ${
          sidebarCollapsed ? "lg:w-[76px]" : "lg:w-64"
        } ${mobileSidebarOpen ? "translate-x-0 w-64" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Top Logo & Collapse */}
        <div>
          <div className="h-16 px-4 flex items-center justify-between border-b border-white/10">
            <Link href="/admin" className="flex items-center gap-2.5 no-underline overflow-hidden">
              <div className="w-9 h-9 rounded-xl bg-white p-1 shrink-0 flex items-center justify-center">
                <img
                  src="/uap-logo-transparent.png"
                  alt="UAP Crest"
                  className="w-full h-full object-contain"
                />
              </div>
              {!sidebarCollapsed && (
                <div className="truncate">
                  <div className="text-xs font-black tracking-tight text-white font-heading">
                    UAP ADMIN
                  </div>
                  <div className="text-[10px] text-slate-400">Management Console</div>
                </div>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              aria-label="Close menu"
              className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:bg-white/10"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-140px)]">
            {navItems.map((item) => {
              const isActive = activeNav === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => switchSection(item.key)}
                  title={sidebarCollapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#BC2087] text-white shadow-sm"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  } ${sidebarCollapsed ? "lg:justify-center lg:px-0" : ""}`}
                >
                  <span className="shrink-0">{item.icon}</span>
                  {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Links */}
        <div className="p-3 border-t border-white/10 space-y-1">
          <Link
            href="/"
            className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white no-underline transition-colors ${
              sidebarCollapsed ? "lg:justify-center lg:px-0" : ""
            }`}
            title="View Public Website"
          >
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            {!sidebarCollapsed && <span>Public Website</span>}
          </Link>
          <Link
            href="/admin/login"
            className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-pink-200 hover:bg-white/10 hover:text-white no-underline transition-colors ${
              sidebarCollapsed ? "lg:justify-center lg:px-0" : ""
            }`}
            title="Sign Out"
          >
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            {!sidebarCollapsed && <span>Sign Out</span>}
          </Link>
        </div>
      </aside>

      {/* MAIN CONTENT SHELL */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* TOP NAVIGATION BAR */}
        <header className="sticky top-0 z-30 h-16 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            {/* Mobile drawer button */}
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open navigation"
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Desktop collapse button */}
            <button
              type="button"
              onClick={() => setSidebarCollapsed((prev) => !prev)}
              aria-label="Toggle sidebar"
              className="hidden lg:inline-flex p-2 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-[#0A1E3A] transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h10M4 18h16" />
              </svg>
            </button>

            <div className="truncate">
              <div className="text-[11px] font-semibold text-slate-400 leading-none">
                Admin / {currentNavLabel}
              </div>
              <h1 className="text-base sm:text-lg font-extrabold text-[#0A1E3A] font-heading tracking-tight truncate mt-0.5">
                {currentNavLabel}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF3FC] text-[#02428D] text-[11px] font-bold">
              Demo Session
            </span>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((p) => !p);
                  setProfileOpen(false);
                }}
                aria-label="Notifications"
                className="relative w-9 h-9 rounded-full bg-[#F8FAFC] border border-slate-200 hover:border-[#02428D] flex items-center justify-center text-slate-600 cursor-pointer transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                {pendingCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#BC2087] ring-2 ring-white" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-white shadow-xl border border-slate-200/80 p-3 z-50">
                  <div className="text-xs font-extrabold text-[#0A1E3A] pb-2 mb-2 border-b border-slate-100 flex justify-between">
                    <span>Notifications</span>
                    <span className="text-[#BC2087]">{pendingCount} pending</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    {activities.slice(0, 3).map((act) => (
                      <div key={act.id} className="p-2 rounded-xl bg-[#F8FAFC]">
                        <div className="font-semibold text-[#0A1E3A]">{act.action}</div>
                        <div className="text-slate-500 truncate">{act.target}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{act.time}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Admin Profile */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((p) => !p);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full bg-[#F8FAFC] border border-slate-200 hover:border-[#02428D] transition-colors cursor-pointer"
              >
                <div className="w-7 h-7 rounded-full bg-[#02428D] text-white text-xs font-bold flex items-center justify-center">
                  UA
                </div>
                <div className="hidden sm:block text-left">
                  <div className="text-xs font-bold text-[#0A1E3A] leading-none">Admin User</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Super Admin</div>
                </div>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-white shadow-xl border border-slate-200/80 p-1.5 z-50 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      switchSection("settings");
                      setProfileOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#02428D] cursor-pointer"
                  >
                    Portal Settings
                  </button>
                  <Link
                    href="/admin/login"
                    className="block px-3 py-2 rounded-xl font-semibold text-[#BC2087] hover:bg-pink-50 no-underline"
                  >
                    Sign Out
                  </Link>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* MAIN WORKSPACE */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
          {/* 1. DASHBOARD OVERVIEW */}
          {activeNav === "dashboard" && (
            <>
              {/* Summary KPI Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Total Notices
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-[#0A1E3A] font-heading mt-1">
                    {notices.length}
                  </div>
                  <div className="text-xs text-[#02428D] font-semibold mt-1">
                    {notices.filter((n) => n.status === "Published").length} Published
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    News & Events
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-[#0A1E3A] font-heading mt-1">
                    {news.length}
                  </div>
                  <div className="text-xs text-[#02428D] font-semibold mt-1">
                    {news.filter((n) => n.status === "Published").length} Live Stories
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Published Pages
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-[#0A1E3A] font-heading mt-1">
                    {publishedPagesCount}
                  </div>
                  <div className="text-xs text-slate-500 font-medium mt-1">
                    of {pages.length} total pages
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Pending Content
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-[#BC2087] font-heading mt-1">
                    {pendingCount}
                  </div>
                  <div className="text-xs text-slate-500 font-medium mt-1">
                    Awaiting review
                  </div>
                </div>
              </div>

              {/* Quick Action Shortcuts */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  Quick Actions
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openCreateModal("notices")}
                    className="px-4 py-2 rounded-full text-xs font-bold text-white bg-[#02428D] hover:brightness-110 transition-all cursor-pointer"
                  >
                    + New Notice
                  </button>
                  <button
                    type="button"
                    onClick={() => openCreateModal("news")}
                    className="px-4 py-2 rounded-full text-xs font-bold text-white bg-[#BC2087] hover:brightness-110 transition-all cursor-pointer"
                  >
                    + New News Article
                  </button>
                  <button
                    type="button"
                    onClick={() => openCreateModal("resources")}
                    className="px-4 py-2 rounded-full text-xs font-bold text-[#0A1E3A] bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
                  >
                    + Add Resource
                  </button>
                  <button
                    type="button"
                    onClick={() => switchSection("pages")}
                    className="px-4 py-2 rounded-full text-xs font-bold text-[#02428D] bg-[#EBF3FC] hover:bg-blue-100 transition-colors cursor-pointer"
                  >
                    Manage Pages
                  </button>
                </div>
              </div>

              {/* Recent Notices & Recent Activities */}
              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                    <h2 className="text-sm font-extrabold text-[#0A1E3A] font-heading">
                      Recently Published Notices
                    </h2>
                    <button
                      type="button"
                      onClick={() => switchSection("notices")}
                      className="text-xs font-bold text-[#02428D] hover:text-[#BC2087] cursor-pointer"
                    >
                      View All →
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {notices.slice(0, 4).map((n) => (
                      <div
                        key={n.id}
                        className="px-6 py-3.5 flex items-center justify-between gap-4 hover:bg-[#F8FAFC]"
                      >
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold text-[#0A1E3A] truncate">
                            {n.title}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {n.category} · {n.date}
                          </div>
                        </div>
                        <StatusPill status={n.status} />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-100">
                    <h2 className="text-sm font-extrabold text-[#0A1E3A] font-heading">
                      Recent Activities
                    </h2>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {activities.slice(0, 5).map((act) => (
                      <div key={act.id} className="px-6 py-3.5 flex items-start gap-3">
                        <span className="w-2 h-2 rounded-full bg-[#BC2087] mt-1.5 shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-[#0A1E3A]">
                            {act.action}: <span className="font-semibold text-slate-600">{act.target}</span>
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5">
                            {act.user} · {act.time}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* 2. SHARED TOOLBAR FOR CONTENT MODULES (Except Dashboard & Settings) */}
          {activeNav !== "dashboard" && activeNav !== "settings" && (
            <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5 flex-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Search ${currentNavLabel.toLowerCase()}...`}
                  className="w-full sm:w-64 px-4 py-2 text-xs sm:text-sm rounded-full bg-[#F8FAFC] border border-slate-200 focus:outline-none focus:border-[#02428D]"
                />

                {(activeNav === "notices" ||
                  activeNav === "news" ||
                  activeNav === "pages" ||
                  activeNav === "programs" ||
                  activeNav === "resources") && (
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    aria-label="Filter by status"
                    className="px-3.5 py-2 text-xs rounded-full bg-[#F8FAFC] border border-slate-200 text-[#0A1E3A] focus:outline-none focus:border-[#02428D]"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Published">Published</option>
                    <option value="Pending">Pending</option>
                    <option value="Draft">Draft</option>
                  </select>
                )}

                {activeNav === "notices" && (
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="px-3.5 py-2 text-xs rounded-full bg-[#F8FAFC] border border-slate-200"
                  >
                    <option value="All">All Categories</option>
                    <option value="Academic">Academic</option>
                    <option value="Admission">Admission</option>
                    <option value="Events">Events</option>
                  </select>
                )}

                {activeNav === "programs" && (
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="px-3.5 py-2 text-xs rounded-full bg-[#F8FAFC] border border-slate-200"
                  >
                    <option value="All">All Levels</option>
                    <option value="Undergraduate">Undergraduate</option>
                    <option value="Graduate">Graduate</option>
                  </select>
                )}

                {activeNav === "resources" && (
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="px-3.5 py-2 text-xs rounded-full bg-[#F8FAFC] border border-slate-200"
                  >
                    <option value="All">All Categories</option>
                    <option value="Exams">Exams</option>
                    <option value="Fees">Fees</option>
                    <option value="Forms">Forms</option>
                    <option value="Useful Links">Useful Links</option>
                  </select>
                )}

                {activeNav === "media" && (
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="px-3.5 py-2 text-xs rounded-full bg-[#F8FAFC] border border-slate-200"
                  >
                    <option value="All">All Types</option>
                    <option value="Image">Images</option>
                    <option value="Document">Documents</option>
                  </select>
                )}
              </div>

              {activeNav !== "inquiries" && (
                <button
                  type="button"
                  onClick={() => openCreateModal()}
                  className="px-5 py-2 rounded-full text-xs font-bold text-white bg-[#02428D] hover:bg-[#BC2087] transition-colors shrink-0 cursor-pointer"
                >
                  + Add New
                </button>
              )}
            </div>
          )}

          {activeNav === "inquiries" && (
            <section aria-labelledby="contact-inquiries-title" className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h2 id="contact-inquiries-title" className="text-lg font-extrabold text-[#0A1E3A] font-heading">Contact Inquiries</h2>
                  <p className="mt-1 text-xs text-slate-500">Messages submitted through the public Contact Us form on this browser.</p>
                </div>
                <span className="rounded-full bg-[#EBF3FC] px-3 py-1 text-xs font-bold text-[#02428D]">{contactSubmissions.length} {contactSubmissions.length === 1 ? "submission" : "submissions"}</span>
              </div>
              {filteredContactSubmissions.length === 0 ? (
                <div className="rounded-3xl border border-slate-200/80 bg-white px-6 py-14 text-center shadow-xs">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EBF3FC] text-[#02428D]"><svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l8.1 5.4a1.6 1.6 0 001.8 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg></span>
                  <h3 className="mt-4 text-sm font-bold text-[#0A1E3A]">{searchQuery ? "No matching inquiries" : "No contact inquiries yet"}</h3>
                  <p className="mt-1 text-xs text-slate-500">{searchQuery ? "Try another search term." : "Submissions will appear here after someone sends the Contact Us form."}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredContactSubmissions.map((submission) => (
                    <article key={submission.id} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-extrabold text-[#0A1E3A]">{submission.fullName}</h3>
                            <span className="rounded-full bg-[#FCEEF7] px-2.5 py-1 text-[10px] font-bold text-[#BC2087]">{submission.inquiryType}</span>
                          </div>
                          <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500">
                            <a className="font-semibold text-[#02428D] hover:text-[#BC2087]" href={`mailto:${submission.email}`}>{submission.email}</a>
                            {submission.phone && <a className="hover:text-[#02428D]" href={`tel:${submission.phone.replace(/[^+\d]/g, "")}`}>{submission.phone}</a>}
                          </div>
                        </div>
                        <time className="shrink-0 text-[11px] font-medium text-slate-400" dateTime={submission.submittedAt}>{new Date(submission.submittedAt).toLocaleString()}</time>
                      </div>
                      <p className="mt-4 whitespace-pre-wrap break-words rounded-xl bg-[#F8FAFC] p-4 text-xs leading-relaxed text-slate-700">{submission.message}</p>
                      {submission.attachment && (
                        <a href={submission.attachment.dataUrl} download={submission.attachment.name} className="mt-3 inline-flex items-center gap-2 rounded-full border border-slate-200 px-3.5 py-2 text-xs font-bold text-[#02428D] no-underline transition hover:border-[#02428D] hover:bg-[#EBF3FC]">
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M7 10l5 5 5-5m-5 5V3" /></svg>
                          {submission.attachment.name} · {(submission.attachment.size / 1024).toFixed(0)} KB
                        </a>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* 3. NOTICE MANAGEMENT TABLE */}
          {activeNav === "notices" && (
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
              {filteredNotices.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#F8FAFC] border-b border-slate-200/80 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                        <th className="py-3.5 px-5">Notice Title</th>
                        <th className="py-3.5 px-4">Category</th>
                        <th className="py-3.5 px-4">Date</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {filteredNotices.map((item) => (
                        <tr key={item.id} className="hover:bg-[#F8FAFC]/70">
                          <td className="py-3.5 px-5 max-w-md">
                            <div className="font-bold text-[#0A1E3A]">{item.title}</div>
                            <div className="text-[11px] text-slate-500 mt-0.5">{item.department}</div>
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-slate-600">{item.category}</td>
                          <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">{item.date}</td>
                          <td className="py-3.5 px-4">
                            <StatusPill status={item.status} />
                          </td>
                          <td className="py-3.5 px-5 text-right whitespace-nowrap space-x-2">
                            <button
                              type="button"
                              onClick={() => togglePublishStatus("notices", item.id)}
                              className="text-[#02428D] hover:underline font-bold cursor-pointer"
                            >
                              {item.status === "Published" ? "Unpublish" : "Publish"}
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditNotice(item)}
                              className="text-slate-600 hover:text-[#0A1E3A] font-bold cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setDeleteTarget({ module: "notices", id: item.id, label: item.title })
                              }
                              className="text-red-600 hover:underline font-bold cursor-pointer"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <EmptyState onReset={() => { setSearchQuery(""); setStatusFilter("All"); setCategoryFilter("All"); }} />
              )}
            </div>
          )}

          {/* 4. NEWS & EVENTS TABLE */}
          {activeNav === "news" && (
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
              {filteredNews.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#F8FAFC] border-b border-slate-200/80 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                        <th className="py-3.5 px-5">Headline</th>
                        <th className="py-3.5 px-4">Category</th>
                        <th className="py-3.5 px-4">Date</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {filteredNews.map((item) => (
                        <tr key={item.id} className="hover:bg-[#F8FAFC]/70">
                          <td className="py-3.5 px-5 max-w-md">
                            <div className="font-bold text-[#0A1E3A]">{item.title}</div>
                            <div className="text-[11px] text-slate-500 mt-0.5">{item.author}</div>
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-slate-600">{item.category}</td>
                          <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">{item.date}</td>
                          <td className="py-3.5 px-4">
                            <StatusPill status={item.status} />
                          </td>
                          <td className="py-3.5 px-5 text-right whitespace-nowrap space-x-2">
                            <button
                              type="button"
                              onClick={() => togglePublishStatus("news", item.id)}
                              className="text-[#02428D] hover:underline font-bold cursor-pointer"
                            >
                              {item.status === "Published" ? "Unpublish" : "Publish"}
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditNews(item)}
                              className="text-slate-600 hover:text-[#0A1E3A] font-bold cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setDeleteTarget({ module: "news", id: item.id, label: item.title })
                              }
                              className="text-red-600 hover:underline font-bold cursor-pointer"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <EmptyState onReset={() => { setSearchQuery(""); setStatusFilter("All"); }} />
              )}
            </div>
          )}

          {/* 5. PAGE MANAGEMENT TABLE */}
          {activeNav === "pages" && (
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
              {filteredPages.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#F8FAFC] border-b border-slate-200/80 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                        <th className="py-3.5 px-5">Page Title</th>
                        <th className="py-3.5 px-4">Route</th>
                        <th className="py-3.5 px-4">Updated</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {filteredPages.map((item) => (
                        <tr key={item.id} className="hover:bg-[#F8FAFC]/70">
                          <td className="py-3.5 px-5 font-bold text-[#0A1E3A]">{item.title}</td>
                          <td className="py-3.5 px-4 font-mono text-[11px] text-[#02428D]">{item.slug}</td>
                          <td className="py-3.5 px-4 text-slate-500">{item.updatedAt}</td>
                          <td className="py-3.5 px-4">
                            <StatusPill status={item.status} />
                          </td>
                          <td className="py-3.5 px-5 text-right whitespace-nowrap space-x-2">
                            <button
                              type="button"
                              onClick={() => togglePublishStatus("pages", item.id)}
                              className="text-[#02428D] hover:underline font-bold cursor-pointer"
                            >
                              {item.status === "Published" ? "Unpublish" : "Publish"}
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditPage(item)}
                              className="text-slate-600 hover:text-[#0A1E3A] font-bold cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setDeleteTarget({ module: "pages", id: item.id, label: item.title })
                              }
                              className="text-red-600 hover:underline font-bold cursor-pointer"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <EmptyState onReset={() => { setSearchQuery(""); setStatusFilter("All"); }} />
              )}
            </div>
          )}

          {/* 6. ACADEMIC PROGRAMS TABLE */}
          {activeNav === "programs" && (
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
              {filteredPrograms.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#F8FAFC] border-b border-slate-200/80 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                        <th className="py-3.5 px-5">Program Name</th>
                        <th className="py-3.5 px-4">Dept.</th>
                        <th className="py-3.5 px-4">Level</th>
                        <th className="py-3.5 px-4">Credits</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {filteredPrograms.map((item) => (
                        <tr key={item.id} className="hover:bg-[#F8FAFC]/70">
                          <td className="py-3.5 px-5 font-bold text-[#0A1E3A]">{item.name}</td>
                          <td className="py-3.5 px-4 font-semibold text-slate-600">{item.department}</td>
                          <td className="py-3.5 px-4 text-slate-500">{item.level}</td>
                          <td className="py-3.5 px-4 text-slate-500">{item.credits}</td>
                          <td className="py-3.5 px-4">
                            <StatusPill status={item.status} />
                          </td>
                          <td className="py-3.5 px-5 text-right whitespace-nowrap space-x-2">
                            <button
                              type="button"
                              onClick={() => togglePublishStatus("programs", item.id)}
                              className="text-[#02428D] hover:underline font-bold cursor-pointer"
                            >
                              {item.status === "Published" ? "Unpublish" : "Publish"}
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditProgram(item)}
                              className="text-slate-600 hover:text-[#0A1E3A] font-bold cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setDeleteTarget({ module: "programs", id: item.id, label: item.name })
                              }
                              className="text-red-600 hover:underline font-bold cursor-pointer"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <EmptyState onReset={() => { setSearchQuery(""); setStatusFilter("All"); setCategoryFilter("All"); }} />
              )}
            </div>
          )}

          {/* 7. RESOURCES TABLE */}
          {activeNav === "resources" && (
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
              {filteredResources.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#F8FAFC] border-b border-slate-200/80 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                        <th className="py-3.5 px-5">Resource Title</th>
                        <th className="py-3.5 px-4">Category</th>
                        <th className="py-3.5 px-4">Type</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {filteredResources.map((item) => (
                        <tr key={item.id} className="hover:bg-[#F8FAFC]/70">
                          <td className="py-3.5 px-5">
                            <div className="font-bold text-[#0A1E3A]">{item.title}</div>
                            <div className="text-[11px] text-slate-400 font-mono">{item.url}</div>
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-slate-600">{item.category}</td>
                          <td className="py-3.5 px-4 text-slate-500">{item.type}</td>
                          <td className="py-3.5 px-4">
                            <StatusPill status={item.status} />
                          </td>
                          <td className="py-3.5 px-5 text-right whitespace-nowrap space-x-2">
                            <button
                              type="button"
                              onClick={() => togglePublishStatus("resources", item.id)}
                              className="text-[#02428D] hover:underline font-bold cursor-pointer"
                            >
                              {item.status === "Published" ? "Unpublish" : "Publish"}
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditResource(item)}
                              className="text-slate-600 hover:text-[#0A1E3A] font-bold cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setDeleteTarget({ module: "resources", id: item.id, label: item.title })
                              }
                              className="text-red-600 hover:underline font-bold cursor-pointer"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <EmptyState onReset={() => { setSearchQuery(""); setStatusFilter("All"); setCategoryFilter("All"); }} />
              )}
            </div>
          )}

          {/* 8. MEDIA LIBRARY */}
          {activeNav === "media" && (
            <>
              {filteredMedia.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredMedia.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col"
                    >
                      <div className="h-36 bg-slate-100 flex items-center justify-center overflow-hidden">
                        {item.type === "Image" ? (
                          <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="text-xs font-extrabold text-[#BC2087] bg-[#FCEEF7] px-3 py-1.5 rounded-full">
                            PDF DOCUMENT
                          </div>
                        )}
                      </div>
                      <div className="p-4 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#0A1E3A] truncate">{item.name}</div>
                          <div className="text-[11px] text-slate-400">
                            {item.size} · {item.uploadedAt}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0 text-xs font-bold">
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard?.writeText(item.url);
                              setCopiedUrl(item.url);
                              setTimeout(() => setCopiedUrl(null), 1500);
                            }}
                            className="text-[#02428D] hover:underline cursor-pointer"
                          >
                            {copiedUrl === item.url ? "Copied" : "Copy"}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setDeleteTarget({ module: "media", id: item.id, label: item.name })
                            }
                            className="text-red-600 hover:underline cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-3xl border border-slate-200/80">
                  <EmptyState onReset={() => { setSearchQuery(""); setCategoryFilter("All"); }} />
                </div>
              )}
            </>
          )}

          {/* 9. USER MANAGEMENT */}
          {activeNav === "users" && (
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
              {filteredUsers.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#F8FAFC] border-b border-slate-200/80 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                        <th className="py-3.5 px-5">User</th>
                        <th className="py-3.5 px-4">Role</th>
                        <th className="py-3.5 px-4">Office</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {filteredUsers.map((item) => (
                        <tr key={item.id} className="hover:bg-[#F8FAFC]/70">
                          <td className="py-3.5 px-5">
                            <div className="font-bold text-[#0A1E3A]">{item.name}</div>
                            <div className="text-[11px] text-slate-500">{item.email}</div>
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-[#02428D]">{item.role}</td>
                          <td className="py-3.5 px-4 text-slate-500">{item.office}</td>
                          <td className="py-3.5 px-4">
                            <StatusPill status={item.status} />
                          </td>
                          <td className="py-3.5 px-5 text-right whitespace-nowrap space-x-2">
                            <button
                              type="button"
                              onClick={() => openEditUser(item)}
                              className="text-slate-600 hover:text-[#0A1E3A] font-bold cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setDeleteTarget({ module: "users", id: item.id, label: item.name })
                              }
                              className="text-red-600 hover:underline font-bold cursor-pointer"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <EmptyState onReset={() => { setSearchQuery(""); setCategoryFilter("All"); }} />
              )}
            </div>
          )}

          {/* 10. SETTINGS */}
          {activeNav === "settings" && (
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 sm:p-8 max-w-2xl space-y-5">
              <div>
                <h2 className="text-lg font-extrabold text-[#0A1E3A] font-heading">
                  Website & Portal Settings
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Configure general site parameters. Changes are stored in local demo state until
                  connected to a backend API.
                </p>
              </div>

              {settingsSaved && (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs font-semibold text-emerald-700">
                  Settings updated in demo session.
                </div>
              )}

              <div className="space-y-4 text-xs sm:text-sm">
                <div>
                  <label className="block text-xs font-bold text-[#0A1E3A] mb-1.5">
                    Institution Name
                  </label>
                  <input
                    type="text"
                    value={siteName}
                    onChange={(e) => setSiteName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 focus:outline-none focus:border-[#02428D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0A1E3A] mb-1.5">
                    Active Admission Session
                  </label>
                  <input
                    type="text"
                    value={admissionSession}
                    onChange={(e) => setAdmissionSession(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 focus:outline-none focus:border-[#02428D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0A1E3A] mb-1.5">
                    Primary Admin Email
                  </label>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 focus:outline-none focus:border-[#02428D]"
                  />
                </div>
                <label className="flex items-center justify-between p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 cursor-pointer">
                  <div>
                    <div className="text-xs font-bold text-[#0A1E3A]">Maintenance Notice</div>
                    <div className="text-[11px] text-slate-500">
                      Display a scheduled maintenance banner on public pages
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={maintenanceMode}
                    onChange={(e) => setMaintenanceMode(e.target.checked)}
                    className="w-4 h-4 text-[#02428D]"
                  />
                </label>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSettingsSaved(true);
                  pushActivity("Updated portal settings", admissionSession);
                  setTimeout(() => setSettingsSaved(false), 2500);
                }}
                className="px-6 py-2.5 rounded-full text-xs font-bold text-white bg-[#02428D] hover:bg-[#BC2087] transition-colors cursor-pointer"
              >
                Save Settings
              </button>
            </div>
          )}
        </main>
      </div>

      {/* CREATE / EDIT MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#0A1E3A]/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-7">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-extrabold text-[#0A1E3A] font-heading">
                {editingId ? `Edit ${currentNavLabel}` : `Add ${currentNavLabel}`}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block text-xs font-bold text-[#0A1E3A] mb-1">
                  {activeNav === "users" ? "Full Name" : "Title / Name"}
                </label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 focus:outline-none focus:border-[#02428D]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0A1E3A] mb-1">
                  {activeNav === "notices"
                    ? "Issuing Department"
                    : activeNav === "pages"
                    ? "Route Slug (e.g. /about)"
                    : activeNav === "programs"
                    ? "Department (e.g. CSE)"
                    : activeNav === "resources" || activeNav === "media"
                    ? "URL / File Path"
                    : activeNav === "users"
                    ? "Email Address"
                    : "Author / Office"}
                </label>
                <input
                  type="text"
                  value={formSecondary}
                  onChange={(e) => setFormSecondary(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 focus:outline-none focus:border-[#02428D]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#0A1E3A] mb-1">
                    {activeNav === "users" ? "Role" : "Category / Type"}
                  </label>
                  <input
                    type="text"
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 focus:outline-none focus:border-[#02428D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0A1E3A] mb-1">Status</label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as ContentStatus)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 focus:outline-none focus:border-[#02428D]"
                  >
                    <option value="Published">Published</option>
                    <option value="Pending">Pending</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-full text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full text-xs font-bold text-white bg-[#02428D] hover:bg-[#BC2087] transition-colors cursor-pointer"
                >
                  {editingId ? "Save Changes" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION DIALOG */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-[#0A1E3A]/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 p-6">
            <h2 className="text-base font-extrabold text-[#0A1E3A] font-heading mb-2">
              Confirm Deletion
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
              Are you sure you want to remove{" "}
              <span className="font-bold text-[#0A1E3A]">{deleteTarget.label}</span>? This updates
              the current session state.
            </p>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-full text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="px-5 py-2 rounded-full text-xs font-bold text-white bg-red-600 hover:bg-red-700 cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="p-10 text-center">
      <h3 className="text-sm font-bold text-[#0A1E3A] mb-1 font-heading">
        No matching records found
      </h3>
      <p className="text-xs text-slate-500 mb-4">
        Try adjusting your search query or filters.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="px-5 py-2 rounded-full text-xs font-bold text-white bg-[#02428D] hover:bg-[#BC2087] transition-colors cursor-pointer"
      >
        Reset Filters
      </button>
    </div>
  );
}
