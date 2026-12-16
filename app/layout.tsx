// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Talal Malik",
  jobTitle: "Full Stack Developer",
  url: "https://talalmalik.dev",
  image: "https://talalmalik.dev/profile.jpg",
  sameAs: [
    "https://github.com/talal-web",
    "https://www.linkedin.com/in/talal-malik-522406373",
  ],
  knowsAbout: ["Next.js", "React", "TypeScript", "Node.js", "MongoDB"],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://talalmalik.dev"),
  title: "Talal Malik | Full Stack Developer Portfolio",
  description:
    "Talal Malik's portfolio showcasing projects in Next.js, React, Tailwind CSS, Node.js & Express. Explore my web development work and skills.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Talal Malik",
    title: "Talal Malik | Full Stack Developer Portfolio",
    description: "Full-stack projects built with Next.js, React, Node.js, TypeScript and MongoDB.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Talal Malik | Full Stack Developer Portfolio",
    description: "Full-stack projects built with Next.js, React, Node.js, TypeScript and MongoDB.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-background text-body">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
