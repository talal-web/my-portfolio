import type { Metadata } from "next";
import ContactHero from "@/components/contact/ContactHero";
import ContactMethods from "@/components/contact/ContactMethods";
import ContactFooter from "@/components/contact/ContactFooter";

export const metadata: Metadata = {
  title: "Contact | Talal Malik",
  description:
    "Get in touch with Talal Malik for freelance web development, full-stack projects or job opportunities via WhatsApp, LinkedIn, GitHub or email.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background text-heading">
      <ContactHero />
      <ContactMethods />
      <ContactFooter />
    </main>
  );
}
