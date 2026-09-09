import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";

export default function ContactFooter() {
  return (
    <section className="border-t border-border bg-card px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
        <div>
          <div className="flex items-center justify-center gap-2 sm:justify-start">
            <Code2 className="h-5 w-5 text-primary" />

            <span className="font-bold text-heading">Talal Malik</span>
          </div>

          <p className="mt-2 text-sm text-muted">
            Building modern web experiences and digital solutions.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-hover"
        >
          Back to Portfolio
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
