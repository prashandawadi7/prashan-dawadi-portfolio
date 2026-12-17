import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://prashandawadi.com.np"),
  title: "Prashan Dawadi — Computer Engineering Student, Developer & Founder",
  description: "The personal portfolio of Prashan Dawadi: computer engineering student, developer and founder of ERA Online Class and PRASHAN AI.",
  alternates: { canonical: "https://prashandawadi.com.np" },
  keywords: ["Prashan Dawadi", "computer engineering student", "developer", "founder", "Nepal"],
  icons: { icon: "/icon.svg" },
  openGraph: { title: "Prashan Dawadi — Building ideas into reality.", description: "Computer Engineering Student | Developer | Founder", url: "https://prashandawadi.com.np", siteName: "Prashan Dawadi", type: "website", images: [{ url: "/images/profile.webp", alt: "Portrait of Prashan Dawadi" }] },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const personSchema = { "@context": "https://schema.org", "@type": "Person", name: "Prashan Dawadi", url: "https://prashandawadi.com.np", email: "mailto:prasan.dawadi7@gmail.com", address: { "@type": "PostalAddress", addressCountry: "NP" }, sameAs: ["https://github.com/prashandawadi7", "https://www.linkedin.com/in/prashan-dawadi-881243393/", "https://youtube.com/@prashanai", "https://www.tiktok.com/@prashan.ai6", "https://www.facebook.com/profile.php?id=100069388334664", "https://www.instagram.com/prashan_ai/"] };
  return <html lang="en"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} /></body></html>;
}
