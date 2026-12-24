// O aviso complementa o nome acessível, inclusive nos botões com aria-label.
export function externalLinkProps(href: string, download?: boolean | string) {
  if (download || !/^(?:https?:)?\/\//i.test(href)) return {};
  if (new URL(href, window.location.href).origin === window.location.origin) {
    return {};
  }
  return {
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-describedby": "new-tab-description",
  };
}
