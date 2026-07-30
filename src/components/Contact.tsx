import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Clock, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useBaserow } from '../context/BaserowContext';

export default function Contact() {
  const { config, submitLead, sections } = useBaserow();
  
  const [nombre, setNombre] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [message, setMessage] = useState('');
  const [marketing, setMarketing] = useState(true);

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  // Listen for autofill events from the Property Finder
  useEffect(() => {
    const handleAutofill = (e: Event) => {
      const customEvent = e as CustomEvent<{ message: string }>;
      if (customEvent.detail && customEvent.detail.message) {
        setMessage(customEvent.detail.message);
      }
    };
    window.addEventListener('autofillContactForm', handleAutofill);
    return () => window.removeEventListener('autofillContactForm', handleAutofill);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre || !apellidos || !email) return;

    setStatus('loading');
    try {
      const success = await submitLead({
        Nombre: nombre,
        Apellidos: apellidos,
        Teléfono: telefono,
        Email: email,
        "Acepta Marketing": marketing
      });

      if (success) {
        setStatus('success');
        // Clear fields
        setNombre('');
        setApellidos('');
        setEmail('');
        setTelefono('');
        setMarketing(true);
        // Leave message for a moment, then clear
        setTimeout(() => setMessage(''), 3000);
      } else {
        // Fallback or api token error
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  // Contact details from configuration
  const phoneText = config.Teléfono || "+34 900 123 456";
  const emailText = config.Email || "contacto@lumavillasuluwatu.com";
  
  // Format section header
  const contactSection = sections?.propiedad;
  const title = contactSection?.title || "MÁS INFORMACIÓN";
  const subtitle = contactSection?.subtitle || "¿Estás interesado?";
  const paragraph = contactSection?.p1 || "Déjanos tus datos y nos pondremos en contacto contigo lo antes posible.";

  return (
    <section id="contacto" className="relative py-32 overflow-hidden scroll-mt-20">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80")',
        }}
      >
        <div className="absolute inset-0 bg-black/75 backdrop-blur-[6px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <span className="text-gold font-heading text-sm font-semibold tracking-widest uppercase block mb-3">
            {subtitle}
          </span>
          <h2 className="text-white font-heading text-5xl md:text-6xl font-bold uppercase tracking-tight mb-6">
            {title}
          </h2>
          <p className="text-white/70 text-base md:text-lg font-light max-w-xl mx-auto leading-relaxed">
            {paragraph}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Left Side: Contact Info (4 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center text-white space-y-10">
            <h3 className="font-heading text-2xl font-bold uppercase tracking-wider border-b border-white/10 pb-4">
              Oficina de Ventas
            </h3>
            
            {config["Dirección Oficina"] && (
              <div className="flex items-start gap-4">
                <MapPin size={22} className="text-gold mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Dirección</p>
                  <p className="font-heading text-lg font-medium">{config["Dirección Oficina"]}</p>
                  <p className="text-white/80 text-sm">{config["CP Oficina"]} {config["Ciudad Oficina"]}</p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10">
              <div className="flex items-start gap-4">
                <Phone size={22} className="text-gold mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Teléfono</p>
                  <a href={`tel:${phoneText.replace(/\s+/g, '')}`} className="font-heading text-lg font-bold hover:text-gold transition-colors block">
                    {phoneText}
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Mail size={22} className="text-gold mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Email</p>
                  <a href={`mailto:${emailText}`} className="font-heading text-lg font-bold hover:text-gold transition-colors block break-all text-sm sm:text-base">
                    {emailText}
                  </a>
                </div>
              </div>
            </div>

            {config["Horario L-V"] && (
              <div className="flex items-start gap-4 border-t border-white/10 pt-8">
                <Clock size={22} className="text-gold mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white/60 text-xs uppercase tracking-wider mb-2">Horario de Atención</p>
                  <ul className="text-sm font-light space-y-1.5 text-white/85">
                    <li className="flex justify-between gap-6"><span>Lunes a Viernes:</span> <strong className="font-medium text-white">{config["Horario L-V"]}</strong></li>
                    {config["Horario Sábado"] && <li className="flex justify-between gap-6"><span>Sábado:</span> <strong className="font-medium text-white">{config["Horario Sábado"]}</strong></li>}
                    {config["Horario Domingo"] && <li className="flex justify-between gap-6"><span>Domingo:</span> <strong className="font-medium text-white">{config["Horario Domingo"]}</strong></li>}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Right Side: Form (7 Cols) */}
          <div className="lg:col-span-7 bg-white/5 border border-white/10 p-8 md:p-12 rounded-sm backdrop-blur-sm shadow-2xl">
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center text-center py-12 space-y-6">
                <CheckCircle2 size={64} className="text-gold animate-bounce" />
                <h3 className="font-heading text-2xl font-bold text-white uppercase tracking-wider">¡Solicitud Enviada!</h3>
                <p className="text-white/80 max-w-md font-light leading-relaxed">
                  Gracias por tu interés. Un asesor comercial se pondrá en contacto contigo lo antes posible para facilitarte toda la documentación.
                </p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-4 border border-gold hover:bg-gold text-white font-medium text-xs tracking-widest uppercase px-8 py-3 transition-all duration-300"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {status === 'error' && (
                  <div className="bg-red-500/10 border border-red-500/30 p-4 text-red-200 text-sm flex items-center gap-3 rounded-sm">
                    <AlertCircle size={20} className="flex-shrink-0" />
                    <span>Ha ocurrido un error al guardar tu contacto en la base de datos. Por favor, vuelve a intentarlo.</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-white/70 text-xs font-semibold uppercase tracking-wider">Nombre *</label>
                    <input 
                      type="text" 
                      placeholder="Tu nombre" 
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      className="w-full bg-white px-6 py-4 text-dark focus:outline-none focus:ring-2 focus:ring-gold rounded-sm border-0 placeholder:text-gray-400"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-white/70 text-xs font-semibold uppercase tracking-wider">Apellidos *</label>
                    <input 
                      type="text" 
                      placeholder="Tus apellidos" 
                      value={apellidos}
                      onChange={(e) => setApellidos(e.target.value)}
                      className="w-full bg-white px-6 py-4 text-dark focus:outline-none focus:ring-2 focus:ring-gold rounded-sm border-0 placeholder:text-gray-400"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-white/70 text-xs font-semibold uppercase tracking-wider">Email *</label>
                    <input 
                      type="email" 
                      placeholder="ejemplo@email.com" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white px-6 py-4 text-dark focus:outline-none focus:ring-2 focus:ring-gold rounded-sm border-0 placeholder:text-gray-400"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-white/70 text-xs font-semibold uppercase tracking-wider">Teléfono</label>
                    <input 
                      type="tel" 
                      placeholder="Número de contacto" 
                      value={telefono}
                      onChange={(e) => setTelefono(e.target.value)}
                      className="w-full bg-white px-6 py-4 text-dark focus:outline-none focus:ring-2 focus:ring-gold rounded-sm border-0 placeholder:text-gray-400"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-white/70 text-xs font-semibold uppercase tracking-wider">Mensaje / Comentarios</label>
                  <textarea 
                    placeholder="Cuéntanos en qué podemos ayudarte..." 
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-white px-6 py-4 text-dark focus:outline-none focus:ring-2 focus:ring-gold resize-none rounded-sm border-0 placeholder:text-gray-400"
                  ></textarea>
                </div>

                {/* Consent checkbox */}
                <div className="flex items-start gap-3 py-2 select-none">
                  <input 
                    type="checkbox" 
                    id="marketing-check"
                    checked={marketing}
                    onChange={(e) => setMarketing(e.target.checked)}
                    className="mt-1 h-4.5 w-4.5 accent-gold border-gray-300 rounded cursor-pointer"
                  />
                  <label htmlFor="marketing-check" className="text-white/70 text-xs leading-relaxed cursor-pointer font-light">
                    Acepto recibir información sobre la promoción y ofertas comerciales relacionadas de acuerdo con la política de privacidad.
                  </label>
                </div>
                
                <button 
                  type="submit" 
                  disabled={status === 'loading'}
                  className="bg-gold hover:bg-gold/90 disabled:bg-gold/50 text-white px-12 py-4 font-semibold tracking-widest uppercase transition-all duration-300 w-full sm:w-auto rounded-sm cursor-pointer flex items-center justify-center gap-3 hover:scale-105"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Enviando...</span>
                    </>
                  ) : (
                    <span>Enviar Solicitud</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
