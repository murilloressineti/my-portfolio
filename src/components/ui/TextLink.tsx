import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import Icon from "./Icon";

export default function TextLink({ to, children }: { to: string; children: string }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2.5 border-b border-[#9ab6db] py-0.5 leading-normal font-bold text-action transition-colors hover:border-action motion-reduce:transition-none">
      {children}<Icon svg={ArrowUpRightIcon} />
    </Link>
  );
}
