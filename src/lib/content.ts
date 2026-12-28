import { createReader } from "@keystatic/core/reader";
import config from "@keystatic-config";

export const reader = createReader(process.cwd(), config);

/** Used when a contact detail has not been filled in yet. */
export const TBA = "To be added";

export async function getSettings() {
  return reader.singletons.settings.readOrThrow();
}
export async function getBanner(page: keyof Awaited<ReturnType<typeof getPages>>) {
  return (await getPages())[page];
}
function getPages() {
  return reader.singletons.pages.readOrThrow();
}
export async function getNews() {
  const all = await reader.collections.news.all();
  return all.map((n) => ({ slug: n.slug, ...n.entry })).sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}
export async function getEvents() {
  const all = await reader.collections.events.all();
  return all.map((e) => ({ slug: e.slug, ...e.entry })).sort((a, b) => (a.date ?? "").localeCompare(b.date ?? ""));
}
export function formatDate(date: string | null) {
  if (!date) return "Date to be added";
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}
