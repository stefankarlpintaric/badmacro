import { Geist, Instrument_Serif } from "next/font/google";
import { Header, Footer } from "@/components/site";
import { site, profiles } from "./catalog";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--sans" });
const serif = Instrument_Serif({ weight: "400", subsets: ["latin"], variable: "--serif" });

export default function Layout({ children }: { children: React.ReactNode }) {
  const artist = {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    "@id": site + "/#artist",
    name: "Bad Macro",
    genre: "Electronic",
    url: site,
    sameAs: Object.values(profiles),
  };
  return (
    <html lang="en" className={sans.variable + " " + serif.variable}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(artist) }}
        />
      </body>
    </html>
  );
}
