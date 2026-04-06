import React from "react";
import type { ReactNode } from "react";
import Script from "next/script";
import "./globals.css";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")
  ),
  title: "Garuda Systrain Probetech - Riksa Uji & Sertifikasi K3",
  description:
    "Garuda Systrain Probetech adalah perusahaan profesional di bidang riksa uji (inspection & testing) dan sertifikasi K3. Melayani inspeksi, pengujian peralatan, dan sertifikasi standar keselamatan kerja.",
  keywords:
    "riksa uji, sertifikasi K3, inspection, testing, keselamatan kerja, kesehatan kerja, Garuda Systrain Probetech, GSP, inspeksi peralatan, sertifikasi standar",
  openGraph: {
    title: "Garuda Systrain Probetech - Riksa Uji & Sertifikasi K3",
    description:
      "Perusahaan profesional di bidang riksa uji dan sertifikasi K3. Melayani inspeksi, pengujian peralatan, dan sertifikasi standar keselamatan kerja.",
    type: "website",
    siteName: "Garuda Systrain Probetech",
  },
};

function getBaseUrl() {
  if (process.env.NEXT_PUBLIC_APP_URL) return process.env.NEXT_PUBLIC_APP_URL;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const baseUrl = getBaseUrl();
  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Garuda Systrain Probetech",
    alternateName: "GSP",
    url: baseUrl,
    description:
      "Garuda Systrain Probetech adalah perusahaan profesional di bidang riksa uji (inspection & testing) dan sertifikasi K3. Melayani inspeksi, pengujian peralatan, dan sertifikasi standar keselamatan kerja.",
    publisher: {
      "@type": "Organization",
      name: "Garuda Systrain Probetech",
      logo: { "@type": "ImageObject", url: `${baseUrl}/img/Logo Icon.png` },
    },
  };

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        />
        <link rel="icon" href="/img/Logo Icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/img/Logo Icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
        />

        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Open+Sans:wght@400;600&family=Roboto:wght@500;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.0/css/all.min.css"
          rel="stylesheet"
        />
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.4.1/font/bootstrap-icons.css"
          rel="stylesheet"
        />

        {/* Library styles from original template */}
        <link
          href="/lib/owlcarousel/assets/owl.carousel.min.css"
          rel="stylesheet"
        />
        <link
          href="/lib/tempusdominus/css/tempusdominus-bootstrap-4.min.css"
          rel="stylesheet"
        />
        <link
          href="/lib/lightbox/css/lightbox.min.css"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}

        {/* JavaScript Libraries */}
        <Script
          src="https://code.jquery.com/jquery-3.4.1.min.js"
          strategy="beforeInteractive"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.0/dist/js/bootstrap.bundle.min.js"
          strategy="beforeInteractive"
        />
        <Script src="/lib/easing/easing.min.js" strategy="afterInteractive" />
        <Script src="/lib/waypoints/waypoints.min.js" strategy="afterInteractive" />
        <Script src="/lib/owlcarousel/owl.carousel.min.js" strategy="afterInteractive" />
        <Script src="/lib/tempusdominus/js/moment.min.js" strategy="afterInteractive" />
        <Script
          src="/lib/tempusdominus/js/moment-timezone.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="/lib/tempusdominus/js/tempusdominus-bootstrap-4.min.js"
          strategy="afterInteractive"
        />
        <Script src="/lib/isotope/isotope.pkgd.min.js" strategy="afterInteractive" />
        <Script src="/lib/lightbox/js/lightbox.min.js" strategy="afterInteractive" />

        {/* Template main JS */}
        <Script src="/js/main.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}

