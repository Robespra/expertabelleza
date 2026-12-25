import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Black Friday 2027: Mejores Ofertas en Depiladoras IPL e Hidropulsadores | ExpertaBelleza",
  description: "Las mejores ofertas de Black Friday 2027 en depiladoras de luz pulsada IPL y hidropulsadores dentales lumeor. Descuentos por tiempo limitado, precios verificados.",
  keywords: "black friday 2027, ofertas depiladora luz pulsada, black friday IPL, black friday hidropulsador dental, lumeor black friday, descuento depiladora luz pulsada",
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://expertabelleza.es/black-friday-2027',
    title: 'Black Friday 2027: Mejores Ofertas en Depiladoras IPL e Hidropulsadores | ExpertaBelleza',
    description: 'Las mejores ofertas de Black Friday 2027 en depiladoras de luz pulsada IPL y hidropulsadores dentales, con precios verificados y descuentos reales.',
    images: [
      {
        url: 'https://expertabelleza.es/images/comparatif_epilateurs_header2027.jpg',
        width: 1200,
        height: 630,
        alt: 'Ofertas Black Friday 2027 en depiladoras de luz pulsada IPL e hidropulsadores dentales',
      }
    ],
    siteName: 'ExpertaBelleza',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Black Friday 2027 | Ofertas en Depiladoras IPL e Hidropulsadores',
    description: 'Nuestro equipo ha seleccionado las mejores ofertas de Black Friday 2027. Descuentos reales, verificados.',
    images: ['/images/comparatif_epilateurs_header2027.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://expertabelleza.es/black-friday-2027',
  },
  authors: [{ name: 'Carmen Ruiz' }],
  publisher: 'ExpertaBelleza',
};

export default function BlackFriday2027Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
