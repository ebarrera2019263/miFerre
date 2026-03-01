import React, { useEffect } from 'react';
import "preline";
import { Wrench, Hammer, PaintBucket, Phone, Mail, MapPin, Facebook, Instagram, MessageCircle } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon in react-leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Configuración de WhatsApp
const WHATSAPP_NUMBER = "50237662818"; // Cambia este número por el oficial cuando lo tengas
const WHATSAPP_API_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

function App() {
  useEffect(() => {
    // Initialize preline components
    if (window.HSStaticMethods) {
      window.HSStaticMethods.autoInit();
    }
  }, []);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const nombre = formData.get('hs-firstname-contacts-1') || '';
    const apellidos = formData.get('hs-lastname-contacts-1') || '';
    const mensaje = formData.get('hs-about-contacts-1') || '';
    
    const text = `Hola Mi Ferre, soy ${nombre} ${apellidos}. ${mensaje}`;
    window.open(`${WHATSAPP_API_URL}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Navbar */}
      <header className="flex flex-wrap sm:justify-start sm:flex-nowrap z-50 w-full bg-white border-b border-gray-200 text-sm py-3 sm:py-0">
        <nav className="relative max-w-[85rem] w-full mx-auto px-4 sm:flex sm:items-center sm:justify-between sm:px-6 lg:px-8" aria-label="Global">
          <div className="flex items-center justify-between">
            <a className="flex-none text-xl font-semibold flex items-center gap-2" href="#" aria-label="Mi Ferre">
              <img src="/Imagen generada de Gemini.png" alt="Mi Ferre Logo" className="h-10 w-10 object-contain rounded-md" />
              <span className="text-primary font-bold text-2xl tracking-tight">Mi Ferre</span>
            </a>
            <div className="sm:hidden">
              <button type="button" className="hs-collapse-toggle size-9 flex justify-center items-center text-sm font-semibold rounded-lg border border-gray-200 text-gray-800 hover:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none" data-hs-collapse="#navbar-collapse-with-animation" aria-controls="navbar-collapse-with-animation" aria-label="Toggle navigation">
                <svg className="hs-collapse-open:hidden flex-shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" x2="21" y1="6" y2="6"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="21" y1="18" y2="18"/></svg>
                <svg className="hs-collapse-open:block hidden flex-shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </button>
            </div>
          </div>
          <div id="navbar-collapse-with-animation" className="hs-collapse hidden overflow-hidden transition-all duration-300 basis-full grow sm:block">
            <div className="flex flex-col gap-y-4 gap-x-0 mt-5 sm:flex-row sm:items-center sm:justify-end sm:gap-y-0 sm:gap-x-7 sm:mt-0 sm:ps-7">
              <a className="font-medium text-primary sm:py-6" href="#" aria-current="page">Inicio</a>
              <a className="font-medium text-gray-500 hover:text-gray-400 sm:py-6" href="#productos">Productos</a>
              <a className="font-medium text-gray-500 hover:text-gray-400 sm:py-6" href="#nosotros">Nosotros</a>
              <a className="font-medium text-gray-500 hover:text-gray-400 sm:py-6" href="#contacto">Contacto</a>

              <a className="flex items-center gap-x-2 font-medium text-gray-500 hover:text-primary sm:border-s sm:border-gray-300 sm:my-6 sm:ps-6" href="https://www.facebook.com/share/1C7GznKdSi/" target="_blank" rel="noopener noreferrer">
                <Facebook className="w-5 h-5" />
                <span className="sm:hidden">Facebook</span>
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("/fondo-1.jpg")' }}>
        {/* Overlay to make text readable */}
        <div className="absolute inset-0 bg-white/85"></div>
        
        <div className="relative max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
          <div className="flex justify-center">
            <a className="inline-flex items-center gap-x-2 bg-white border border-gray-200 text-sm text-gray-800 p-1 ps-3 rounded-full transition hover:border-gray-300" href="#productos">
              Explora nuestro catálogo
              <span className="py-1.5 px-2.5 inline-flex justify-center items-center gap-x-2 rounded-full bg-gray-200 text-gray-600 font-semibold text-sm">
                <svg className="flex-shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              </span>
            </a>
          </div>

          <div className="mt-5 max-w-2xl text-center mx-auto">
            <h1 className="block font-bold text-gray-800 text-4xl md:text-5xl lg:text-6xl">
              Todo lo que necesitas para tu <span className="text-primary">construcción y hogar</span>
            </h1>
          </div>

          <div className="mt-5 max-w-3xl text-center mx-auto">
            <p className="text-lg text-gray-600">
              En Mi Ferre, te ofrecemos las mejores herramientas, materiales y asesoría para que tus proyectos se hagan realidad. Calidad y buenos precios a tu alcance.
            </p>
          </div>

          <div className="mt-8 gap-3 flex justify-center">
            <a className="inline-flex justify-center items-center gap-x-3 text-center bg-primary hover:bg-orange-600 border border-transparent text-white text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-white transition py-3 px-4" href={`${WHATSAPP_API_URL}?text=Hola,%20me%20gustaría%20solicitar%20una%20cotización.`} target="_blank" rel="noopener noreferrer">
              Cotiza por WhatsApp
              <FaWhatsapp className="flex-shrink-0 size-5" />
            </a>
            <a className="inline-flex justify-center items-center gap-x-3 text-center bg-white border border-gray-200 text-gray-800 text-sm font-medium rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-200 focus:ring-offset-2 focus:ring-offset-white transition py-3 px-4" href="https://www.facebook.com/share/1C7GznKdSi/" target="_blank" rel="noopener noreferrer">
              Visítanos en Facebook
            </a>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="productos" className="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
        <div className="mx-auto max-w-2xl mb-8 lg:mb-14 text-center">
          <h2 className="text-3xl lg:text-4xl text-gray-800 font-bold">
            Nuestros Productos
          </h2>
          <p className="mt-3 text-gray-500">
            Encuentra una amplia variedad de artículos para cada necesidad.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="group flex flex-col h-full bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden hover:shadow-lg transition">
            <div className="aspect-w-16 aspect-h-11">
              <img className="w-full object-cover rounded-t-xl" src="/producto-1.jpg" alt="Sanitario One Piece" />
            </div>
            <div className="p-4 md:p-6">
              <span className="block mb-1 text-xs font-semibold uppercase text-primary">Oferta Especial</span>
              <h3 className="text-xl font-semibold text-gray-800">
                Sanitario One Piece
              </h3>
              <p className="mt-3 text-gray-500">
                Combo de sanitario con mueble de lavamanos BAS. Varios colores disponibles en los muebles.
              </p>
              <p className="mt-3 text-2xl font-bold text-primary">
                Q1,699
              </p>
            </div>
            <div className="mt-auto flex border-t border-gray-200 divide-x divide-gray-200">
              <a className="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-b-xl bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 transition disabled:opacity-50 disabled:pointer-events-none" href={`${WHATSAPP_API_URL}?text=Hola,%20me%20interesa%20el%20Sanitario%20One%20Piece%20de%20Q1,699`} target="_blank" rel="noopener noreferrer">
                Comprar por WhatsApp
                <FaWhatsapp className="size-4" />
              </a>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group flex flex-col h-full bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden hover:shadow-lg transition">
            <div className="aspect-w-16 aspect-h-11">
              <img className="w-full object-cover rounded-t-xl" src="/producto-2.jpg" alt="Combo Bologna" />
            </div>
            <div className="p-4 md:p-6">
              <span className="block mb-1 text-xs font-semibold uppercase text-primary">Baños</span>
              <h3 className="text-xl font-semibold text-gray-800">
                Combo Bologna
              </h3>
              <p className="mt-3 text-gray-500">
                Sanitario con mueble de lavamanos BAS. Excelente diseño para renovar tu baño.
              </p>
              <p className="mt-3 text-2xl font-bold text-primary">
                Q1,299
              </p>
            </div>
            <div className="mt-auto flex border-t border-gray-200 divide-x divide-gray-200">
              <a className="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-b-xl bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 transition disabled:opacity-50 disabled:pointer-events-none" href={`${WHATSAPP_API_URL}?text=Hola,%20me%20interesa%20el%20Combo%20Bologna%20de%20Q1,299`} target="_blank" rel="noopener noreferrer">
                Comprar por WhatsApp
                <FaWhatsapp className="size-4" />
              </a>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group flex flex-col h-full bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden hover:shadow-lg transition">
            <div className="aspect-w-16 aspect-h-11">
              <img className="w-full object-cover rounded-t-xl" src="/producto-3.jpg" alt="Combo Push" />
            </div>
            <div className="p-4 md:p-6">
              <span className="block mb-1 text-xs font-semibold uppercase text-primary">Combos</span>
              <h3 className="text-xl font-semibold text-gray-800">
                Combo Push
              </h3>
              <p className="mt-3 text-gray-500">
                Sanitario con mueble de lavamanos BAS y sistema push. Diferentes colores a elegir.
              </p>
              <p className="mt-3 text-2xl font-bold text-primary">
                Q1,449
              </p>
            </div>
            <div className="mt-auto flex border-t border-gray-200 divide-x divide-gray-200">
              <a className="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-b-xl bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 transition disabled:opacity-50 disabled:pointer-events-none" href={`${WHATSAPP_API_URL}?text=Hola,%20me%20interesa%20el%20Combo%20Push%20de%20Q1,449`} target="_blank" rel="noopener noreferrer">
                Comprar por WhatsApp
                <FaWhatsapp className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div id="nosotros" className="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="lg:w-3/4">
            <h2 className="text-3xl text-gray-800 font-bold lg:text-4xl">
              ¿Por qué elegir Mi Ferre?
            </h2>
            <p className="mt-3 text-gray-800">
              Nos dedicamos a ofrecerte no solo productos, sino soluciones integrales para tus proyectos de construcción y remodelación.
            </p>
            <p className="mt-5">
              <a className="inline-flex items-center gap-x-1 font-medium text-primary hover:text-orange-600" href="#contacto">
                Contáctanos para saber más
                <svg className="flex-shrink-0 size-4 transition ease-in-out group-hover:translate-x-1" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              </a>
            </p>
          </div>

          <div className="space-y-6 lg:space-y-10">
            <div className="flex">
              <span className="flex-shrink-0 inline-flex justify-center items-center size-[46px] rounded-full border border-gray-200 bg-white text-gray-800 shadow-sm mx-auto">
                <svg className="flex-shrink-0 size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
              </span>
              <div className="ms-5 sm:ms-8">
                <h3 className="text-base sm:text-lg font-semibold text-gray-800">
                  Calidad Garantizada
                </h3>
                <p className="mt-1 text-gray-600">
                  Trabajamos con las mejores marcas del mercado para asegurar la durabilidad de tus obras.
                </p>
              </div>
            </div>

            <div className="flex">
              <span className="flex-shrink-0 inline-flex justify-center items-center size-[46px] rounded-full border border-gray-200 bg-white text-gray-800 shadow-sm mx-auto">
                <svg className="flex-shrink-0 size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </span>
              <div className="ms-5 sm:ms-8">
                <h3 className="text-base sm:text-lg font-semibold text-gray-800">
                  Precios Competitivos
                </h3>
                <p className="mt-1 text-gray-600">
                  Ofrecemos excelentes precios y cotizaciones a medida para proyectos grandes y pequeños.
                </p>
              </div>
            </div>

            <div className="flex">
              <span className="flex-shrink-0 inline-flex justify-center items-center size-[46px] rounded-full border border-gray-200 bg-white text-gray-800 shadow-sm mx-auto">
                <MapPin className="flex-shrink-0 size-5" />
              </span>
              <div className="ms-5 sm:ms-8">
                <h3 className="text-base sm:text-lg font-semibold text-gray-800">
                  Servicio a Domicilio
                </h3>
                <p className="mt-1 text-gray-600">
                  Llevamos tus materiales pesados directamente a tu obra o domicilio para tu comodidad.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contacto" className="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto bg-gray-50">
        <div className="max-w-2xl lg:max-w-5xl mx-auto">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 sm:text-4xl">
              Contáctanos
            </h2>
            <p className="mt-1 text-gray-600">
              ¿Tienes dudas o necesitas una cotización? Estamos para ayudarte.
            </p>
          </div>

          <div className="mt-12 grid items-center lg:grid-cols-2 gap-6 lg:gap-16">
            <div className="flex flex-col border rounded-xl p-4 sm:p-6 lg:p-8 bg-white shadow-sm">
              <h3 className="mb-8 text-xl font-semibold text-gray-800">
                Envíanos un mensaje
              </h3>

              <form onSubmit={handleContactSubmit}>
                <div className="grid gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="hs-firstname-contacts-1" className="sr-only">Nombre</label>
                      <input type="text" name="hs-firstname-contacts-1" id="hs-firstname-contacts-1" className="py-3 px-4 block w-full border-gray-200 rounded-lg text-sm focus:border-primary focus:ring-primary disabled:opacity-50 disabled:pointer-events-none bg-gray-50 border" placeholder="Nombre" />
                    </div>

                    <div>
                      <label htmlFor="hs-lastname-contacts-1" className="sr-only">Apellidos</label>
                      <input type="text" name="hs-lastname-contacts-1" id="hs-lastname-contacts-1" className="py-3 px-4 block w-full border-gray-200 rounded-lg text-sm focus:border-primary focus:ring-primary disabled:opacity-50 disabled:pointer-events-none bg-gray-50 border" placeholder="Apellidos" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="hs-email-contacts-1" className="sr-only">Email</label>
                    <input type="email" name="hs-email-contacts-1" id="hs-email-contacts-1" autoComplete="email" className="py-3 px-4 block w-full border-gray-200 rounded-lg text-sm focus:border-primary focus:ring-primary disabled:opacity-50 disabled:pointer-events-none bg-gray-50 border" placeholder="Email" />
                  </div>

                  <div>
                    <label htmlFor="hs-phone-number-1" className="sr-only">Teléfono</label>
                    <input type="text" name="hs-phone-number-1" id="hs-phone-number-1" className="py-3 px-4 block w-full border-gray-200 rounded-lg text-sm focus:border-primary focus:ring-primary disabled:opacity-50 disabled:pointer-events-none bg-gray-50 border" placeholder="Teléfono" />
                  </div>

                  <div>
                    <label htmlFor="hs-about-contacts-1" className="sr-only">Mensaje</label>
                    <textarea id="hs-about-contacts-1" name="hs-about-contacts-1" rows="4" className="py-3 px-4 block w-full border-gray-200 rounded-lg text-sm focus:border-primary focus:ring-primary disabled:opacity-50 disabled:pointer-events-none bg-gray-50 border" placeholder="¿En qué podemos ayudarte?"></textarea>
                  </div>
                </div>

                <div className="mt-4 grid">
                  <button type="submit" className="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-lg border border-transparent bg-primary text-white hover:bg-orange-600 disabled:opacity-50 disabled:pointer-events-none">
                    Enviar mensaje
                  </button>
                </div>
              </form>
            </div>

            <div className="divide-y divide-gray-200">
              <div className="flex gap-x-7 py-6">
                <svg className="flex-shrink-0 size-6 mt-1.5 text-gray-800" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
                <div className="grow">
                  <h3 className="font-semibold text-gray-800">Preguntas Frecuentes</h3>
                  <p className="mt-1 text-sm text-gray-500">Respondemos tus dudas sobre envíos, cotizaciones y métodos de pago.</p>
                  <a className="mt-2 inline-flex items-center gap-x-2 text-sm font-medium text-gray-600 hover:text-gray-800" href="#">
                    Ver FAQ
                    <svg className="flex-shrink-0 size-2.5 transition ease-in-out group-hover:translate-x-1" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                  </a>
                </div>
              </div>

              <div className="flex gap-x-7 py-6">
                <svg className="flex-shrink-0 size-6 mt-1.5 text-gray-800" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/></svg>
                <div className="grow">
                  <h3 className="font-semibold text-gray-800">Redes Sociales</h3>
                  <p className="mt-1 text-sm text-gray-500">Síguenos para enterarte de promociones y nuevos productos.</p>
                  <a className="mt-2 inline-flex items-center gap-x-2 text-sm font-medium text-primary hover:text-orange-600" href="https://www.facebook.com/share/1C7GznKdSi/" target="_blank" rel="noopener noreferrer">
                    Visitar Facebook
                    <svg className="flex-shrink-0 size-2.5 transition ease-in-out group-hover:translate-x-1" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                  </a>
                </div>
              </div>

              <div className="flex gap-x-7 py-6">
                <svg className="flex-shrink-0 size-6 mt-1.5 text-gray-800" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z"/><path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10"/></svg>
                <div className="grow">
                  <h3 className="font-semibold text-gray-800">Contáctanos por Email</h3>
                  <p className="mt-1 text-sm text-gray-500">Si prefieres, escríbenos directamente a nuestro correo.</p>
                  <a className="mt-2 inline-flex items-center gap-x-2 text-sm font-medium text-gray-600 hover:text-gray-800" href="mailto:contacto@miferre.com">
                    contacto@miferre.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 mx-auto">
        <div className="mx-auto max-w-2xl mb-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 sm:text-3xl">
            Nuestra Ubicación
          </h2>
          <p className="mt-1 text-gray-600">
            Visítanos en San José Pinula, Guatemala
          </p>
        </div>
        <div className="w-full h-[400px] rounded-xl overflow-hidden border border-gray-200 shadow-sm z-0 relative">
          <MapContainer center={[14.5456, -90.4131]} zoom={14} scrollWheelZoom={false} className="w-full h-full z-0">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[14.5456, -90.4131]}>
              <Popup>
                <strong>Mi Ferre</strong><br />San José Pinula, Guatemala.
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <a 
        href={`${WHATSAPP_API_URL}?text=Hola,%20me%20gustaría%20obtener%20más%20información.`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#20ba56] transition-transform hover:scale-110 flex items-center justify-center"
        aria-label="Contactar por WhatsApp"
      >
        <FaWhatsapp className="w-8 h-8" />
      </a>

      {/* Footer */}
      <footer className="w-full max-w-[85rem] py-10 px-4 sm:px-6 lg:px-8 mx-auto border-t border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-5">
          <div>
            <a className="flex-none text-xl font-semibold text-gray-800 flex items-center gap-2" href="#" aria-label="Brand">
              <img src="/Imagen generada de Gemini.png" alt="Mi Ferre Logo" className="h-8 w-8 object-contain rounded-md" />
              <span className="text-primary font-bold">Mi Ferre</span>
            </a>
          </div>

          <ul className="text-center">
            <li className="inline-block relative pe-8 last:pe-0 last-of-type:before:hidden before:absolute before:top-1/2 before:end-3 before:-translate-y-1/2 before:content-['/'] before:text-gray-300">
              <a className="inline-flex gap-x-2 text-sm text-gray-500 hover:text-gray-800" href="#">
                Inicio
              </a>
            </li>
            <li className="inline-block relative pe-8 last:pe-0 last-of-type:before:hidden before:absolute before:top-1/2 before:end-3 before:-translate-y-1/2 before:content-['/'] before:text-gray-300">
              <a className="inline-flex gap-x-2 text-sm text-gray-500 hover:text-gray-800" href="#productos">
                Productos
              </a>
            </li>
            <li className="inline-block relative pe-8 last:pe-0 last-of-type:before:hidden before:absolute before:top-1/2 before:end-3 before:-translate-y-1/2 before:content-['/'] before:text-gray-300">
              <a className="inline-flex gap-x-2 text-sm text-gray-500 hover:text-gray-800" href="#contacto">
                Contacto
              </a>
            </li>
          </ul>

          <div className="md:text-end space-x-2">
            <a className="size-8 inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-full border border-transparent text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none" href="https://www.facebook.com/share/1C7GznKdSi/" target="_blank" rel="noopener noreferrer">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
