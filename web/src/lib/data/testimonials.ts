import { getSupabaseClient } from "@/lib/supabase/client";

export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  photoUrl: string | null;
}

interface TestimonialRow {
  id: number;
  quote: string;
  name: string;
  role: string | null;
  photo_url: string | null;
}

// RLS (Phase 14 in supabase/schema.sql) limits anon reads to published rows,
// so this only returns testimonials the owner approved. An empty array means
// the home page hides the whole section.
export async function getTestimonials(limit = 6): Promise<Testimonial[]> {
  const { data, error } = await getSupabaseClient()
    .from("testimonials")
    .select("id, quote, name, role, photo_url")
    .order("created_at", { ascending: false })
    .limit(limit);
  // A missing table or a Supabase hiccup must not take the home page down:
  // the section simply stays hidden.
  if (error || !data) return [];
  return (data as TestimonialRow[]).map((row) => ({
    id: row.id,
    quote: row.quote,
    name: row.name,
    role: row.role ?? "",
    photoUrl: row.photo_url,
  }));
}

export function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  const first = parts[0][0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] ?? "" : "";
  return (first + last).toUpperCase();
}
