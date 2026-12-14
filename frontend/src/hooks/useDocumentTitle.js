import { useEffect } from "react";

const SITE = "https://www.baipune.org";

// Sets the tab title and the canonical URL for the page; both are restored on leave.
export default function useDocumentTitle(title) {
  useEffect(() => {
    const previous = document.title;
    document.title = title ? `${title} — BAI Pune Centre` : previous;
    const link = document.createElement("link");
    link.rel = "canonical";
    link.href = SITE + window.location.pathname;
    document.head.appendChild(link);
    return () => {
      document.title = previous;
      link.remove();
    };
  }, [title]);
}
