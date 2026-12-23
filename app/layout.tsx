import { Header, Footer } from "@/components/site";
import { ListeningSession } from "@/components/player";
import { site, profiles } from "./catalog";
import "./globals.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  const artist = {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    "@id": site + "/#artist",
    name: "Bad Macro",
    genre: "Electronic",
    url: site,
    image: site + "/art/avatar.png",
    sameAs: Object.values(profiles),
  };
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <ListeningSession>
          <main id="main">{children}</main>
          <Footer />
        </ListeningSession>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(artist) }}
        />
      </body>
    </html>
  );
}
