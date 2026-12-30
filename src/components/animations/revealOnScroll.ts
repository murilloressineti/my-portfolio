type Presentation =
  | "heading" | "portrait" | "photo" | "collage" | "cover"
  | "row" | "gallery" | "milestone" | "story" | "plan" | "cta";

const observers = new Map<number, IntersectionObserver>();
const presented = new WeakSet<Element>();

function reveal(entries: IntersectionObserverEntry[], observer: IntersectionObserver) {
  const viewport = window.innerHeight;
  const pending = [];

  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting || !target.isConnected || presented.has(target)) continue;
    observer.unobserve(target);
    presented.add(target);

    // A rolagem pode ter avançado desde a interseção. Agrupe as leituras antes das escritas.
    const { top, bottom, height } = target.getBoundingClientRect();
    const visible = Math.min(bottom, viewport) - Math.max(top, 0);
    if (visible <= 0) {
      pending.push({ target });
    } else if (visible < Math.min(height / 4, 64)) {
      // Só revele a parte ainda fora da tela, com uma folga para o próximo quadro.
      const hidden = Math.floor(height - visible - 24);
      if (hidden > 0) pending.push({ target, hidden, fromTop: top < 0 });
    }
  }

  for (const { target, hidden, fromTop } of pending) {
    if (hidden && target instanceof HTMLElement) {
      target.style.setProperty(fromTop ? "--reveal-top" : "--reveal-bottom", `${hidden}px`);
      target.setAttribute("data-reveal-edge", "");
    } else {
      target.setAttribute("data-entered", "scroll");
    }
  }
}

function observe(element: HTMLElement | null, scrollOnly = false) {
  if (!element || !("IntersectionObserver" in window) || presented.has(element)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // A ref roda antes da pintura. Preserve o conteúdo visível ao restaurar a rota.
  const { top, bottom } = element.getBoundingClientRect();
  const distance = Math.max(top - window.innerHeight, -bottom);
  if (distance < 0) {
    presented.add(element);
    if (!scrollOnly && window.scrollY === 0) element.setAttribute("data-entered", "initial");
    return;
  }

  // Se já montou junto à borda, aguarde a interseção real em vez de animar fora da tela.
  const lead = window.matchMedia("(max-width: 760px)").matches ? 16 : 24;
  const margin = distance <= lead ? 0 : lead;
  let observer = observers.get(margin);
  if (!observer) {
    observer = new IntersectionObserver(reveal, { rootMargin: `${margin}px 0px` });
    observers.set(margin, observer);
  }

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
