import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const RO_BLOG_SLUGS = [
  "e-move-ro-proiect-tehnic-instalatii-electrice",
  "panouri-fotovoltaice-tablou-electric-vechi-prosumator",
  "proiectare-instalatii-electrice",
  "avantajele-colaborarii-cu-un-proiectant-local",
  "cum-sa-gasesti-un-proiectant-de-instalatii-electrice-potrivit",
];

// Sitemap for the Romanian site (me-concept.ro). Blog URLs follow the slugs in app/blog/[slug].
export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;

  const staticRo: MetadataRoute.Sitemap = [
    { url: `${base}/`,             changeFrequency: "weekly",  priority: 1.0 },
    { url: `${base}/proiectare-instalatii-electrice`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/instalatii-electrice-sibiu`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/panouri-fotovoltaice-sibiu`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/tablouri-electrice-sibiu`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/statii-de-incarcare-sibiu`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/electrician-selimbar`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/electrician-cisnadie`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/portofoliu`,   changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/echipa-noastra`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/povestea-mea`, changeFrequency: "yearly",  priority: 0.5 },
    { url: `${base}/blog`,         changeFrequency: "weekly",  priority: 0.8 },
    { url: `${base}/politica-de-confidentialitate`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/termeni-si-conditii`,           changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/politica-cookie-uri-ue`,        changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/nexus-santier/confidentialitate`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/nexus-santier/stergere-cont`,     changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/electrograd`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/electrograd/confidentialitate`,   changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/electrograd/termeni`,            changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/electrograd/suport`,             changeFrequency: "yearly", priority: 0.3 },
  ];

  const blogRo: MetadataRoute.Sitemap = RO_BLOG_SLUGS.map((slug) => ({
    url: `${base}/blog/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRo, ...blogRo];
}
