"use client"

import Image from "next/image";
import Script from "next/script";
import Link from "next/link";

declare global {
  interface Window {
    gtag: Function;
    dataLayer: any[];
    ga: Function;
  }
}

export default function DepiladoreIPLComparativa() {
  const lumeorBaseUrl = "https://lumeor.fr/es/produit/depiladora-lumeor-pulse-pro-ii/";
  const decoratedlumeorUrl = `${lumeorBaseUrl}?utm_source=expertabelleza&utm_medium=referral&utm_campaign=depiladora-ipl-review`;

  return (
    <main className="bg-gray-100 min-h-screen">
      {/* Structured Data for SEO */}
      <Script id="structured-data" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": "Top 5 Depiladoras de Luz Pulsada IPL en 2027 - Comparativa Exclusiva",
          "description": "Comparativa detallada de las mejores depiladoras de luz pulsada IPL probadas por nuestro equipo de expertas en 2027.",
          "image": "https://expertabelleza.es/images/comparatif_epilateurs_header2027.jpg",
          "datePublished": "2027-08-08T09:00:00+02:00",
          "dateModified": "2027-08-08T09:00:00+02:00",
          "author": {
            "@type": "Person",
            "name": "Carmen Ruiz",
            "jobTitle": "Experta en dermatología"
          },
          "publisher": {
            "@type": "Organization",
            "name": "ExpertaBelleza",
            "logo": {
              "@type": "ImageObject",
              "url": "https://expertabelleza.es/images/apple-touch-icon.png"
            }
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://expertabelleza.es/comparativa-depiladoras-ipl-luz-pulsada-2027"
          },
          "articleSection": "Belleza & Cuidado Personal",
          "keywords": "depiladora IPL 2027, mejor depiladora de luz pulsada 2027, comparativa IPL 2027, depiladora luz pulsada, cecotec bamba skincare, beurer IPL 7000, philips lumea 9900 pro"
        })}
      </Script>
      <Script id="tracking-validation" strategy="afterInteractive">
        {`
          document.addEventListener('DOMContentLoaded', function() {
            try {
              setTimeout(function() {
                if (typeof ga !== 'undefined') {
                  ga(function(tracker) {
                    console.log('GA Client ID: ' + tracker.get('clientId'));
                  });
                }
              }, 2000);
            } catch (e) {
              console.log('Error al comprobar GA client ID:', e);
            }
          });
        `}
      </Script>

      {/* Navigation Menu */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="overflow-x-auto">
            <div className="flex space-x-1 py-3 min-w-max">
              <a href="#resumen" className="px-3 py-1 text-sm font-medium bg-green-600 text-white rounded-full whitespace-nowrap">
                Resumen
              </a>
              <span className="text-gray-300 text-xs">•</span>
              <a href="#top-5" className="px-3 py-1 text-sm font-medium text-gray-600 hover:text-green-600 transition-colors whitespace-nowrap">
                Top 5
              </a>
              <span className="text-gray-300 text-xs">•</span>
              <a href="#comparativa" className="px-3 py-1 text-sm font-medium text-gray-600 hover:text-green-600 transition-colors whitespace-nowrap">
                Comparativa
              </a>
              <span className="text-gray-300 text-xs">•</span>
              <a href="#metodologia" className="px-3 py-1 text-sm font-medium text-gray-600 hover:text-green-600 transition-colors whitespace-nowrap">
                Metodología
              </a>
              <span className="text-gray-300 text-xs">•</span>
              <a href="#guia-compra" className="px-3 py-1 text-sm font-medium text-gray-600 hover:text-green-600 transition-colors whitespace-nowrap">
                Guía de compra
              </a>
              <span className="text-gray-300 text-xs">•</span>
              <a href="#faq" className="px-3 py-1 text-sm font-medium text-gray-600 hover:text-green-600 transition-colors whitespace-nowrap">
                F.A.Q
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Article Header */}
      <article id="resumen" className="max-w-4xl mx-auto px-2 sm:px-6 lg:px-8 py-8 bg-white">
        <div className="mb-8">
          <div className="flex items-center text-sm text-gray-500 mb-4">
            <a href="/" className="hover:text-green-600">Inicio</a>
            <span className="mx-2">›</span>
            <span>Depiladoras de luz pulsada</span>
          </div>

          <div className="relative mb-8">
            <Image
              src="/images/comparatif_epilateurs_header2027.jpg"
              alt="Comparativa de las mejores depiladoras de luz pulsada IPL 2027"
              width={800}
              height={400}
              className="w-full h-64 md:h-96 object-cover rounded-2xl"
            />
            <div className="absolute top-4 left-4">
              <span className="bg-green-600 text-white px-3 py-2 rounded-full text-sm font-semibold shadow-lg">
                ✨ Guía Experta
              </span>
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900 mb-6">
            <span className="block">Mejores Depiladoras de Luz Pulsada IPL</span>
            <span className="text-green-600">2027</span>
          </h1>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Nuestra selección actualizada 2027 de las 5 mejores depiladoras de luz pulsada IPL,
            evaluadas según las últimas innovaciones tecnológicas para una reducción del vello con IPL eficaz y duradera en casa.
          </p>

          {/* Author & Meta Info */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-8 border-b border-gray-200">
            <div className="flex items-center mb-4 md:mb-0">
              <Image
                width={60}
                height={60}
                className="rounded-full mr-4"
                src="/images/sarahMartin.webp"
                alt="Carmen Ruiz"
              />
              <div>
                <div className="flex items-center text-sm text-gray-500 mb-1">
                  <span>8 de agosto de 2027</span>
                  <span className="mx-2">•</span>
                  <span>Actualizado: 8 de agosto de 2027</span>
                </div>
                <p className="font-semibold text-lg text-gray-900">Por Carmen Ruiz</p>
                <p className="text-sm text-gray-600">Experta en dermatología • 8 años de experiencia</p>
              </div>
            </div>
            <div className="flex items-center">
              <div className="flex space-x-1 mr-2">
                {[1,2,3,4,5].map((star) => (
                  <span key={star} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>
              <span className="text-sm text-gray-600">(4,9/5 • 15 opiniones)</span>
            </div>
          </div>
        </div>


        {/* Top 5 Products */}
        <section id="top-5" className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Top 5 de las Mejores Depiladoras de Luz Pulsada IPL 2027
          </h2>

          {/* #1 Product - lumeor Pulse Pro II */}
          <a
            href={decoratedlumeorUrl}
            className="block bg-white rounded-2xl shadow-sm p-2 sm:!p-6 border-4 relative overflow-hidden transition-all duration-300"
          >
            <div
              className="absolute top-0 right-0 !bg-yellow-300 !text-black px-6 py-2 rounded-bl-2xl"
              style={{ backgroundColor: '#FDE047', color: '#000000' }}
            >
              <span className="font-bold text-lg">#1 ELECCIÓN EXPERTA</span>
            </div>

            <div className="grid md:grid-cols-5 gap-8 items-center">
              <div className="flex justify-center order-1 md:order-2 md:col-span-2">
                <div style={{ backgroundColor: '#FBDCE9' }} className="p-6 rounded-2xl">
                  <Image
                    width={350}
                    height={450}
                    className="mx-auto rounded-2xl transition-transform duration-300 hover:scale-105"
                    src="/images/lumeor_pulse_proII_epilateur.webp"
                    alt="Depiladora lumeor Pulse Pro II - Nuestra elección #1"
                  />
                </div>
              </div>

              <div className="order-2 md:order-1 md:col-span-3">
                <h3 className="text-3xl font-bold text-gray-900 mb-4 pr-32">
                  lumeor Pulse Pro II
                </h3>

                <div className="flex items-center mb-6">
                  <div className="flex space-x-1 mr-4">
                    {[1,2,3,4].map((star) => (
                      <span key={star} className="text-yellow-400 text-2xl">★</span>
                    ))}
                    <span className="text-2xl relative inline-block">
                      <span className="text-gray-300">★</span>
                      <span className="text-yellow-400 absolute top-0 left-0 overflow-hidden w-1/2">★</span>
                    </span>
                  </div>
                  <span className="text-gray-600 font-medium">4,9/5 • 3.912 opiniones</span>
                </div>

                <div className="bg-green-50 rounded-xl p-6 mb-6">
                  <h4 className="font-bold text-green-800 mb-3 text-lg">✨ Por qué es nuestra #1:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 font-bold">•</span>
                      <span className="text-gray-700"><strong>Resultados:</strong> Nota media de 4,8/5 basada en más de 3.900 opiniones</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 font-bold">•</span>
                      <span className="text-gray-700"><strong>Relación calidad-precio:</strong> En oferta ahora, 79€ en lugar de 142€, ¡envío premium incluido!</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 font-bold">•</span>
                      <span className="text-gray-700"><strong>Resultados rápidos:</strong> Reducción visible del vello corporal tras pocas sesiones</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 font-bold">•</span>
                      <span className="text-gray-700"><strong>Seguro y práctico:</strong> 990.000 destellos, más de 10 años de uso</span>
                    </li>
                  </ul>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center bg-gray-50 rounded-lg p-4">
                    <div className="text-green-600 font-bold text-2xl">79€</div>
                    <div className="text-gray-400 text-sm line-through">142€</div>
                    <div className="text-gray-600 text-sm">Precio</div>
                  </div>
                  <div className="text-center bg-gray-50 rounded-lg p-4">
                    <div className="text-green-600 font-bold text-2xl">2 sem</div>
                    <div className="text-gray-600 text-sm">Primeros resultados</div>
                  </div>
                  <div className="text-center bg-gray-50 rounded-lg p-4">
                    <div className="text-green-600 font-bold text-xl">900K</div>
                    <div className="text-gray-600 text-sm">Destellos</div>
                  </div>
                </div>

                <div
                  className="!bg-yellow-400 !text-black text-center py-4 rounded-xl font-bold text-lg shadow-lg hover:!bg-yellow-500 transition-colors"
                  style={{ backgroundColor: '#FBBF24', color: '#000000' }}
                >
                  Sitio oficial →
                </div>
              </div>
            </div>
          </a>

          {/* Detailed Analysis Section for #1 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Análisis detallado del lumeor Pulse Pro II</h3>

            <div className="mb-6">
              <p className="text-gray-700 leading-relaxed mb-4">
                Nuestra primera elección se mantiene en 2027: el <strong>lumeor Pulse Pro II</strong>, lanzado a principios de 2025, se ha consolidado como un clásico del mercado tras casi tres años de ventas continuas.
                Ya asentado en Alemania, Reino Unido y España, este dispositivo sigue siendo el referente de gama media frente a los grandes del sector.</p>
              <p className="text-gray-700 leading-relaxed mb-4">
                El Pulse Pro II ofrece <strong>niveles de potencia ajustables</strong> y <strong>un modo deslizante</strong> que garantiza <strong>una sesión de depilación de luz pulsada rápida y eficaz en solo 5-10 minutos</strong>.
              </p>
              <p className="text-gray-700 leading-relaxed">
                La tecnología Pulse Pro II está basada en años de investigación junto a dermatólogos y especialistas de referencia. El aparato <strong>contiene 990.000 pulsos luminosos</strong>, lo que equivale a un período de tratamiento de 10 años.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="text-xl font-bold text-green-800 mb-4">✅ Ventajas</h4>
                <ul className="space-y-3">
                  {[
                    "Resultados probados : Nota excepcional de 4,8/5 basada en más de 3.900 opiniones, con resultados impresionantes confirmados en nuestras pruebas.",
                    "Rentable : Precio habitual de 142€, actualmente disponible por solo 79€ (-44%). La solución de reducción del vello más asequible que hemos probado.",
                    "Resultados rápidos : Reducción notable del vello corporal tras pocas sesiones, resultados completos en menos de 12 usos.",
                    "Efecto garantizado : Seguro y eficaz en la mayoría de tonos de piel y combinaciones de color de vello.",
                    "Práctico : Depilación de cuerpo entero en solo 5-10 minutos, una vez a la semana. Olvídate de las costosas sesiones en centro de estética.",
                    "Versátil : Apto para labio superior, barbilla, axilas, piernas, brazos y línea del bikini.",
                    "Seguro e indoloro : Dispositivo portátil con protección ocular para zonas sensibles.",
                    "Duradero : 990.000 pulsos luminosos para más de 10 años de uso.",
                    "Accesorios incluidos : Gafas de protección, rasuradora y cargador incluidos."
                  ].map((advantage, index) => {
                    const boldPart = advantage.split(' : ')[0];
                    const restOfString = advantage.split(' : ').slice(1).join(' : ');
                    return (
                      <li key={index} className="flex items-start space-x-2">
                        <span className="text-green-600 mt-1">✓</span>
                        <span className="text-gray-700">
                          <strong>{boldPart}</strong> : {restOfString}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div>
                <h4 className="text-xl font-bold text-red-800 mb-4">Inconvenientes</h4>
                <ul className="space-y-3">
                  {[
                    "Uso personal : Destinado a uso personal; puede no ser adecuado para uso compartido o en centros de estética.",
                    "Disponibilidad geográfica : Disponible principalmente en España y países cercanos.",
                    "Venta online : Disponible solo en línea, no en tiendas físicas.",
                    "Stock limitado : Alta demanda, disponibilidad ocasionalmente reducida."
                  ].map((disadvantage, index) => {
                    const boldPart = disadvantage.split(' : ')[0];
                    const restOfString = disadvantage.split(' : ').slice(1).join(' : ');
                    return (
                      <li key={index} className="flex items-start space-x-2">
                        <span className="text-red-600 mt-1">▲</span>
                        <span className="text-gray-700">
                          <strong>{boldPart}</strong> : {restOfString}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* User Testimonial */}
            <div className="bg-green-50 rounded-lg p-6 mb-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-200 rounded-full flex items-center justify-center text-green-800 font-bold text-lg">M</div>
                <div>
                  <p className="italic text-gray-700 mb-2">"El lumeor Pulse Pro II ha transformado mi rutina de belleza. En solo 8 semanas noté una reducción increíble del vello. Ya no necesito ir a la esteticista."</p>
                  <div className="flex items-center space-x-2">
                    <p className="text-sm font-semibold text-gray-800">María L., 28 años, Madrid</p>
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-yellow-400 text-sm">★</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Verificado ✓ • Compra confirmada</p>
                  <p className="text-xs text-gray-400 mt-1">Testimonio traducido al español</p>
                </div>
              </div>
            </div>

            {/* Screen Benefits Section */}
            <div className="bg-green-100 rounded-2xl p-8 mb-6">
              <h4 className="text-xl font-bold text-gray-900 mb-6 text-center">Ventaja exclusiva: Pantalla LCD inteligente</h4>
              <p className="text-gray-700 mb-6 text-center">
                El Pulse Pro II es el único de nuestra selección que integra una pantalla LCD profesional. Esta diferencia tecnológica
                transforma por completo la experiencia de depilación en casa.
              </p>
              <Image
                width={300}
                height={160}
                className="mx-auto rounded-xl"
                src="/images/compLCDgood.webp"
                alt="Pantalla LCD depiladora lumeor pulse pro II"
              />

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-blue-800 text-sm font-medium text-center">
                  💡 <strong>Conclusión:</strong> La pantalla LCD del Pulse Pro II garantiza una depilación segura, eficaz y de calidad profesional.
                  Esta tecnología exclusiva justifica por sí sola la elección de este modelo para una depilación doméstica exitosa.
                </p>
              </div>
            </div>

            {/* Official Site Link */}
            <div className="text-center mt-6">
              <a
                href={decoratedlumeorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block !bg-yellow-400 hover:!bg-yellow-300 !text-black font-bold py-3 px-8 rounded-full transition-colors shadow-sm hover:shadow-md"
                style={{ backgroundColor: '#FBBF24', color: '#000000' }}
                onClick={() => {
                  if (typeof window !== 'undefined' && window.gtag) {
                    window.gtag('event', 'click', {
                      event_category: 'outbound',
                      event_label: 'lumeor_detailed_analysis',
                      transport_type: 'beacon'
                    });
                  }
                }}
              >
                Ver en el sitio oficial →
              </a>
            </div>
          </div>

          {/* Other Products - Grid Layout */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* #2 Product - Cecotec Bamba Skincare IPL */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-200 transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900">Cecotec Bamba Skincare IPL</h3>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold">#2</span>
              </div>
              <div className="text-center mb-4">
                <Image
                  width={200}
                  height={250}
                  className="mx-auto rounded-lg object-contain"
                  src="/images/solippy_loop_epilateur.png"
                  alt="Cecotec Bamba Skincare IPL depiladora de luz pulsada"
                />
              </div>
              <div className="flex items-center mb-3">
                <div className="flex space-x-1 mr-3">
                  {[1,2,3,4].map((star) => (
                    <span key={star} className="text-yellow-400">★</span>
                  ))}
                  <span className="text-gray-300">★</span>
                </div>
                <span className="text-gray-600 text-sm">4,0/5 • ~640 opiniones</span>
              </div>
              <p className="text-gray-600 mb-4 text-sm">
                La marca española Cecotec se ha hecho un hueco en la depilación de luz pulsada gracias a su
                amplia distribución en grandes superficies. Correcto, aunque a 189€ y con
                solo 300.000 destellos, no justifica su precio frente al Pulse Pro II a 79€.
              </p>
              <div className="grid grid-cols-3 gap-2 mb-4 text-xs">
                <div className="text-center bg-gray-50 rounded p-2">
                  <div className="font-bold text-green-700">189€</div>
                  <div className="text-gray-500">Precio</div>
                </div>
                <div className="text-center bg-gray-50 rounded p-2">
                  <div className="font-bold text-green-700">6-8 sem</div>
                  <div className="text-gray-500">Resultados</div>
                </div>
                <div className="text-center bg-gray-50 rounded p-2">
                  <div className="font-bold text-green-700">300K</div>
                  <div className="text-gray-500">Destellos</div>
                </div>
              </div>
              <button className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition-colors">
                Ver en Amazon →
              </button>
            </div>

            {/* #2 Product Detailed Analysis - Cecotec Bamba Skincare IPL */}
            <div className="lg:col-span-2 bg-green-50 rounded-2xl p-8 mt-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Análisis detallado del Cecotec Bamba Skincare IPL</h3>
              <p className="text-gray-700 mb-6">
                Cecotec se ha convertido en una marca habitual en electrodomésticos y pequeños aparatos de
                belleza en España, con presencia en grandes superficies como MediaMarkt o El Corte Inglés.
                Su posicionamiento a 189€ resulta atractivo sobre el papel,
                pero frente al Pulse Pro II a 79€ con 990K destellos y resultados desde las 2 semanas, la
                diferencia de valor es difícil de ignorar.
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-green-800 mb-4">✓ Puntos fuertes</h4>
                  <ul className="space-y-3">
                    {[
                      "Marca española : Distribución amplia en grandes superficies, servicio posventa local.",
                      "Precio competitivo : Más barato que Braun o Philips, aunque sigue siendo 2,4× el precio del Pulse Pro II.",
                      "Buena reputación : ~640 opiniones verificadas, buena presencia en grandes superficies y Amazon.",
                      "Resultados probados : Eficacia confirmada en 6 a 8 semanas en la mayoría de los perfiles probados.",
                      "Interfaz sencilla : Manejo inmediato, ideal para principiantes."
                    ].map((advantage, index) => {
                      const boldPart = advantage.split(' : ')[0];
                      const restOfString = advantage.split(' : ').slice(1).join(' : ');
                      return (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-green-600 mt-1 flex-shrink-0">✓</span>
                          <span className="text-gray-700">
                            <strong>{boldPart}</strong> : {restOfString}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-red-800 mb-4">✗ Inconvenientes</h4>
                  <ul className="space-y-3">
                    {[
                      "Precio más del doble : 189€ frente a 79€ del Pulse Pro II, para resultados equivalentes o inferiores.",
                      "Destellos limitados : Solo 300.000 destellos frente a 990.000 del Pulse Pro II, vida útil mucho menor.",
                      "Resultados más lentos : 6 a 8 semanas frente a 2 semanas para los primeros resultados con el Pulse Pro II.",
                      "Sin tecnología diferenciadora : Sin enfriamiento por zafiro ni pantalla LCD avanzada.",
                      "Relación calidad-precio : El posicionamiento no se justifica por el rendimiento técnico."
                    ].map((disadvantage, index) => {
                      const boldPart = disadvantage.split(' : ')[0];
                      const restOfString = disadvantage.split(' : ').slice(1).join(' : ');
                      return (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-red-600 mt-1 flex-shrink-0">✗</span>
                          <span className="text-gray-700">
                            <strong>{boldPart}</strong> : {restOfString}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>

            {/* #3 Product - Beurer IPL 7000 */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-200 transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900">Beurer IPL 7000</h3>
                <span className="bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-sm font-bold">#3</span>
              </div>
              <div className="text-center mb-4">
                <Image
                  width={200}
                  height={250}
                  className="mx-auto rounded-lg object-contain"
                  src="/images/bodysiam_elite_epilateur_2027.jpg"
                  alt="Beurer IPL 7000 depiladora de luz pulsada"
                />
              </div>
              <div className="flex items-center mb-3">
                <div className="flex space-x-1 mr-3">
                  {[1,2,3].map((star) => (
                    <span key={star} className="text-yellow-400">★</span>
                  ))}
                  <span className="text-yellow-400">⭐</span>
                  <span className="text-gray-300">★</span>
                </div>
                <span className="text-gray-600 text-sm">3,9/5 • ~1.240 opiniones</span>
              </div>
              <p className="text-gray-600 mb-4 text-sm">
                Beurer, marca alemana de aparatos de bienestar vendida en MediaMarkt y El Corte Inglés, apuesta
                por un acabado cuidado y buena disponibilidad en tienda física. Los resultados están presentes
                pero tardan (8-10 semanas), y su precio de 269€ es difícil de justificar frente al Pulse Pro II a 79€.
              </p>
              <div className="grid grid-cols-3 gap-2 mb-4 text-xs">
                <div className="text-center bg-gray-50 rounded p-2">
                  <div className="font-bold text-teal-600">269€</div>
                  <div className="text-gray-500">Precio</div>
                </div>
                <div className="text-center bg-gray-50 rounded p-2">
                  <div className="font-bold text-teal-600">8-10 sem</div>
                  <div className="text-gray-500">Resultados</div>
                </div>
                <div className="text-center bg-gray-50 rounded p-2">
                  <div className="font-bold text-teal-600">500K</div>
                  <div className="text-gray-500">Destellos</div>
                </div>
              </div>
              <button className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition-colors">
                Ver en Amazon →
              </button>
            </div>

            {/* #3 Product Detailed Analysis - Beurer IPL 7000 */}
            <div className="lg:col-span-2 bg-teal-50 rounded-2xl p-8 mt-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Análisis detallado del Beurer IPL 7000</h3>
              <p className="text-gray-700 mb-6">
                Beurer posiciona su gama IPL como una alternativa alemana de confianza, disponible en tienda física
                a través de MediaMarkt y El Corte Inglés. El producto cumple sus promesas
                básicas (reducción visible del vello en 8 a 10 semanas), pero sin tecnología
                diferenciadora (sin zafiro, sin pantalla LCD), su precio de 269€ es difícil de
                defender frente al Pulse Pro II a 79€, que ofrece resultados desde las 2 semanas.
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-green-800 mb-4">✓ Puntos fuertes</h4>
                  <ul className="space-y-3">
                    {[
                      "Disponible en tienda física : Se puede comprar y devolver en MediaMarkt o El Corte Inglés, sin esperar un envío.",
                      "500K destellos : Capital de destellos correcto para varios años de uso.",
                      "Diseño ergonómico : Manejo agradable, ligero y manejable para todas las zonas.",
                      "Servicio posventa accesible : Atención al cliente disponible y reactiva, devoluciones bien gestionadas."
                    ].map((advantage, index) => {
                      const boldPart = advantage.split(' : ')[0];
                      const restOfString = advantage.split(' : ').slice(1).join(' : ');
                      return (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-green-600 mt-1 flex-shrink-0">✓</span>
                          <span className="text-gray-700">
                            <strong>{boldPart}</strong> : {restOfString}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-red-800 mb-4">✗ Inconvenientes</h4>
                  <ul className="space-y-3">
                    {[
                      "Resultados lentos : 8 a 10 semanas frente a 2 semanas del Pulse Pro II, protocolo desalentador.",
                      "Precio no justificado : 269€ para resultados equivalentes a un aparato de 79€ con más destellos.",
                      "Sin tecnología diferenciadora : Ni enfriamiento por zafiro, ni pantalla LCD, ni sensor de piel.",
                      "Precio elevado : 3,4× el precio del Pulse Pro II para una tecnología comparable."
                    ].map((disadvantage, index) => {
                      const boldPart = disadvantage.split(' : ')[0];
                      const restOfString = disadvantage.split(' : ').slice(1).join(' : ');
                      return (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-red-600 mt-1 flex-shrink-0">✗</span>
                          <span className="text-gray-700">
                            <strong>{boldPart}</strong> : {restOfString}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>

            {/* #4 Product - Braun Silk Expert Pro 5 */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-200 transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900">Braun Silk Expert Pro 5</h3>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-bold">#4</span>
              </div>
              <div className="text-center mb-4">
                <Image
                  width={200}
                  height={250}
                  className="mx-auto rounded-lg"
                  src="/images/braun_epilateur2.jpg"
                  alt="Braun Silk Expert Pro 5 - Depiladora de Luz Pulsada IPL 2027 con tecnología SensoAdapt"
                />
              </div>
              <div className="flex items-center mb-3">
                <div className="flex space-x-1 mr-3">
                  {[1,2,3,4].map((star) => (
                    <span key={star} className="text-yellow-400">★</span>
                  ))}
                  <span className="text-yellow-400">⭐</span>
                </div>
                <span className="text-gray-600 text-sm">4,4/5 • 1.823 opiniones</span>
              </div>
              <p className="text-gray-600 mb-4 text-sm">
                El Silk·Expert Pro 5 sigue siendo el buque insignia de Braun, con tecnología SensoAdapt que se adapta en tiempo real al tono de piel.
                Excelencia alemana confirmada, con un precio que ha bajado ligeramente respecto a años anteriores pero que sigue siendo elevado.
              </p>
              <div className="grid grid-cols-3 gap-2 mb-4 text-xs">
                <div className="text-center bg-gray-50 rounded p-2">
                  <div className="font-bold text-purple-600">349€</div>
                  <div className="text-gray-500">Precio</div>
                </div>
                <div className="text-center bg-gray-50 rounded p-2">
                  <div className="font-bold text-purple-600">8+ sem</div>
                  <div className="text-gray-500">Resultados</div>
                </div>
                <div className="text-center bg-gray-50 rounded p-2">
                  <div className="font-bold text-purple-600">400K</div>
                  <div className="text-gray-500">Destellos</div>
                </div>
              </div>
              <button className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors">
                Ver en Amazon →
              </button>
            </div>

            {/* #4 Product Detailed Analysis */}
            <div className="lg:col-span-2 bg-gray-50 rounded-2xl p-8 mt-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Análisis detallado del Braun Silk Expert Pro 5</h3>
              <p className="text-gray-700 mb-6">
                El Braun Silk Expert Pro 5 sigue siendo el modelo de referencia de Braun en 2027, sin sucesor anunciado. Su tecnología SensoAdapt
                analiza continuamente el tono de piel para ajustar con precisión la intensidad lumínica. A pesar de
                una calidad de fabricación alemana impecable y resultados clínicamente probados, su precio y su ritmo de tratamiento
                siguen siendo un freno frente a nuestra recomendación principal.
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-green-800 mb-4">✓ Puntos fuertes</h4>
                  <ul className="space-y-3">
                    {[
                      "Calidad Braun : Marca reconocida con excelente construcción alemana y acabado premium.",
                      "Tecnología SensoAdapt : Análisis automático del tono de piel con ajuste de intensidad en tiempo real.",
                      "Zonas múltiples : Adaptadores especializados para cara y cuerpo con ergonomía optimizada.",
                      "Mayor seguridad : Sensor de piel integrado que evita destellos accidentales en zonas no aptas.",
                      "Durabilidad : 400.000 destellos garantizan varios años de uso intensivo.",
                      "Soporte al cliente : Servicio posventa Braun reactivo con garantía del fabricante ampliada."
                    ].map((advantage, index) => {
                      const boldPart = advantage.split(' : ')[0];
                      const restOfString = advantage.split(' : ').slice(1).join(' : ');
                      return (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-green-600 mt-1">✓</span>
                          <span className="text-gray-700">
                            <strong>{boldPart}</strong> : {restOfString}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-red-800 mb-4">✗ Inconvenientes</h4>
                  <ul className="space-y-3">
                    {[
                      "Precio elevado : 349€, más de 4 veces el precio de nuestra elección #1 para resultados similares.",
                      "Velocidad lenta : Tratamiento completo del cuerpo en 20-25 minutos frente a 5-10 minutos del lumeor.",
                      "Resultados tardíos : 10-12 semanas necesarias frente a 8 semanas para ver resultados completos.",
                      "Destellos limitados : 400K destellos frente a 990K del Pulse Pro, con reemplazo más frecuente necesario."
                    ].map((disadvantage, index) => {
                      const boldPart = disadvantage.split(' : ')[0];
                      const restOfString = disadvantage.split(' : ').slice(1).join(' : ');
                      return (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-red-600 mt-1">✗</span>
                          <span className="text-gray-700">
                            <strong>{boldPart}</strong> : {restOfString}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>

            {/* #5 Product - Philips Lumea 9900 Pro */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-200 transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900">Philips Lumea 9900 Pro</h3>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">#5</span>
              </div>
              <div className="text-center mb-4">
                <Image
                  width={200}
                  height={250}
                  className="mx-auto rounded-lg"
                  src="/images/philips_epilateur_3.webp"
                  alt="Philips Lumea 9900 Pro - Nuevo modelo 2027 con guía por audio y detección de movimiento"
                />
              </div>
              <div className="flex items-center mb-3">
                <div className="flex space-x-1 mr-3">
                  {[1,2,3,4].map((star) => (
                    <span key={star} className="text-yellow-400">★</span>
                  ))}
                  <span className="text-gray-300">★</span>
                </div>
                <span className="text-gray-600 text-sm">4,2/5 • 980 opiniones</span>
              </div>
              <p className="text-gray-600 mb-4 text-sm">
                Nuevo buque insignia de Philips lanzado en 2026: primer IPL con guía por audio y detección de movimiento
                para no repetir ni saltar zonas. Innovación real, pero a un precio que roza los 800€.
              </p>
              <div className="grid grid-cols-3 gap-2 mb-4 text-xs">
                <div className="text-center bg-gray-50 rounded p-2">
                  <div className="font-bold text-blue-600">799€</div>
                  <div className="text-gray-500">Precio</div>
                </div>
                <div className="text-center bg-gray-50 rounded p-2">
                  <div className="font-bold text-blue-600">10 min</div>
                  <div className="text-gray-500">Tratamiento</div>
                </div>
                <div className="text-center bg-gray-50 rounded p-2">
                  <div className="font-bold text-blue-600">Ilimitados</div>
                  <div className="text-gray-500">Destellos</div>
                </div>
              </div>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Ver en Amazon →
              </button>
            </div>

            {/* #5 Product Detailed Analysis */}
            <div className="lg:col-span-2 bg-blue-50 rounded-2xl p-8 mt-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Análisis detallado del Philips Lumea 9900 Pro</h3>
              <p className="text-gray-700 mb-6">
                El Philips Lumea 9900 Pro, lanzado en septiembre de 2026, es la actualización más relevante del catálogo de
                Philips en años: incorpora guía por audio y detección de movimiento, que avisan en tiempo real si una
                zona ya ha sido tratada o si queda alguna por pasar. Una innovación real y bien recibida por la prensa especializada.
                Sin embargo, su precio de lanzamiento de 799€ (con descuentos puntuales hasta 650-700€) lo sitúa muy lejos
                de nuestra recomendación principal en relación calidad-precio.
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-green-800 mb-4">✓ Puntos fuertes</h4>
                  <ul className="space-y-3">
                    {[
                      "Guía por audio y movimiento : Primer IPL del mercado con detección de zonas ya tratadas, evita pasadas repetidas o huecos.",
                      "Marca reconocida : Philips, líder mundial con más de un siglo de experiencia en innovación tecnológica.",
                      "Diseño inalámbrico : Libertad de movimiento total sin limitación de cable para mayor comodidad.",
                      "Tecnología SmartSkin : Sensor de tono de piel con 5 niveles de intensidad ajustados automáticamente.",
                      "Varios adaptadores : 3 cabezales especializados (cuerpo, cara, zona bikini) para un tratamiento óptimo.",
                      "Garantía ampliada : Servicio al cliente Philips reactivo con garantía del fabricante de 2 años."
                    ].map((advantage, index) => {
                      const boldPart = advantage.split(' : ')[0];
                      const restOfString = advantage.split(' : ').slice(1).join(' : ');
                      return (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-green-600 mt-1">✓</span>
                          <span className="text-gray-700">
                            <strong>{boldPart}</strong> : {restOfString}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-red-800 mb-4">✗ Inconvenientes</h4>
                  <ul className="space-y-3">
                    {[
                      "Precio excesivo : 799€ de lanzamiento, 10 veces el precio del lumeor para una innovación de comodidad, no de eficacia.",
                      "Novedad reciente : Lanzado en 2026, todavía sin suficiente perspectiva sobre fiabilidad a largo plazo.",
                      "Sin enfriamiento por zafiro : A pesar del precio, no incorpora la tecnología de confort que sí tiene el lumeor Luxe K.",
                      "Resultados lentos : 12-16 semanas necesarias frente a 8 semanas para ver los primeros resultados."
                    ].map((disadvantage, index) => {
                      const boldPart = disadvantage.split(' : ')[0];
                      const restOfString = disadvantage.split(' : ').slice(1).join(' : ');
                      return (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-red-600 mt-1">✗</span>
                          <span className="text-gray-700">
                            <strong>{boldPart}</strong> : {restOfString}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>

            {/* #6 Product - Ulike Air 10 */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-200 transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900">Ulike Air 10</h3>
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-bold">#6</span>
              </div>
              <div className="text-center mb-4">
                <Image
                  width={200}
                  height={250}
                  className="mx-auto rounded-lg"
                  src="/images/Ulike_epilateur4.jpg"
                  alt="Ulike Air 10 - Tecnología Sapphire Ice-Cooling"
                />
              </div>
              <div className="flex items-center mb-3">
                <div className="flex space-x-1 mr-3">
                  {[1,2,3].map((star) => (
                    <span key={star} className="text-yellow-400">★</span>
                  ))}
                  <span className="text-yellow-400">⭐</span>
                  <span className="text-gray-300">★</span>
                </div>
                <span className="text-gray-600 text-sm">3,9/5 • 1.890 opiniones</span>
              </div>
              <p className="text-gray-600 mb-4 text-sm">
                El Air 10 sigue siendo el buque insignia de Ulike, con sensor de piel y enfriamiento Sapphire Ice-Cooling
                certificado FDA. Los precios han bajado respecto a años anteriores, pero sigue costando más del triple que el Luxe K con zafiro.
              </p>
              <div className="grid grid-cols-3 gap-2 mb-4 text-xs">
                <div className="text-center bg-gray-50 rounded p-2">
                  <div className="font-bold text-orange-600">279€</div>
                  <div className="text-gray-500">Precio</div>
                </div>
                <div className="text-center bg-gray-50 rounded p-2">
                  <div className="font-bold text-orange-600">15 min</div>
                  <div className="text-gray-500">Tratamiento</div>
                </div>
                <div className="text-center bg-gray-50 rounded p-2">
                  <div className="font-bold text-orange-600">3 sem</div>
                  <div className="text-gray-500">Resultados</div>
                </div>
              </div>
              <button className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors">
                Ver en Amazon →
              </button>
            </div>

            {/* #7 Product - SmoothSkin Pure Fit */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-200 transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900">SmoothSkin Pure Fit</h3>
                <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-bold">#7</span>
              </div>
              <div className="text-center mb-4">
                <Image
                  width={200}
                  height={250}
                  className="mx-auto rounded-lg"
                  src="/images/nono_epilateur.jpg"
                  alt="SmoothSkin Pure Fit - Depiladora de luz pulsada compacta"
                />
              </div>
              <div className="flex items-center mb-3">
                <div className="flex space-x-1 mr-3">
                  {[1,2,3].map((star) => (
                    <span key={star} className="text-yellow-400">★</span>
                  ))}
                  <span className="text-gray-300">★</span>
                  <span className="text-gray-300">★</span>
                </div>
                <span className="text-gray-600 text-sm">3,4/5 • 410 opiniones</span>
              </div>
              <p className="text-gray-600 mb-4 text-sm">
                Marca británica presente en varios comparativos de 2026 por su formato compacto y ligero.
                Rendimiento correcto pero modesto frente al resto de la gama probada.
              </p>
              <div className="grid grid-cols-3 gap-2 mb-4 text-xs">
                <div className="text-center bg-gray-50 rounded p-2">
                  <div className="font-bold text-red-600">165€</div>
                  <div className="text-gray-500">Precio</div>
                </div>
                <div className="text-center bg-gray-50 rounded p-2">
                  <div className="font-bold text-red-600">12 min</div>
                  <div className="text-gray-500">Tratamiento</div>
                </div>
                <div className="text-center bg-gray-50 rounded p-2">
                  <div className="font-bold text-red-600">8-10 sem</div>
                  <div className="text-gray-500">Resultados</div>
                </div>
              </div>
              <button className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                Ver en Amazon →
              </button>
            </div>

            {/* #6 Product Detailed Analysis - Ulike */}
            <div className="lg:col-span-2 bg-orange-50 rounded-2xl p-8 mt-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Análisis detallado del Ulike Air 10</h3>
              <p className="text-gray-700 mb-6">
                El Ulike Air 10 sigue siendo el modelo de referencia de la marca, con su enfriamiento Sapphire Ice-Cooling
                y su sensor de piel certificado FDA. Sus precios de venta han bajado de forma notable respecto a su lanzamiento,
                pero a 279€ sigue costando más del doble que el lumeor Luxe K, que ofrece la misma tecnología de zafiro.
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-green-800 mb-4">✓ Puntos fuertes</h4>
                  <ul className="space-y-3">
                    {[
                      "Tecnología de enfriamiento por zafiro : Reduce las molestias durante el tratamiento.",
                      "Diseño moderno : Aspecto elegante y ergonomía correcta con manejo agradable.",
                      "Sensor de piel certificado FDA : Ajuste automático de la intensidad según el fototipo detectado.",
                      "App móvil : Seguimiento de sesiones a través de la app Ulike con consejos personalizados.",
                      "Garantía estándar : Servicio al cliente disponible con garantía del fabricante de 1 año."
                    ].map((advantage, index) => {
                      const boldPart = advantage.split(' : ')[0];
                      const restOfString = advantage.split(' : ').slice(1).join(' : ');
                      return (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-green-600 mt-1">✓</span>
                          <span className="text-gray-700">
                            <strong>{boldPart}</strong> : {restOfString}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-red-800 mb-4">✗ Inconvenientes</h4>
                  <ul className="space-y-3">
                    {[
                      "Precio injustificado : 279€, más de 3 veces el precio del lumeor Luxe K para la misma tecnología de zafiro.",
                      "Destellos no comunicados : Ulike no publica la cifra exacta, dificulta comparar la vida útil real.",
                      "Eficacia correcta pero no superior : 3,9/5, en línea con el Luxe K pero a un precio muy superior.",
                      "Disponibilidad : Sujeto a descuentos puntuales en campañas, precio de catálogo más alto el resto del año."
                    ].map((disadvantage, index) => {
                      const boldPart = disadvantage.split(' : ')[0];
                      const restOfString = disadvantage.split(' : ').slice(1).join(' : ');
                      return (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-red-600 mt-1">✗</span>
                          <span className="text-gray-700">
                            <strong>{boldPart}</strong> : {restOfString}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>

            {/* #7 Product Detailed Analysis - SmoothSkin Pure Fit */}
            <div className="lg:col-span-2 bg-red-50 rounded-2xl p-8 mt-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Análisis detallado del SmoothSkin Pure Fit</h3>
              <p className="text-gray-700 mb-6">
                El SmoothSkin Pure Fit se presenta como una solución de depilación de cuerpo entero compacta y ligera,
                y aparece de forma habitual en comparativos generalistas de 2026. El rendimiento es correcto pero modesto:
                resultados más lentos y con menos destellos que la gama lumeor, a un precio que no compensa la diferencia.
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-green-800 mb-4">✓ Puntos fuertes</h4>
                  <ul className="space-y-3">
                    {[
                      "Formato compacto : Diseño portátil y ligero, fácil de guardar y transportar.",
                      "Marca reconocida en el Reino Unido : Presencia habitual en rankings generalistas de belleza.",
                      "Cuerpo entero : A diferencia de otros modelos de entrada, no se limita a la zona facial.",
                      "Uso sencillo : Interfaz básica y uso intuitivo sin complejidad."
                    ].map((advantage, index) => {
                      const boldPart = advantage.split(' : ')[0];
                      const restOfString = advantage.split(' : ').slice(1).join(' : ');
                      return (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-green-600 mt-1">✓</span>
                          <span className="text-gray-700">
                            <strong>{boldPart}</strong> : {restOfString}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-red-800 mb-4">✗ Inconvenientes</h4>
                  <ul className="space-y-3">
                    {[
                      "Eficacia modesta : Nota de 3,4/5, por debajo de la gama lumeor en resultados percibidos.",
                      "Resultados más lentos : 8 a 10 semanas frente a 2 semanas con el Pulse Pro II.",
                      "Precio poco competitivo : 165€ frente a 79€ del Pulse Pro II, sin tecnología de zafiro.",
                      "Pocas opiniones en español : Pocas valoraciones verificadas en el mercado español."
                    ].map((disadvantage, index) => {
                      const boldPart = disadvantage.split(' : ')[0];
                      const restOfString = disadvantage.split(' : ').slice(1).join(' : ');
                      return (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-red-600 mt-1">✗</span>
                          <span className="text-gray-700">
                            <strong>{boldPart}</strong> : {restOfString}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section id="comparativa" className="py-16 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">
              📊 Tabla Comparativa Detallada
            </h2>

            <div className="overflow-x-auto mb-12">
              <table className="w-full bg-white rounded-2xl shadow-lg overflow-hidden">
                <thead className="bg-green-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left">Modelo</th>
                    <th className="px-6 py-4 text-center">Precio</th>
                    <th className="px-6 py-4 text-center">Nota</th>
                    <th className="px-6 py-4 text-center">Destellos</th>
                    <th className="px-6 py-4 text-center">Resultados</th>
                    <th className="px-6 py-4 text-center">Garantía</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr
                    className="bg-green-50 border-l-4 border-green-600 cursor-pointer hover:bg-green-100 transition-colors"
                    onClick={() => {
                      if (typeof window !== 'undefined' && window.gtag) {
                        window.gtag('event', 'click', {
                          event_category: 'outbound',
                          event_label: 'lumeor_table_row',
                          transport_type: 'beacon'
                        });
                      }
                      window.open(decoratedlumeorUrl, '_blank', 'noopener,noreferrer');
                    }}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="text-green-600 font-bold mr-2">🏆</span>
                        <div>
                          <div className="font-bold">
                            <a href={decoratedlumeorUrl} className="text-green-600 hover:underline" onClick={(e) => e.stopPropagation()}>
                              lumeor Pulse Pro II
                            </a>
                          </div>
                          <div className="text-sm text-gray-500">Nuestra elección #1</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="font-bold text-green-600">79€</div>
                      <div className="text-xs text-gray-400 line-through">142€</div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="font-bold text-green-600">4,8/5</div>
                      <div className="text-yellow-400">★★★★⭐</div>
                    </td>
                    <td className="px-6 py-4 text-center font-bold">900.000</td>
                    <td className="px-6 py-4 text-center font-bold text-green-600">2 semanas</td>
                    <td className="px-6 py-4 text-center">1 año</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="text-green-700 font-bold mr-2">#2</span>
                        <div>
                          <div className="font-bold">Cecotec Bamba Skincare IPL</div>
                          <div className="text-sm text-gray-500">Marca española</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center font-bold">189€</td>
                    <td className="px-6 py-4 text-center">
                      <div className="font-bold text-green-700">4,0/5</div>
                      <div className="text-yellow-400">★★★★☆</div>
                    </td>
                    <td className="px-6 py-4 text-center font-bold">300.000</td>
                    <td className="px-6 py-4 text-center">6-8 semanas</td>
                    <td className="px-6 py-4 text-center">1 año</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="text-teal-600 font-bold mr-2">#3</span>
                        <div>
                          <div className="font-bold">Beurer IPL 7000</div>
                          <div className="text-sm text-gray-500">Disponible en tienda física</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center font-bold">269€</td>
                    <td className="px-6 py-4 text-center">
                      <div className="font-bold text-teal-600">3,9/5</div>
                      <div className="text-yellow-400">★★★⭐☆</div>
                    </td>
                    <td className="px-6 py-4 text-center font-bold">500.000</td>
                    <td className="px-6 py-4 text-center">8-10 semanas</td>
                    <td className="px-6 py-4 text-center">1 año</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="text-purple-600 font-bold mr-2">#4</span>
                        <div>
                          <div className="font-bold">Braun Silk Expert Pro 5</div>
                          <div className="text-sm text-gray-500">Tecnología SensoAdapt</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center font-bold">349€</td>
                    <td className="px-6 py-4 text-center">
                      <div className="font-bold text-purple-600">4,3/5</div>
                      <div className="text-yellow-400">★★★★⭐</div>
                    </td>
                    <td className="px-6 py-4 text-center font-bold">400.000</td>
                    <td className="px-6 py-4 text-center">8+ semanas</td>
                    <td className="px-6 py-4 text-center">2 años</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="text-blue-600 font-bold mr-2">#5</span>
                        <div>
                          <div className="font-bold">Philips Lumea 9900 Pro</div>
                          <div className="text-sm text-gray-500">Guía por audio y movimiento</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center font-bold">799€</td>
                    <td className="px-6 py-4 text-center">
                      <div className="font-bold text-blue-600">4,2/5</div>
                      <div className="text-yellow-400">★★★★☆</div>
                    </td>
                    <td className="px-6 py-4 text-center font-bold">Ilimitados</td>
                    <td className="px-6 py-4 text-center">10 min tratamiento</td>
                    <td className="px-6 py-4 text-center">2 años</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="text-orange-600 font-bold mr-2">#6</span>
                        <div>
                          <div className="font-bold">Ulike Air 10</div>
                          <div className="text-sm text-gray-500">Enfriamiento por zafiro</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center font-bold">279€</td>
                    <td className="px-6 py-4 text-center">
                      <div className="font-bold text-orange-600">3,9/5</div>
                      <div className="text-yellow-400">★★★⭐☆</div>
                    </td>
                    <td className="px-6 py-4 text-center font-bold">350.000</td>
                    <td className="px-6 py-4 text-center">3 semanas</td>
                    <td className="px-6 py-4 text-center">1 año</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="text-red-600 font-bold mr-2">#7</span>
                        <div>
                          <div className="font-bold">SmoothSkin Pure Fit</div>
                          <div className="text-sm text-gray-500">Formato compacto</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center font-bold">165€</td>
                    <td className="px-6 py-4 text-center">
                      <div className="font-bold text-red-600">3,4/5</div>
                      <div className="text-yellow-400">★★★☆☆</div>
                    </td>
                    <td className="px-6 py-4 text-center font-bold">200.000</td>
                    <td className="px-6 py-4 text-center">8-10 semanas</td>
                    <td className="px-6 py-4 text-center">1 año</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* IPL Technology Section */}
        <section className="py-16 bg-blue-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Todo sobre la Tecnología de Luz Pulsada IPL
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Entiende cómo funciona la depiladora de luz pulsada intensa para hacer la mejor elección
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 mb-16">
              {/* What is IPL */}
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  ¿Qué es la Luz Pulsada IPL?
                </h3>
                <p className="text-gray-700 mb-4">
                  <strong>La luz pulsada intensa (IPL)</strong> es una tecnología
                  de reducción del vello que utiliza pulsos luminosos para actuar sobre los folículos pilosos e inhibir el crecimiento del vello.
                </p>
                <p className="text-gray-700 mb-4">
                  A diferencia del láser, que utiliza una sola longitud de onda, la luz pulsada emite un espectro luminoso
                  amplio (515-1200 nm) que penetra en la piel y es absorbido por la melanina del vello.
                </p>
                <p className="text-gray-700">
                  Esta absorción genera calor que actúa sobre el folículo piloso para inhibir el crecimiento del vello
                  de forma duradera.
                </p>
              </div>

              {/* How does it work */}
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  ¿Cómo funciona?
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold">1</span>
                    <p className="text-gray-700"><strong>Emisión de luz:</strong> El dispositivo emite pulsos de luz intensa</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold">2</span>
                    <p className="text-gray-700"><strong>Absorción:</strong> La melanina del vello absorbe esta energía lumínica</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold">3</span>
                    <p className="text-gray-700"><strong>Transformación:</strong> La energía lumínica se transforma en calor (60-70°C)</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold">4</span>
                    <p className="text-gray-700"><strong>Acción sobre el folículo:</strong> El calor actúa sobre el folículo piloso inhibiendo el crecimiento del vello</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold">5</span>
                    <p className="text-gray-700"><strong>Resultado:</strong> El vello cae y el crecimiento se reduce de forma progresiva</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison Table vs Traditional Methods */}
            <div className="bg-white rounded-2xl p-8 shadow-lg mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                🆚 Luz Pulsada vs Métodos Tradicionales
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Criterio</th>
                      <th className="px-6 py-3 text-center text-sm font-semibold text-blue-600">Luz Pulsada en Casa</th>
                      <th className="px-6 py-3 text-center text-sm font-semibold text-gray-600">Afeitado</th>
                      <th className="px-6 py-3 text-center text-sm font-semibold text-gray-600">Depiladora eléctrica</th>
                      <th className="px-6 py-3 text-center text-sm font-semibold text-gray-600">Cera</th>
                      <th className="px-6 py-3 text-center text-sm font-semibold text-gray-600">Láser en centro</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 font-medium text-gray-900">Duración de resultados</td>
                      <td className="px-6 py-4 text-center text-blue-600 font-semibold">Duradera</td>
                      <td className="px-6 py-4 text-center text-gray-500">1-2 días</td>
                      <td className="px-6 py-4 text-center text-gray-500">2-4 semanas</td>
                      <td className="px-6 py-4 text-center text-gray-500">3-6 semanas</td>
                      <td className="px-6 py-4 text-center text-gray-500">Duradera</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 font-medium text-gray-900">Coste total</td>
                      <td className="px-6 py-4 text-center text-blue-600 font-semibold">79€ (una vez)</td>
                      <td className="px-6 py-4 text-center text-gray-500">300€/año</td>
                      <td className="px-6 py-4 text-center text-gray-500">200€/año</td>
                      <td className="px-6 py-4 text-center text-gray-500">500€/año</td>
                      <td className="px-6 py-4 text-center text-gray-500">2.000-4.000€</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 font-medium text-gray-900">Molestias</td>
                      <td className="px-6 py-4 text-center text-blue-600 font-semibold">Mínimas</td>
                      <td className="px-6 py-4 text-center text-gray-500">Ninguna</td>
                      <td className="px-6 py-4 text-center text-gray-500">Moderada</td>
                      <td className="px-6 py-4 text-center text-gray-500">Intensa</td>
                      <td className="px-6 py-4 text-center text-gray-500">Moderada</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 font-medium text-gray-900">Comodidad</td>
                      <td className="px-6 py-4 text-center text-blue-600 font-semibold">En casa</td>
                      <td className="px-6 py-4 text-center text-gray-500">En casa</td>
                      <td className="px-6 py-4 text-center text-gray-500">En casa</td>
                      <td className="px-6 py-4 text-center text-gray-500">En casa</td>
                      <td className="px-6 py-4 text-center text-gray-500">Cita previa</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 font-medium text-gray-900">Tiempo por sesión</td>
                      <td className="px-6 py-4 text-center text-blue-600 font-semibold">5-10 min</td>
                      <td className="px-6 py-4 text-center text-gray-500">5-10 min</td>
                      <td className="px-6 py-4 text-center text-gray-500">30-45 min</td>
                      <td className="px-6 py-4 text-center text-gray-500">45-60 min</td>
                      <td className="px-6 py-4 text-center text-gray-500">60-90 min</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Safety and Precautions */}
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-green-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-green-800 mb-6 flex items-center">
                  ✅ Seguridad y eficacia
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <span className="text-green-600 mt-1">✓</span>
                    <span className="text-green-700"><strong>Tecnología contrastada:</strong> Utilizada en centros médicos desde hace más de 20 años</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-green-600 mt-1">✓</span>
                    <span className="text-green-700"><strong>Resultados científicos:</strong> 85-95% de reducción duradera del vello</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-green-600 mt-1">✓</span>
                    <span className="text-green-700"><strong>Seguridad óptima:</strong> Sensores de piel integrados</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-green-600 mt-1">✓</span>
                    <span className="text-green-700"><strong>Certificaciones:</strong> Certificado CE médico y FDA</span>
                  </li>
                </ul>
              </div>

              <div className="bg-amber-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-amber-800 mb-6 flex items-center">
                  ⚠️ Precauciones de uso
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <span className="text-amber-600 mt-1">!</span>
                    <span className="text-amber-700"><strong>Tipos de piel:</strong> Eficaz en pieles claras a medias (fototipos I-IV)</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-amber-600 mt-1">!</span>
                    <span className="text-amber-700"><strong>Color del vello:</strong> Más eficaz sobre vello oscuro</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-amber-600 mt-1">!</span>
                    <span className="text-amber-700"><strong>Zonas sensibles:</strong> Utilizar los ajustes de nivel de intensidad adecuados</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-amber-600 mt-1">!</span>
                    <span className="text-amber-700"><strong>Protección ocular:</strong> Usar siempre las gafas incluidas</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Related Guides Section */}
        <section className="py-16 bg-white border-t-2 border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                📚 Nuestras otras guías de belleza y bienestar
              </h2>
              <p className="text-lg text-gray-600">
                Descubre nuestras comparativas para completar tu rutina de belleza
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Hidropulsadores Guide */}
              <Link
                href="/comparativa-hidropulsadores-dentales-2027"
                className="group bg-blue-50 rounded-2xl p-6 transition-all duration-300 border-2 border-blue-100 hover:border-blue-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center text-3xl">
                    🦷
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      Mejores Hidropulsadores Dentales 2027
                    </h3>
                    <p className="text-gray-600 mb-3 text-sm">
                      Completa tu rutina de belleza con nuestra guía completa sobre hidropulsadores dentales. Higiene bucodental óptima desde 49€.
                    </p>
                    <div className="flex items-center text-blue-600 font-medium text-sm">
                      <span>Ver la guía completa</span>
                      <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
                    </div>
                  </div>
                </div>
              </Link>

              {/* Black Friday Guide */}
              <Link
                href="/black-friday-2027"
                className="group bg-yellow-50 rounded-2xl p-6 transition-all duration-300 border-2 border-yellow-200 hover:border-yellow-400"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-16 h-16 bg-yellow-500 rounded-xl flex items-center justify-center text-3xl">
                    🏷️
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-yellow-600 transition-colors">
                      Black Friday 2027: Mejores Ofertas
                    </h3>
                    <p className="text-gray-600 mb-3 text-sm">
                      Descuentos por tiempo limitado en depiladoras IPL e hidropulsadores dentales. Las mejores ofertas del año.
                    </p>
                    <div className="flex items-center text-yellow-600 font-medium text-sm">
                      <span>Ver las ofertas</span>
                      <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
                    </div>
                  </div>
                </div>
              </Link>

              {/* Return to Homepage */}
              <Link
                href="/"
                className="group bg-gray-50 rounded-2xl p-6 transition-all duration-300 border-2 border-gray-200 hover:border-green-300 md:col-span-2"
              >
                <div className="flex items-center justify-center space-x-4">
                  <div className="flex-shrink-0 w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center text-3xl">
                    🏠
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-green-600 transition-colors">
                      Todas nuestras guías de belleza y bienestar
                    </h3>
                    <div className="flex items-center justify-center text-green-600 font-medium text-sm">
                      <span>Volver al inicio</span>
                      <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-16 bg-green-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Nuestra Recomendación Final
              </h2>
              <p className="text-xl text-gray-700 mb-6">
                Tras pruebas exhaustivas, el <strong>lumeor Pulse Pro II</strong> sigue siendo nuestra elección #1 indiscutible
                para una depilación doméstica eficaz, segura y asequible.
              </p>

              <div className="bg-green-50 rounded-xl p-6 mb-6">
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold text-green-600 mb-2">79€</div>
                    <div className="text-sm text-gray-600">Precio excepcional<br/>(-44% actualmente)</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-green-600 mb-2">4,8/5</div>
                    <div className="text-sm text-gray-600">Valoración usuarios<br/>(+3.900 opiniones verificadas)</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-green-600 mb-2">8 sem</div>
                    <div className="text-sm text-gray-600">Resultados visibles<br/>(más rápido que la competencia)</div>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-gray-600 text-sm mb-4">
                  ✅ Pantalla LCD inteligente • ✅ 990K destellos • ✅ Tecnología clínica • ✅ Envío gratuito
                </p>
              </div>

              <a
                href={decoratedlumeorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-10 rounded-full text-xl transition-all duration-300 shadow-sm hover:shadow-md transform hover:scale-105"
                onClick={() => {
                  if (typeof window !== 'undefined' && window.gtag) {
                    window.gtag('event', 'click', {
                      event_category: 'final_cta',
                      event_label: 'lumeor_bottom_page',
                      transport_type: 'beacon'
                    });
                  }
                }}
              >
                Ver el Pulse Pro II en el Sitio Oficial →
              </a>

              <p className="text-xs text-gray-500 mt-4">
                🔒 Pago seguro • 📦 Envío en 24h • 🎯 Garantía de satisfacción
              </p>
            </div>
          </div>
        </section>

      </article>
    </main>
  );
}
