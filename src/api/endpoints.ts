import { http } from "./http";

export type Lang = "uz" | "ru";

export function pickLang<T extends Record<string, any>>(obj: T, base: string, lang: Lang) {
  const key = `${base}_${lang}`;
  return (obj as any)?.[key] ?? (obj as any)?.[base] ?? "";
}

// DRF pagination bo‘lsa ham, oddiy list bo‘lsa ham array qaytaradi
export function normalizeList<T = any>(data: any): T[] {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.results)) return data.results;
  return [];
}

export async function getSiteSettings() {
  const { data } = await http.get("/api/site-settings/");
  return Array.isArray(data) ? data[0] : data;
}

export async function getSeo(pageKey: string) {
  const { data } = await http.get(`/api/seo/${pageKey}/`);
  return data;
}

export async function getSliders() {
  const { data } = await http.get("/api/sliders/");
  return normalizeList(data);
}

export async function getAbout() {
  const { data } = await http.get("/api/about/");
  return Array.isArray(data) ? data[0] : data;
}

export async function getCheckups() {
  const { data } = await http.get("/api/checkups/");
  return normalizeList(data);
}

export async function getDoctors() {
  const { data } = await http.get("/api/doctors/");
  return normalizeList(data);
}

/**
 * Content blocks (timeline, values, etc)
 * GET /api/blocks/?page_key=about
 */
export async function getBlocks(params?: { page_key?: string; key?: string }) {
  const { data } = await http.get("/api/blocks/", { params });
  const list = normalizeList<any>(data);

  // faqat active
  return list.filter((b) => b?.is_active !== false);
}

/**
 * Contact form
 * Sizning backendda qaysi endpoint bo‘lsa shu qoladi:
 * /api/contact/ yoki /api/contact-requests/
 */
export async function createContact(payload: {
  name: string;
  phone: string;
  message?: string;
  source_page?: string;
}) {
  // Sizda hozir /api/contact/ ishlayapti
  const { data } = await http.post("/api/contact/", payload);
  return data;
}
