import { ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ContactMethodCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  value: string;
  href: string;
  iconClassName: string;
  iconBackground: string;
  primary?: boolean;
  external?: boolean;
}

export default function ContactMethodCard({
  icon: Icon,
  title,
  description,
  value,
  href,
  iconClassName,
  iconBackground,
  primary = false,
  external = true,
}: ContactMethodCardProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`group relative flex h-full flex-col rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
        primary
          ? "border-success/30 bg-card shadow-sm"
          : "border-border bg-card shadow-sm hover:border-primary/40"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconBackground}`}
        >
          <Icon className={`h-6 w-6 ${iconClassName}`} />
        </div>

        <ArrowUpRight className="h-5 w-5 text-border transition group-hover:text-primary" />
      </div>

      <div className="mt-6">
        <h2 className="text-lg font-bold text-heading">{title}</h2>

        <p className="mt-2 text-sm leading-6 text-muted">{description}</p>

        <p className="mt-4 break-all text-sm font-semibold text-body">
          {value}
        </p>
      </div>

      {primary && (
        <div className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-success/10 px-3 py-1.5 text-xs font-semibold text-success">
          <span className="h-2 w-2 rounded-full bg-success" />
          Recommended
        </div>
      )}
    </a>
  );
}
