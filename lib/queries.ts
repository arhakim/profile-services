import { supabase } from "./supabase";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface DbProfileLink {
  id: number;
  key: string;
  label: string;
  url: string;
  icon_name: string;
  category: "social" | "contact" | "freelance" | "resume";
  visible: boolean;
  sort_order: number;
}

export interface DbService {
  id: string;
  sort_order: number;
  popular: boolean;
  icon_name: string;
  name_en: string; name_id: string;
  description_en: string; description_id: string;
  duration: string;
  price_display: string;
  tagline_en: string; tagline_id: string;
  long_desc_en: string; long_desc_id: string;
  includes_en: string[]; includes_id: string[];
  suitable_en: string[]; suitable_id: string[];
  not_suitable_en: string[] | null; not_suitable_id: string[] | null;
  deliverables_en: string[]; deliverables_id: string[];
  process_steps: DbProcessStep[];
  pricing_tiers: DbPricingTier[];
  faqs: DbServiceFaq[];
}

export interface DbProcessStep {
  id: number;
  service_id: string;
  step_label: string;
  title_en: string; title_id: string;
  description_en: string; description_id: string;
  sort_order: number;
}

export interface DbPricingTier {
  id: number;
  service_id?: string;
  label_en: string; label_id: string;
  price: string;
  note_en: string | null; note_id: string | null;
  sort_order: number;
}

export interface DbServiceFaq {
  id: number;
  service_id: string;
  question_en: string; question_id: string;
  answer_en: string; answer_id: string;
  sort_order: number;
}

export interface DbGlobalFaq {
  id: number;
  question_en: string; question_id: string;
  answer_en: string; answer_id: string;
  sort_order: number;
}

export interface DbLongTermService {
  id: string;
  sort_order: number;
  icon_name: string;
  name_en: string; name_id: string;
  description_en: string; description_id: string;
  details_en: string[]; details_id: string[];
  pricing: DbPricingTier[];
}

export interface DbProject {
  id: string;
  sort_order: number;
  featured: boolean;
  category: string;
  title: string;
  year: string;
  client_en: string; client_id: string;
  description_en: string; description_id: string;
  challenge_en: string; challenge_id: string;
  result_en: string; result_id: string;
  tech: string[];
  image_url: string | null;
  image_alt: string | null;
  live_url: string | null;
  repo_url: string | null;
  is_confidential: boolean;
}

export interface DbTestimonial {
  id: number;
  sort_order: number;
  name: string;
  role_en: string; role_id: string;
  avatar_initials: string;
  rating: number;
  quote_en: string; quote_id: string;
}

export interface DbExperience {
  id: number;
  sort_order: number;
  company: string;
  role_en: string; role_id: string;
  employment_type: string;
  period: string;
  duration_en: string; duration_id: string;
  location: string;
  is_current: boolean;
  summary_en: string; summary_id: string;
  highlights_en: string[]; highlights_id: string[];
  tech: string[];
}

// ─── Queries ──────────────────────────────────────────────────────────────────

export async function fetchServices(): Promise<DbService[]> {
  const { data: svcs, error } = await supabase
    .from("services")
    .select("*")
    .order("sort_order");
  if (error || !svcs?.length) return [];

  const ids = svcs.map((s) => s.id);
  const [{ data: steps }, { data: tiers }, { data: faqs }] = await Promise.all([
    supabase.from("service_process_steps").select("*").in("service_id", ids).order("sort_order"),
    supabase.from("service_pricing_tiers").select("*").in("service_id", ids).order("sort_order"),
    supabase.from("service_faqs").select("*").in("service_id", ids).order("sort_order"),
  ]);

  return svcs.map((svc) => ({
    ...svc,
    process_steps: (steps ?? []).filter((s) => s.service_id === svc.id),
    pricing_tiers: (tiers ?? []).filter((t) => t.service_id === svc.id),
    faqs:          (faqs  ?? []).filter((f) => f.service_id === svc.id),
  }));
}

export async function fetchGlobalFaqs(): Promise<DbGlobalFaq[]> {
  const { data, error } = await supabase
    .from("global_faqs")
    .select("*")
    .order("sort_order");
  return error ? [] : (data ?? []);
}

export async function fetchLongTermServices(): Promise<DbLongTermService[]> {
  const { data: svcs, error } = await supabase
    .from("long_term_services")
    .select("*")
    .order("sort_order");
  if (error || !svcs?.length) return [];

  const ids = svcs.map((s) => s.id);
  const { data: pricing } = await supabase
    .from("long_term_pricing")
    .select("*")
    .in("service_id", ids)
    .order("sort_order");

  return svcs.map((svc) => ({
    ...svc,
    pricing: (pricing ?? []).filter((p) => p.service_id === svc.id),
  }));
}

export async function fetchProjects(): Promise<DbProject[]> {
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("sort_order");
  return error ? [] : (data ?? []);
}

export async function fetchTestimonials(): Promise<DbTestimonial[]> {
  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .order("sort_order");
  return error ? [] : (data ?? []);
}

export async function fetchExperiences(): Promise<DbExperience[]> {
  const { data, error } = await supabase
    .from("experiences")
    .select("*")
    .order("sort_order");
  return error ? [] : (data ?? []);
}

export async function fetchProfileLinks(category?: DbProfileLink["category"]): Promise<DbProfileLink[]> {
  let q = supabase
    .from("profile_links")
    .select("*")
    .eq("visible", true)
    .order("sort_order");
  if (category) q = q.eq("category", category);
  const { data, error } = await q;
  return error ? [] : (data ?? []);
}

export async function fetchAllPortfolioData() {
  const [services, globalFaqs, longTermServices, projects, testimonials, experiences, profileLinks] =
    await Promise.all([
      fetchServices(),
      fetchGlobalFaqs(),
      fetchLongTermServices(),
      fetchProjects(),
      fetchTestimonials(),
      fetchExperiences(),
      fetchProfileLinks(),
    ]);
  return { services, globalFaqs, longTermServices, projects, testimonials, experiences, profileLinks };
}
