import { connection } from "next/server";
import { API } from "./config";

export type Listed = { slug: string; title: string; summary: string };
export type Project = Listed & { technologies: string[]; url: string };
export type Course = Listed & { level: string; duration: string; topics: string[] };
export type Post = Listed & { date: string; categories: string[] };
export type WithBody<T> = T & { body: string };

export type Site = {
  profile: {
    name: string;
    headline: string;
    summary: string;
    about: string;
    location: string;
    email: string;
    phone: string;
    skills: string[];
    languages: string[];
  };
  jobs: { title: string; organisation: string; place: string; start_date: string; end_date: string | null; highlights: string[] }[];
  education: { school: string; award: string; start_year: number; end_year: number }[];
  certificates: { title: string; issuer: string; issued: string | null; topics: string[]; url: string }[];
  referees: { name: string; role: string }[];
  comments?: { text: string; author: string; video: string; url: string }[];
  projects: Project[];
  courses: Course[];
  posts: Post[];
};

// On the server the frontend reaches the backend container directly, not over the internet.
const SERVER_API = process.env.BACKEND_INTERNAL_URL ?? API;

/** Everything on the site is edited in Django admin. Null means there is no such page. */
async function get<T>(path: string): Promise<T | null> {
  // Pages are drawn when someone visits, not at build time: the API may not be up yet then.
  await connection();
  const response = await fetch(`${SERVER_API}${path}`, {
    // Admin changes show at once in development, within 5 minutes in production.
    next: { revalidate: process.env.NODE_ENV === "development" ? 0 : 300 },
    signal: AbortSignal.timeout(5000),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`${path} answered ${response.status}`);
  return response.json();
}

export async function getSite(): Promise<Site> {
  const site = await get<Site>("/site/");
  if (!site?.profile) throw new Error("The API has no profile. Run its migrations.");
  return site;
}

export const getProject = (slug: string) => get<WithBody<Project>>(`/projects/${encodeURIComponent(slug)}/`);
export const getCourse = (slug: string) => get<WithBody<Course>>(`/courses/${encodeURIComponent(slug)}/`);
export const getPost = (slug: string) => get<WithBody<Post>>(`/posts/${encodeURIComponent(slug)}/`);

const format = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Date(date).toLocaleDateString("en-GB", { ...options, timeZone: "Africa/Kampala" });

export const longDate = (date: string) => format(date, { day: "numeric", month: "long", year: "numeric" });
export const monthYear = (date: string) => format(date, { month: "long", year: "numeric" });

/** "October 2024 to now" */
export const period = (start: string, end: string | null) => `${monthYear(start)} to ${end ? monthYear(end) : "now"}`;

export const phoneLink = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
