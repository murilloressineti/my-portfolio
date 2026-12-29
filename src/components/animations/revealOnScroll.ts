type Presentation =
  | "heading" | "portrait" | "photo" | "collage" | "cover"
  | "row" | "gallery" | "milestone" | "story" | "plan" | "cta";

let observer: IntersectionObserver | undefined;

// Uma única observação por elemento. O conteúdo permanece visível se a API faltar.
function observe(element: HTMLElement | null) {
  if (!element || !("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  observer ??= new IntersectionObserver((entries, current) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      current.unobserve(entry.target);
      entry.target.setAttribute("data-entered", "");
    }
  }, { rootMargin: "0px 0px 12px" });

  if (!element.hasAttribute("data-entered")) observer.observe(element);
  return () => observer?.unobserve(element);
}

export function revealOnScroll(presentation: Presentation) {
  return { ref: observe, "data-reveal": presentation };
}
