import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const supabase = url && key ? createClient(url, key) : null;

export async function saveLead(lead) {
  if (!supabase) {
    throw new Error("missing supabase env");
  }

  const { error } = await supabase.from("leads").insert({
    name: lead.name.trim(),
    phone: lead.phone.trim(),
    email: lead.email.trim() || null,
    track: lead.track,
    note: lead.note.trim() || null,
    source: window.location.pathname || "/",
  });
  if (error) throw error;
}
