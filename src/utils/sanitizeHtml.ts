const ALLOWED_TAGS = new Set([
  "a", "p", "br", "strong", "em", "b", "i", "u", "s", "sub", "sup",
  "ul", "ol", "li", "blockquote", "code", "pre", "h1", "h2", "h3", "h4", "h5", "h6",
  "span", "div", "img", "table", "thead", "tbody", "tr", "th", "td", "hr",
]);

const ALLOWED_ATTRS: Record<string, Set<string>> = {
  a: new Set(["href", "title", "target", "rel"]),
  img: new Set(["src", "alt", "title", "width", "height", "loading"]),
  "*": new Set(["class"]),
};

const isSafeUrl = (value: string, attr: string) => {
  const trimmed = value.trim().toLowerCase();
  if (attr === "src" || attr === "href") {
    if (trimmed.startsWith("javascript:")) return false;
    if (trimmed.startsWith("data:")) return attr === "src" && trimmed.startsWith("data:image/");
    return (
      trimmed.startsWith("http://") ||
      trimmed.startsWith("https://") ||
      trimmed.startsWith("mailto:") ||
      trimmed.startsWith("tel:") ||
      trimmed.startsWith("/") ||
      trimmed.startsWith("#") ||
      trimmed.startsWith("./") ||
      trimmed.startsWith("../")
    );
  }
  return true;
};

export function sanitizeHtml(input: string): string {
  if (!input) return "";
  if (typeof window === "undefined" || typeof DOMParser === "undefined") return "";

  const doc = new DOMParser().parseFromString(input, "text/html");
  const elements = Array.from(doc.body.querySelectorAll("*"));

  for (const el of elements) {
    const tag = el.tagName.toLowerCase();

    if (!ALLOWED_TAGS.has(tag)) {
      // Replace disallowed element with its text/children content.
      const parent = el.parentNode;
      if (!parent) continue;
      while (el.firstChild) parent.insertBefore(el.firstChild, el);
      parent.removeChild(el);
      continue;
    }

    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase();
      const value = attr.value;
      const allowedForTag = ALLOWED_ATTRS[tag] ?? new Set<string>();
      const allowedGlobal = ALLOWED_ATTRS["*"] ?? new Set<string>();
      const allowed = allowedForTag.has(name) || allowedGlobal.has(name);

      if (name.startsWith("on") || !allowed) {
        el.removeAttribute(attr.name);
        continue;
      }

      if ((name === "href" || name === "src") && !isSafeUrl(value, name)) {
        el.removeAttribute(attr.name);
        continue;
      }

      if (name === "target" && value === "_blank") {
        // ensure rel safety
        const rel = (el.getAttribute("rel") || "").split(/\s+/).filter(Boolean);
        for (const token of ["noopener", "noreferrer"]) {
          if (!rel.includes(token)) rel.push(token);
        }
        el.setAttribute("rel", rel.join(" "));
      }
    }

    // Force safe rel on target=_blank links even if rel wasn't present.
    if (tag === "a" && el.getAttribute("target") === "_blank") {
      const rel = (el.getAttribute("rel") || "").split(/\s+/).filter(Boolean);
      for (const token of ["noopener", "noreferrer"]) {
        if (!rel.includes(token)) rel.push(token);
      }
      el.setAttribute("rel", rel.join(" "));
    }
  }

  return doc.body.innerHTML;
}

export function stripHtml(input: string): string {
  if (!input) return "";
  return sanitizeHtml(input).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}
