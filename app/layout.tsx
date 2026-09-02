import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

const devtoolsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://github.com/Resolutefemi#person",
      name: "Resolute Femi",
      alternateName: ["Ariyo Oluwafemi Stephen", "Ariyo Oluwafemi", "Resolutefemi"],
      email: "mailto:ariyooluwafemi487@gmail.com",
      jobTitle: "Software Engineer & Founder of Renance",
      url: "https://github.com/Resolutefemi",
      description:
        "Resolute Femi (Ariyo Oluwafemi Stephen) is a Nigerian software engineer and founder of Renance — creator of Renance DevTools, a unified CLI ecosystem with 220+ commands.",
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://devtools.pxxl.click#app",
      name: "Renance DevTools",
      alternateName: "renance-dt",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Windows, macOS, Linux, Android (Termux)",
      url: "https://devtools.pxxl.click",
      description:
        "Renance DevTools is a production-ready unified CLI ecosystem with 220+ specialized commands across 14 categories — zipping, video/audio editing, network scanning, Git automation and Android/Termux control. Built by Resolute Femi (Ariyo Oluwafemi Stephen).",
      author: { "@id": "https://github.com/Resolutefemi#person" },
      creator: { "@id": "https://github.com/Resolutefemi#person" },
      publisher: { "@id": "https://github.com/Resolutefemi#person" },
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
  ],
};

export const metadata: Metadata = {
  title: "Renance DevTools — One command to rule them all | Built by Resolute Femi",
  description:
    "Renance DevTools is a unified CLI ecosystem for modern power users and developers — 220+ specialized commands across 14 categories. Built by Resolute Femi (Ariyo Oluwafemi Stephen).",
  keywords: [
    "Renance DevTools",
    "renance-dt",
    "CLI tools",
    "developer command line",
    "terminal utility",
    "Termux tools",
    "Resolute Femi",
    "Ariyo Oluwafemi Stephen",
    "Built by Resolute Femi",
  ],
  authors: [{ name: "Resolute Femi", url: "https://github.com/Resolutefemi" }],
  creator: "Resolute Femi (Ariyo Oluwafemi Stephen)",
  publisher: "Renance — Built by Resolute Femi",
  openGraph: {
    type: "website",
    siteName: "Renance DevTools",
    title: "Renance DevTools — One command to rule them all | Built by Resolute Femi",
    description:
      "Unified CLI ecosystem for modern power users and developers. 220+ specialized commands across 14 categories. Built by Resolute Femi (Ariyo Oluwafemi Stephen).",
    locale: "en_NG",
  },
  twitter: {
    card: "summary",
    title: "Renance DevTools — Built by Resolute Femi",
    description:
      "Unified CLI ecosystem with 220+ commands across 14 categories. Built by Resolute Femi (Ariyo Oluwafemi Stephen).",
    creator: "@Resolutefemi",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(devtoolsJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
