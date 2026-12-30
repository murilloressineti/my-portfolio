type Presentation =
  | "heading" | "portrait" | "photo" | "collage" | "cover"
  | "row" | "gallery" | "milestone" | "story" | "plan" | "cta";

let nearObserver: IntersectionObserver | undefined;
let scrollObserver: IntersectionObserver | undefined;
const initialEntries = new WeakSet<Element>();
const alreadyVisible = new WeakSet<Element>();

// Uma única observação por elemento. O conteúdo permanece visível se a API faltar.
function observe(element: HTMLElement | null, scrollOnly = false) {
  if (!element || !("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (element.hasAttribute("data-entered") || alreadyVisible.has(element)) return;

  const createObserver = () =>
    new IntersectionObserver((entries, current) => {
      for (const entry of entries) {
        const firstEntry = initialEntries.delete(entry.target);
        if (!entry.isIntersecting) continue;
        current.unobserve(entry.target);
        // Evita ocultar na primeira rolagem um bloco já visível ao montar ou restaurar a rota.
        if (scrollOnly && firstEntry && entry.intersectionRatio > 0) {
          alreadyVisible.add(entry.target);
          continue;
        }
        entry.target.setAttribute("data-entered", "");
      }
    }, { rootMargin: scrollOnly ? "0px" : "0px 0px 12px" });

  const observer = scrollOnly
    ? (scrollObserver ??= createObserver())
    : (nearObserver ??= createObserver());
  if (scrollOnly) initialEntries.add(element);
  observer.observe(element);
  return () => observer.unobserve(element);
}

const observeOnScrollOnly = (element: HTMLElement | null) => observe(element, true);

export function revealOnScroll(presentation: Presentation, viewport: "near" | "scroll-only" = "near") {
  return {
    ref: viewport === "scroll-only" ? observeOnScrollOnly : observe,
    "data-reveal": presentation,
  };
}
