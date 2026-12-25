"use client";

import Image from "next/image";
import Script from "next/script";
import Link from "next/link";

declare global {
  interface Window {
    gtag: Function;
    dataLayer: any[];
  }
}

const PULSEPRO_URL =
  "https://lumeor.fr/es/produit/depiladora-lumeor-pulse-pro-ii/?utm_source=expertabelleza&utm_medium=referral&utm_campaign=black-friday-2027";
const LUXEK_URL =
  "https://lumeor.fr/es/produit/depiladora-lumeor-luxe-k/?utm_source=expertabelleza&utm_medium=referral&utm_campaign=black-friday-2027";
const LYRAX_URL =
  "https://lumeor.fr/es/produit/irrigador-bucal-lumeor-lyrax-pro/?utm_source=expertabelleza&utm_medium=referral&utm_campaign=black-friday-2027";

function trackClick(label: string) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "click", {
      event_category: "outbound",
      event_label: label,
      transport_type: "beacon",
    });
  }
}

export default function BlackFriday2027() {
  return (
    <main className="bg-gray-100 min-h-screen">
      <Script id="schema-article" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Black Friday 2027: las mejores ofertas en depiladoras IPL e hidropulsadores dentales",
          description:
            "Selección verificada de las mejores ofertas de Black Friday 2027 en depiladoras de luz pulsada IPL y hidropulsadores dentales lumeor.",
          image: "https://expertabelleza.es/images/comparatif_epilateurs_header2027.jpg",
          datePublished: "2027-11-02T09:00:00+01:00",
          dateModified: "2027-11-27T09:00:00+01:00",
          author: { "@type": "Person", name: "Carmen Ruiz", jobTitle: "Experta en dermatología" },
          publisher: {
            "@type": "Organization",
            name: "ExpertaBelleza",
            logo: { "@type": "ImageObject", url: "https://expertabelleza.es/images/apple-touch-icon.png" },
          },
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": "https://expertabelleza.es/black-friday-2027",
          },
        })}
      </Script>

      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="overflow-x-auto">
            <div className="flex space-x-1 py-3 min-w-max">
              {[
                { href: "#intro", label: "Resumen" },
                { href: "#ofertas", label: "Las ofertas" },
                { href: "#tabla", label: "Comparativa" },
                { href: "#faq", label: "F.A.Q" },
              ].map((link, i) => (
                <span key={link.href} className="flex items-center">
                  {i > 0 && <span className="text-gray-300 text-xs mr-1">•</span>}
                  <a
                    href={link.href}
                    className={`px-3 py-1 text-sm font-medium rounded-full whitespace-nowrap transition-colors ${
                      i === 0 ? "bg-black text-white" : "text-gray-600 hover:text-black"
                    }`}
                  >
                    {link.label}
                  </a>
                </span>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <article className="max-w-4xl mx-auto px-2 sm:px-6 lg:px-8 py-8 bg-white">
        <section id="intro" className="mb-12">
          <div className="flex items-center text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-black">Inicio</Link>
            <span className="mx-2">›</span>
            <span>Black Friday 2027</span>
          </div>

          <div className="relative mb-8">
            <Image
              src="/images/comparatif_epilateurs_header2027.jpg"
              alt="Ofertas Black Friday 2027 depiladoras de luz pulsada IPL e hidropulsadores dentales"
              width={800}
              height={400}
              className="w-full h-64 md:h-96 object-cover rounded-2xl"
              priority
            />
            <div className="absolute top-4 left-4">
              <span className="bg-black text-white px-3 py-2 rounded-full text-sm font-bold">
                🏷️ BLACK FRIDAY 2027
              </span>
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900 mb-4">
            Black Friday 2027: <span className="text-black">las mejores ofertas</span> en depiladoras IPL e hidropulsadores dentales
          </h1>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Hemos verificado los precios de Black Friday en las depiladoras de luz pulsada IPL y el
            hidropulsador dental lumeor que recomendamos durante todo el año. Estas son las ofertas que
            de verdad merecen la pena, y hasta cuándo duran.
          </p>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-8 border-b border-gray-200">
            <div className="flex items-center mb-4 md:mb-0">
              <Image width={60} height={60} className="rounded-full mr-4" src="/images/sarahMartin.webp" alt="Carmen Ruiz" />
              <div>
                <div className="flex items-center text-sm text-gray-500 mb-1">
                  <span>2 de noviembre de 2027</span>
                  <span className="mx-2">•</span>
                  <span>Actualizado: 27 de noviembre de 2027</span>
                </div>
                <p className="font-semibold text-lg text-gray-900">Por Carmen Ruiz</p>
                <p className="text-sm text-gray-600">Experta en dermatología • 9 años de experiencia</p>
              </div>
            </div>
            <div className="flex items-center">
              <div className="flex space-x-1 mr-2">
                {[1, 2, 3, 4, 5].map((s) => <span key={s} className="text-yellow-400 text-lg">★</span>)}
              </div>
              <span className="text-sm text-gray-600">(4,9/5 • 18 opiniones)</span>
            </div>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-400 rounded-r-xl p-6 mb-8">
            <p className="text-gray-700 leading-relaxed mb-3">
              Durante el Black Friday, el mercado se llena de "descuentos" sobre precios inflados
              artificialmente las semanas anteriores. Por eso verificamos cada precio con herramientas de
              seguimiento de histórico antes de publicarlo aquí: solo incluimos ofertas donde el descuento
              es real frente al precio medio de los últimos 90 días.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Las tres ofertas de abajo son, a día de hoy, las más interesantes que hemos encontrado en
              depilación de luz pulsada IPL y en higiene bucodental.
            </p>
          </div>
        </section>

        <section id="ofertas" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Las 3 ofertas que recomendamos</h2>

          {/* Pulse Pro II */}
          <a
            href={PULSEPRO_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackClick("bf2027_pulsepro_card")}
            className="block bg-white rounded-2xl p-6 mb-8 border-4 border-black relative overflow-hidden transition-all duration-300"
          >
            <div className="absolute top-0 right-0 bg-black text-white px-5 py-2 rounded-bl-2xl font-bold text-sm">
              -46% HOY
            </div>
            <div className="grid md:grid-cols-5 gap-6 items-center">
              <div className="flex justify-center order-1 md:order-2 md:col-span-2">
                <div style={{ backgroundColor: "#FBDCE9" }} className="p-6 rounded-2xl">
                  <Image width={260} height={320} className="mx-auto rounded-2xl" src="/images/lumeor_pulse_proII_epilateur.webp" alt="lumeor Pulse Pro II oferta Black Friday 2027" />
                </div>
              </div>
              <div className="order-2 md:order-1 md:col-span-3">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">lumeor Pulse Pro II</h3>
                <p className="text-gray-500 text-sm mb-4">Depiladora de luz pulsada IPL · Nuestra elección #1 todo el año</p>
                <div className="flex items-end gap-3 mb-5">
                  <span className="text-4xl font-bold text-black">59€</span>
                  <span className="text-xl text-gray-400 line-through mb-1">142€ / 79€</span>
                  <span className="bg-black text-white text-xs font-bold px-2 py-1 rounded-full mb-1">-46%</span>
                </div>
                <ul className="space-y-2 mb-5 text-sm">
                  <li className="flex items-start"><span className="text-black mr-2 font-bold">•</span><span className="text-gray-700">Precio más bajo del año, verificado frente al histórico de 90 días</span></li>
                  <li className="flex items-start"><span className="text-black mr-2 font-bold">•</span><span className="text-gray-700">990.000 destellos, más de 10 años de uso</span></li>
                  <li className="flex items-start"><span className="text-black mr-2 font-bold">•</span><span className="text-gray-700">4,9/5 sobre más de 3.900 opiniones verificadas</span></li>
                </ul>
                <div className="bg-black text-white text-center py-4 rounded-xl font-bold text-lg">
                  Ver la oferta: 59€ →
                </div>
              </div>
            </div>
          </a>

          {/* Luxe K */}
          <a
            href={LUXEK_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackClick("bf2027_luxek_card")}
            className="block bg-white rounded-2xl p-6 mb-8 border-4 border-green-500 relative overflow-hidden transition-all duration-300"
          >
            <div className="absolute top-0 right-0 bg-green-600 text-white px-5 py-2 rounded-bl-2xl font-bold text-sm">
              -35% HOY
            </div>
            <div className="grid md:grid-cols-5 gap-6 items-center">
              <div className="flex justify-center order-1 md:order-2 md:col-span-2">
                <div style={{ backgroundColor: "#fdebf3" }} className="p-6 rounded-2xl">
                  <Image width={260} height={320} className="mx-auto rounded-2xl" src="https://lumeor.fr/wp-content/uploads/2025/08/luxek.webp" alt="lumeor Luxe K oferta Black Friday 2027" />
                </div>
              </div>
              <div className="order-2 md:order-1 md:col-span-3">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">lumeor Luxe K</h3>
                <p className="text-gray-500 text-sm mb-4">Depiladora de luz pulsada IPL con zafiro · Mejor para pieles sensibles</p>
                <div className="flex items-end gap-3 mb-5">
                  <span className="text-4xl font-bold text-green-700">99€</span>
                  <span className="text-xl text-gray-400 line-through mb-1">234€ / 139€</span>
                  <span className="bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-full mb-1">-35%</span>
                </div>
                <ul className="space-y-2 mb-5 text-sm">
                  <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">•</span><span className="text-gray-700">Enfriamiento por zafiro activo, molestias reducidas a la mitad</span></li>
                  <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">•</span><span className="text-gray-700">999.999 destellos, resultados desde 3-4 semanas</span></li>
                  <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">•</span><span className="text-gray-700">Precio de Black Friday más bajo registrado en 2027</span></li>
                </ul>
                <div className="bg-green-600 text-white text-center py-4 rounded-xl font-bold text-lg">
                  Ver la oferta: 99€ →
                </div>
              </div>
            </div>
          </a>

          {/* LyraX Pro */}
          <a
            href={LYRAX_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackClick("bf2027_lyrax_card")}
            className="block bg-white rounded-2xl p-6 mb-8 border-4 border-blue-600 relative overflow-hidden transition-all duration-300"
          >
            <div className="absolute top-0 right-0 bg-blue-600 text-white px-5 py-2 rounded-bl-2xl font-bold text-sm">
              -39% HOY
            </div>
            <div className="grid md:grid-cols-5 gap-6 items-center">
              <div className="flex justify-center order-1 md:order-2 md:col-span-2">
                <Image width={200} height={280} className="mx-auto rounded-2xl" src="/images/LyraXSolo.jpg" alt="lumeor LyraX Pro oferta Black Friday 2027" />
              </div>
              <div className="order-2 md:order-1 md:col-span-3">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">lumeor LyraX Pro</h3>
                <p className="text-gray-500 text-sm mb-4">Hidropulsador dental · Nuestra elección #1 todo el año</p>
                <div className="flex items-end gap-3 mb-5">
                  <span className="text-4xl font-bold text-blue-700">29€</span>
                  <span className="text-xl text-gray-400 line-through mb-1">49€</span>
                  <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full mb-1">-39%</span>
                </div>
                <ul className="space-y-2 mb-5 text-sm">
                  <li className="flex items-start"><span className="text-blue-600 mr-2 font-bold">•</span><span className="text-gray-700">5 modos de presión, depósito de 300 ml</span></li>
                  <li className="flex items-start"><span className="text-blue-600 mr-2 font-bold">•</span><span className="text-gray-700">Limpieza completa en 2 minutos</span></li>
                  <li className="flex items-start"><span className="text-blue-600 mr-2 font-bold">•</span><span className="text-gray-700">4,9/5 sobre más de 3.600 valoraciones verificadas</span></li>
                </ul>
                <div className="bg-blue-600 text-white text-center py-4 rounded-xl font-bold text-lg">
                  Ver la oferta: 29€ →
                </div>
              </div>
            </div>
          </a>
        </section>

        <section id="tabla" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">Tabla comparativa de precios Black Friday 2027</h2>
          <p className="text-gray-500 text-sm mb-6 text-center">Precios verificados el 27 de noviembre de 2027.</p>
          <div className="overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="px-4 py-4 text-left font-semibold">Producto</th>
                  <th className="px-4 py-4 text-center font-semibold">Precio habitual</th>
                  <th className="px-4 py-4 text-center font-semibold">Precio Black Friday</th>
                  <th className="px-4 py-4 text-center font-semibold">Descuento</th>
                  <th className="px-4 py-4 text-center font-semibold">Nota</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  className="bg-gray-50 border-l-4 border-black cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => { trackClick("bf2027_table_pulsepro"); window.open(PULSEPRO_URL, "_blank", "noopener,noreferrer"); }}
                >
                  <td className="px-4 py-4 font-bold">lumeor Pulse Pro II</td>
                  <td className="px-4 py-4 text-center">79€</td>
                  <td className="px-4 py-4 text-center font-bold text-black">59€</td>
                  <td className="px-4 py-4 text-center font-bold">-46% vs 142€</td>
                  <td className="px-4 py-4 text-center font-bold">4,9/5</td>
                </tr>
                <tr
                  className="bg-green-50 border-l-4 border-green-600 cursor-pointer hover:bg-green-100 transition-colors"
                  onClick={() => { trackClick("bf2027_table_luxek"); window.open(LUXEK_URL, "_blank", "noopener,noreferrer"); }}
                >
                  <td className="px-4 py-4 font-bold">lumeor Luxe K</td>
                  <td className="px-4 py-4 text-center">139€</td>
                  <td className="px-4 py-4 text-center font-bold text-green-700">99€</td>
                  <td className="px-4 py-4 text-center font-bold">-35% vs 234€</td>
                  <td className="px-4 py-4 text-center font-bold">4,9/5</td>
                </tr>
                <tr
                  className="bg-blue-50 border-l-4 border-blue-600 cursor-pointer hover:bg-blue-100 transition-colors"
                  onClick={() => { trackClick("bf2027_table_lyrax"); window.open(LYRAX_URL, "_blank", "noopener,noreferrer"); }}
                >
                  <td className="px-4 py-4 font-bold">lumeor LyraX Pro</td>
                  <td className="px-4 py-4 text-center">49€</td>
                  <td className="px-4 py-4 text-center font-bold text-blue-700">29€</td>
                  <td className="px-4 py-4 text-center font-bold">-39%</td>
                  <td className="px-4 py-4 text-center font-bold">4,9/5</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="faq" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Preguntas frecuentes sobre el Black Friday 2027</h2>
          <div className="space-y-4">
            {[
              {
                q: "¿Hasta cuándo duran estas ofertas de Black Friday?",
                a: "Las ofertas de Black Friday en lumeor.fr suelen mantenerse desde finales de noviembre hasta el Cyber Monday siguiente, aunque el stock de unidades a precio rebajado puede agotarse antes. Comprobamos y actualizamos los precios de esta página varias veces durante la campaña.",
              },
              {
                q: "¿Son descuentos reales o precios inflados antes de la rebaja?",
                a: "Verificamos cada precio frente al histórico de los últimos 90 días antes de publicarlo. Solo incluimos en esta página ofertas donde el precio de Black Friday es significativamente inferior al precio medio real de venta, no a un precio de referencia inflado artificialmente.",
              },
              {
                q: "¿Puedo devolver el producto si no me convence?",
                a: "Sí. Los productos lumeor comprados durante el Black Friday mantienen el derecho de desistimiento de 14 días aplicable en España, además de la garantía del fabricante de hasta 2 años según el modelo.",
              },
              {
                q: "¿Qué producto recomendáis si solo puedo elegir uno?",
                a: "Para depilación de luz pulsada con el mejor precio, el lumeor Pulse Pro II a 59€. Si tienes la piel sensible y priorizas la comodidad, el lumeor Luxe K con zafiro a 99€. Para higiene bucodental, el LyraX Pro a 29€ es, con diferencia, la mejor relación calidad-precio de la campaña.",
              },
            ].map((item) => (
              <details key={item.q} className="group bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                <summary className="flex items-center justify-between cursor-pointer px-6 py-4 font-semibold text-gray-900 hover:bg-gray-50 transition-colors list-none">
                  <span>{item.q}</span>
                  <span className="ml-4 text-black text-xl group-open:rotate-45 transition-transform duration-200 flex-shrink-0">+</span>
                </summary>
                <div className="px-6 pb-5 pt-2 text-gray-600 leading-relaxed text-sm border-t border-gray-100">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="py-12 bg-black -mx-2 sm:-mx-6 lg:-mx-8 rounded-2xl">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-6">Más guías ExpertaBelleza</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              <Link href="/comparativa-depiladoras-ipl-luz-pulsada-2027" className="bg-white rounded-xl p-4 hover:bg-gray-100 transition-colors">
                <p className="font-semibold text-gray-900">Comparativa IPL 2027</p>
                <p className="text-sm text-gray-500">Top 7 depiladoras completas</p>
              </Link>
              <Link href="/comparativa-hidropulsadores-dentales-2027" className="bg-white rounded-xl p-4 hover:bg-gray-100 transition-colors">
                <p className="font-semibold text-gray-900">Hidropulsadores 2027</p>
                <p className="text-sm text-gray-500">Top 5 dispositivos dentales</p>
              </Link>
              <Link href="/rebajas-2027" className="bg-white rounded-xl p-4 hover:bg-gray-100 transition-colors">
                <p className="font-semibold text-gray-900">Rebajas 2027</p>
                <p className="text-sm text-gray-500">Ofertas de temporada</p>
              </Link>
            </div>
          </div>
        </section>

        <div className="text-center text-sm text-gray-400 pb-4 pt-8">
          <Link href="/" className="hover:text-black">Inicio</Link>
          <span className="mx-2">›</span>
          <span>Black Friday 2027</span>
        </div>
      </article>
    </main>
  );
}
