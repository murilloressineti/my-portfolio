import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// Dentro do Suspense, o conteúdo de destino já tem altura para restaurar o scroll.
export default function ScrollToTop() {
  const { pathname, search, key, hash } = useLocation();
  const navigation = useNavigationType();
  const positions = useRef(new Map<string, number>());
  const previousPage = useRef({ pathname, search });

  useLayoutEffect(() => {
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    return () => {
      history.scrollRestoration = previous;
    };
  }, []);

  useLayoutEffect(() => {
    const saved = positions.current;
    const changedPage = previousPage.current.pathname !== pathname;
    const sameDocument = !changedPage && previousPage.current.search === search;
    previousPage.current = { pathname, search };

    const target = hash && document.getElementById(hash.slice(1));
    if (target && target.hasAttribute("data-scroll-anchor")) {
      const smooth = sameDocument && navigation !== "POP" &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: smooth ? "smooth" : "instant" });
    } else if (!hash) {
      if (navigation === "POP" && saved.has(key)) {
        window.scrollTo(0, saved.get(key) ?? 0);
      } else if (changedPage) {
        window.scrollTo(0, 0);
      }
    }

    return () => {
      saved.set(key, window.scrollY);
    };
  }, [pathname, search, key, hash, navigation]);

  return null;
}
