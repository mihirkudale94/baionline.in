import { useEffect } from "react";

import { DEFAULT_IMAGE, PAGE_META, SITE, titleFor } from "../data/pageMeta";

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (!el) return () => {};
  const previous = el.getAttribute(attr);
  el.setAttribute(attr, value);
  return () => el.setAttribute(attr, previous);
}

// Sets the tab title, canonical URL, description and share tags for the page; all are restored on leave.
export default function useDocumentTitle(title) {
  useEffect(() => {
    const previous = document.title;
    const full = title ? titleFor(title) : previous;
    const url = SITE + window.location.pathname;
    const meta = PAGE_META[title] || {};
    document.title = full;
    const undo = [
      setMeta('link[rel="canonical"]', "href", url),
      setMeta('meta[property="og:title"]', "content", full),
      setMeta('meta[name="twitter:title"]', "content", full),
      setMeta('meta[property="og:url"]', "content", url),
      setMeta('meta[property="og:image"]', "content", SITE + (meta.image || DEFAULT_IMAGE)),
      setMeta('meta[name="twitter:image"]', "content", SITE + (meta.image || DEFAULT_IMAGE)),
    ];
    if (meta.description) {
      undo.push(
        setMeta('meta[name="description"]', "content", meta.description),
        setMeta('meta[property="og:description"]', "content", meta.description),
      );
    }
    return () => {
      document.title = previous;
      undo.forEach((restore) => restore());
    };
  }, [title]);
}
