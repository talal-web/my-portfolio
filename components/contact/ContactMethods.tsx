"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

import ContactMethodCard from "./ContactMethodCard";

const phone = process.env.NEXT_PUBLIC_PHONE || "";
const email = process.env.NEXT_PUBLIC_EMAIL || "";

const whatsappMessage = "Hi Talal, I would like to discuss a project with you.";

const whatsappUrl = phone
  ? `https://wa.me/${phone}?text=${encodeURIComponent(whatsappMessage)}`
  : "#";

const contactMethods = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description:
      "For quick conversations, project discussions, and business inquiries.",
    value: phone ? `+${phone}` : "Add WhatsApp number",
    href: whatsappUrl,
    iconClassName: "text-success",
    iconBackground: "bg-success/10",
    primary: true,
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    description:
      "Connect professionally, explore my experience, and discuss opportunities.",
    value: "Connect with me",
    href: "https://www.linkedin.com/in/talal-malik-522406373",
    iconClassName: "text-primary",
    iconBackground: "bg-primary/10",
  },
  {
    icon: Github,
    title: "GitHub",
    description:
      "Explore my projects, source code, experiments, and development work.",
    value: "View my repositories",
    href: "https://github.com/talal-web",
    iconClassName: "text-heading",
    iconBackground: "bg-background",
  },
  {
    icon: Mail,
    title: "Email",
    description:
      "For detailed project requirements, proposals, and business inquiries.",
    value: email || "Add email address",
    href: email ? `mailto:${email}` : "#",
    iconClassName: "text-secondary",
    iconBackground: "bg-secondary/10",
  },
];

export default function ContactMethods() {
  const [copied, setCopied] = useState(false);

  const copyContact = async () => {
    const value = email || phone;

    if (!value) return;

    await navigator.clipboard.writeText(value);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <section className="px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Contact options
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
              Choose how you&apos;d like to connect
            </h2>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted">
            <span className="h-2 w-2 rounded-full bg-success" />
            Available for new projects
          </div>
        </div>

        {/* Cards */}
        <div className="grid gap-5 sm:grid-cols-2">
          {contactMethods.map((method) => (
            <ContactMethodCard
              key={method.title}
              icon={method.icon}
              title={method.title}
              description={method.description}
              value={method.value}
              href={method.href}
              iconClassName={method.iconClassName}
              iconBackground={method.iconBackground}
              primary={method.primary}
            />
          ))}
        </div>

        {/* Quick contact */}
        {(email || phone) && (
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-background">
                <Phone className="h-5 w-5 text-muted" />
              </div>

              <div>
                <p className="text-xs font-medium text-muted">Quick contact</p>

                <p className="mt-0.5 text-sm font-semibold text-body">
                  {email || `+${phone}`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={copyContact}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-body transition hover:bg-background"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-success" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
