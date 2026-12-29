"use client";
import Image from "next/image";
import Link from "next/link";
import { SectionDivider } from "@/components/section-divider";

const POSTS = [
  {
    slug: "e-move-ro-proiect-tehnic-instalatii-electrice",
    title: "e-MOVE RO: proiect tehnic, ATR, încărcare, PV și stocare",
    date: "29 decembrie 2026",
    category: "Ghid",
    excerpt:
      "Ce include partea electrică a dosarului e-MOVE RO: ATR, post de transformare, încărcare, fotovoltaice și stocare. Compară SM1, SM2 și SM3.",
    img: "/uploads/e-move-ro-ladepark-foto.jpg",
    imgAlt: "Parc de încărcare cu stații DC, carport fotovoltaic, stocare și post de transformare",
  },
  {
    slug: "panouri-fotovoltaice-tablou-electric-vechi-prosumator",
    title: "Panouri fotovoltaice pe o clădire existentă: când devine tabloul electric vechi o cheltuială neprevăzută",
    date: "17 decembrie 2026",
    category: "Practică",
    excerpt:
      "Panourile sunt în ofertă, tabloul nu l-a deschis nimeni. La dosarul de prosumator contează puterea din ATR, branșamentul, locul din tablou și buletinul PRAM. Ce se verifică înainte de avans, ca racordarea să nu se blocheze.",
    img: "/uploads/pv-zaehlerschrank-wechselrichter.jpg",
  },
  {
    slug: "avantajele-colaborarii-cu-un-proiectant-local",
    title: "Avantajele colaborării cu un proiectant local",
    date: "9 decembrie 2024",
    category: "Sfaturi",
    excerpt:
      "Dacă proiectul tău se desfășoară într-o zonă specifică, cum ar fi Sibiu, este util să colaborezi cu un specialist în proiectare instalații electrice. Un proiectant local cunoaște bine specificațiile regiunii, furnizorii locali de materiale și condițiile de execuție.",
    img: "/uploads/blog-sfaturi.jpg",
  },
  {
    slug: "cum-sa-gasesti-un-proiectant-de-instalatii-electrice-potrivit",
    title: "Cum să găsești un proiectant de instalații electrice potrivit?",
    date: "9 decembrie 2024",
    category: "Ghid",
    excerpt:
      "Alegerea unui proiectant certificat este esențială. În România, legislația impune respectarea unor standarde stricte pentru instalațiile electrice. Un proiectant de calitate garantează conformitatea, siguranța și eficiența energetică a proiectului tău.",
    img: "/uploads/blog-ghid.jpg",
  },
  {
    slug: "proiectare-instalatii-electrice",
    title: "Proiectare instalații electrice — Ce trebuie să știi?",
    date: "18 octombrie 2024",
    category: "Blog",
    excerpt:
      "De ce este important să alegi un proiectant certificat? Legislația în domeniul construcțiilor impune respectarea unor standarde stricte. Descoperă pașii esențiali și ce înseamnă un proiect electric bine realizat.",
    img: "/uploads/blog-general.jpg",
  },
];

