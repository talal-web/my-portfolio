import ContactHero from "@/components/contact/ContactHero";
import ContactMethods from "@/components/contact/ContactMethods";
import ContactFooter from "@/components/contact/ContactFooter";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background text-heading">
      <ContactHero />
      <ContactMethods />
      <ContactFooter />
    </main>
  );
}
