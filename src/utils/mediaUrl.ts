import { url } from "../url";

/** Resolve Django/DRF image paths against the configured API URL. */
export const resolveMediaUrl = (path?: string | null): string => {
  if (!path) return "";
  const trimmed = path.trim();
  if (!trimmed) return "";
  if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith("data:")) return trimmed;
  return `${url.replace(/\/$/, "")}/${trimmed.replace(/^\//, "")}`;
};
