import type {
  BlogStatus,
  CefrLevel,
  ProfessionCategory,
  SkillTag,
  VocabCategoryTag,
} from "@/lib/admin/types";

export const CEFR_LEVELS: CefrLevel[] = [
  "A1",
  "A2",
  "B1",
  "B2",
  "C1",
  "C2",
];

export const SKILL_TAGS: { value: SkillTag; label: string }[] = [
  { value: "grammar", label: "Grammar" },
  { value: "vocabulary", label: "Vocabulary" },
  { value: "reading", label: "Reading" },
  { value: "comprehension", label: "Comprehension" },
];

export const PROFESSION_CATEGORIES: {
  value: ProfessionCategory;
  label: string;
}[] = [
  { value: "healthcare", label: "Healthcare" },
  { value: "trades", label: "Trades" },
  { value: "engineering", label: "Engineering" },
  { value: "services", label: "Services" },
  { value: "other", label: "Other" },
];

export const VOCAB_CATEGORY_TAGS: {
  value: VocabCategoryTag;
  label: string;
}[] = [
  { value: "tool", label: "Tool / Equipment" },
  { value: "action", label: "Action" },
  { value: "safety", label: "Safety" },
  { value: "communication", label: "Communication" },
  { value: "other", label: "Other" },
];

export const BLOG_STATUSES: { value: BlogStatus; label: string }[] = [
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "featured", label: "Featured" },
];

export const ANSWER_OPTIONS = [
  { value: 0 as const, label: "Option A" },
  { value: 1 as const, label: "Option B" },
  { value: 2 as const, label: "Option C" },
  { value: 3 as const, label: "Option D" },
];

export const ADMIN_NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/admin/questions", label: "Question Bank", icon: "HelpCircle" },
  { href: "/admin/professions", label: "Professions", icon: "Briefcase" },
  { href: "/admin/vocabulary", label: "Vocabulary", icon: "BookOpen" },
  { href: "/admin/daily", label: "Daily Practice", icon: "CalendarDays" },
  { href: "/admin/blog", label: "Blog Moderation", icon: "FileText" },
  { href: "/admin/analytics", label: "Analytics", icon: "BarChart3" },
  { href: "/admin/settings", label: "Settings", icon: "Settings" },
] as const;

export const DEFAULT_PAGE_SIZE = 10;
