import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Balaji Packers and Movers | Mysore to Anywhere in India",
    template: "%s | Balaji Packers and Movers",
  },
  description:
    "Packers and movers in Mysore for household shifting, office relocation and local, long-distance and interstate goods transportation across India. Get a free quote.",
  keywords: [
    "Packers and Movers in Mysore", "Best Packers and Movers Mysore",
    "Household Shifting Mysore", "Office Relocation Mysore",
    "Goods Transportation Mysore", "Transport Vehicle Booking Mysore",
    "Mysore to Bangalore Packers and Movers", "Interstate Goods Transportation",
  ],
  openGraph: {
    title: "Balaji Packers and Movers | Safe Move... Our Promise...",
    description:
      "Professional relocation and goods transportation from Mysore to destinations across India.",
    type: "website",
    locale: "en_IN",
    siteName: "Balaji Packers and Movers",
    images: [{ url: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&h=630&q=82", width: 1200, height: 630, alt: "Commercial goods transportation truck" }],
  },
  twitter: { card: "summary_large_image", title: "Balaji Packers and Movers", description: "Relocation and transportation from Mysore to anywhere in India." },
  icons: { icon: "/favicon.svg" },
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "MovingCompany",
  name: "Balaji Packers and Movers",
  description: "Relocation and goods transportation services based in Mysore, Karnataka, India.",
  telephone: ["+91 8197702225", "+91 9108359897"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mysore",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  contactPoint: [
    { "@type": "ContactPoint", telephone: "+91 8197702225", contactType: "customer service" },
    { "@type": "ContactPoint", telephone: "+91 9108359897", contactType: "customer service" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
