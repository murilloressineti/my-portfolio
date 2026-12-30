import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { Link } from "react-router-dom";

import { externalLinkProps } from "@/lib/externalLink";

import Icon from "./Icon";

type TextLinkProps = { children: string } & (
  | { to: string; href?: never }
  | { href: string; to?: never }
);

export default function TextLink({ to, href, children }: TextLinkProps) {
  const className = "text-link inline-flex items-center gap-2.5 border-b border-link-line py-0.5 leading-normal font-bold text-action transition-colors hover:border-action motion-reduce:transition-none";
  const content = <>{children}<Icon svg={ArrowUpRightIcon} /></>;
  return href !== undefined
    ? <a href={href} {...externalLinkProps(href)} className={className}>{content}</a>
    : <Link to={to} className={className}>{content}</Link>;
}
