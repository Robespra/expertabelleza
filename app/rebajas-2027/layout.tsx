import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rebajas 2027: Ofertas en Depiladoras IPL e Hidropulsadores Dentales | ExpertaBelleza",
  description: "Las mejores rebajas de 2027 en depiladoras de luz pulsada IPL y hidropulsadores dentales lumeor. Precios verificados, descuentos de temporada reales.",
  keywords: "rebajas 2027, ofertas depiladora luz pulsada, rebajas IPL, rebajas hidropulsador dental, lumeor rebajas, descuento depiladora luz pulsada verano",
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://expertabelleza.es/rebajas-2027',
    title: 'Rebajas 2027: Ofertas en Depiladoras IPL e Hidropulsadores Dentales | ExpertaBelleza',
    description: 'Las mejores rebajas de 2027 en depiladoras de luz pulsada IPL y hidropulsadores dentales, con precios verificados.',
    images: [
      {
        url: 'https://expertabelleza.es/images/comparatif_epilateurs_header2027.jpg',
        width: 1200,
        height: 630,
        alt: 'Rebajas 2027 en depiladoras de luz pulsada IPL e hidropulsadores dentales',
      }
    ],
    siteName: 'ExpertaBelleza',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rebajas 2027 | Ofertas en Depiladoras IPL e Hidropulsadores',
    description: 'Nuestro equipo ha seleccionado las mejores rebajas de 2027. Descuentos reales, verificados.',
    images: ['/images/comparatif_epilateurs_header2027.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://expertabelleza.es/rebajas-2027',
  },
  authors: [{ name: 'Carmen Ruiz' }],
  publisher: 'ExpertaBelleza',
};

export default function Rebajas2027Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