export function BlogPage() {
  return (
    <>
      <style>{`
        @media (max-width: 767px) {
          .blog-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 12px !important; }
          .blog-hero-inner { padding-top: 120px !important; padding-bottom: 60px !important; }
          .blog-card-body { padding: 14px 14px 16px !important; }
          .blog-card-title { font-size: 14px !important; margin-bottom: 6px !important; }
          .blog-card-excerpt {
            font-size: 12px !important;
            line-height: 1.45 !important;
            margin: 0 0 10px !important;
            display: -webkit-box !important;
            -webkit-line-clamp: 3 !important;
            -webkit-box-orient: vertical !important;
            overflow: hidden !important;
          }
        }
      `}</style>

      {/* Page Hero */}
      <section
        style={{
          position: "relative",
          background: "#0C4244",
          overflow: "hidden",
        }}
      >
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: 'url("/assets/circuit-pattern.svg")',
            backgroundSize: "240px 240px",
            opacity: 0.08,
            filter: "invert(1)",
            pointerEvents: "none",
          }}
        />
        <div
          className="blog-hero-inner"
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: "1240px",
            margin: "0 auto",
            padding: "0 clamp(20px, 5vw, 60px)",
            paddingTop: "clamp(130px, 16vh, 200px)",
            paddingBottom: "clamp(72px, 9vw, 110px)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <Link
              href="/"
              style={{
                fontFamily: "var(--font-plex-mono)",
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "rgba(169,201,204,0.45)",
                textDecoration: "none",
              }}
            >
              Acasă
            </Link>
            <span style={{ color: "rgba(169,201,204,0.3)", fontSize: 12 }}>›</span>
            <span
              style={{
                fontFamily: "var(--font-plex-mono)",
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#8FE0E8",
              }}
            >
              Blog
            </span>
          </div>

          <h1
            style={{
              fontFamily: "var(--font-barlow)",
              fontSize: "clamp(36px, 5vw, 72px)",
              fontWeight: 800,
              letterSpacing: "-0.025em",
              lineHeight: 1.05,
              color: "#F2FBFC",
              maxWidth: "18ch",
              marginBottom: 20,
            }}
          >
            Articole și resurse utile
          </h1>
          <p
            style={{
              fontFamily: "var(--font-barlow)",
              fontSize: "clamp(15px, 1.3vw, 18px)",
              lineHeight: 1.65,
              color: "#A9C9CC",
              maxWidth: "52ch",
            }}
          >
            Sfaturi practice, ghiduri și noutăți din domeniul proiectării
            instalațiilor electrice.
          </p>
        </div>
      </section>

      {/* Posts grid */}
      <section
        style={{
          position: "relative",
          paddingTop: "clamp(72px, 9vw, 120px)",
          paddingBottom: "clamp(72px, 9vw, 120px)",
        }}
      >
        <SectionDivider />
        <div style={{ position: "relative", zIndex: 1, maxWidth: "1240px", margin: "0 auto", padding: "0 clamp(20px, 5vw, 60px)" }}>
          <div
            className="blog-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 28,
            }}
          >
            {POSTS.map((post) => (
              <article
                key={post.slug}
                style={{
                  background: "#155B5C",
                  border: "1px solid rgba(143,224,232,0.12)",
                  borderRadius: 12,
                  overflow: "hidden",
                  boxShadow: "0 2px 16px rgba(143,224,232,0.08)",
                  display: "flex",
                  flexDirection: "column",
                  transition: "transform .25s ease, box-shadow .25s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 32px rgba(143,224,232,0.15)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 16px rgba(143,224,232,0.08)";
                }}
              >
                <div style={{ aspectRatio: "16/9", overflow: "hidden" }}>
                  <Image
                    src={post.img}
                    alt={post.imgAlt ?? post.title}
                    width={600}
                    height={340}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
                <div className="blog-card-body" style={{ padding: "28px 28px 32px", display: "flex", flexDirection: "column", flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      marginBottom: 14,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-plex-mono)",
                        fontSize: "11px",
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: "#8FE0E8",
                        background: "rgba(143,224,232,0.10)",
                        borderRadius: 4,
                        padding: "4px 10px",
                      }}
                    >
                      {post.category}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-plex-mono)",
                        fontSize: 12,
                        color: "#7FA2A6",
                      }}
                    >
                      {post.date}
                    </span>
                  </div>
                  <h2
                    className="blog-card-title"
                    style={{
                      fontFamily: "var(--font-barlow)",
                      fontSize: "clamp(17px, 1.4vw, 20px)",
                      fontWeight: 700,
                      letterSpacing: "-0.01em",
                      color: "#F2FBFC",
                      lineHeight: 1.3,
                      marginBottom: 12,
                    }}
                  >
                    {post.title}
                  </h2>
                  <p
                    className="blog-card-excerpt"
                    style={{
                      fontFamily: "var(--font-barlow)",
                      fontSize: 14,
                      lineHeight: 1.65,
                      color: "#A9C9CC",
                      margin: "0 0 24px",
                      flex: 1,
                    }}
                  >
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      fontFamily: "var(--font-plex-mono)",
                      fontSize: "12px",
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#8FE0E8",
                      textDecoration: "none",
                      alignSelf: "flex-start",
                    }}
                  >
                    Citește articolul
                    <span style={{ fontSize: 14 }}>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
