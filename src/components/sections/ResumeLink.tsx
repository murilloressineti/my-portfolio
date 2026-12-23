import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { Button, Icon } from "@/components/ui";

const resume = `${import.meta.env.BASE_URL}curriculo_murillo_ressineti_desenvolvedor_de_software.pdf`;

export default function ResumeLink({ variant = "link" }: { variant?: "link" | "button" }) {
  const icon = <Icon svg={DownloadSimpleIcon} className="size-[18px]" />;

  if (variant === "button") {
    return <Button as="a" href={resume} download variant="secondary" leftIcon={icon} className="gap-2.5">Baixar currículo</Button>;
  }

  return (
    <a href={resume} download className="inline-flex items-center gap-2 border-b border-[#9ab6db] py-[3px] text-sm leading-normal font-bold text-action transition-colors hover:border-action motion-reduce:transition-none">
      {icon} Baixar currículo
    </a>
  );
}
