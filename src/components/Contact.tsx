import React from 'react';

export default function Contact() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80")',
        }}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-white font-heading text-5xl md:text-7xl font-bold uppercase tracking-tight mb-6">
            LET'S STAY<br/>IN TOUCH
          </h2>
          <p className="text-white/80 text-lg md:text-xl font-light max-w-2xl mx-auto">
            We're happy to provide further details or help you take the next step
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-32">
          {/* Left Side: Contact Info */}
          <div className="flex flex-col justify-center text-white">
            <h3 className="font-heading text-3xl font-bold uppercase mb-12">CONTACT</h3>
            
            <div className="mb-8">
              <p className="text-white/70 font-light mb-2">WhatsApp</p>
              <p className="font-heading text-2xl font-bold">+598 9620 2240</p>
            </div>
            
            <div>
              <p className="text-white/70 font-light mb-2">Email</p>
              <p className="font-heading text-2xl font-bold">contact@lumavillasuluwatu.com</p>
            </div>
          </div>

          {/* Right Side: Form */}
          <div>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <input 
                  type="text" 
                  placeholder="First Name *" 
                  className="w-full bg-white px-6 py-4 text-dark focus:outline-none focus:ring-2 focus:ring-gold"
                  required
                />
                <input 
                  type="text" 
                  placeholder="Last Name *" 
                  className="w-full bg-white px-6 py-4 text-dark focus:outline-none focus:ring-2 focus:ring-gold"
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <input 
                  type="email" 
                  placeholder="Email *" 
                  className="w-full bg-white px-6 py-4 text-dark focus:outline-none focus:ring-2 focus:ring-gold"
                  required
                />
                <input 
                  type="tel" 
                  placeholder="Phone" 
                  className="w-full bg-white px-6 py-4 text-dark focus:outline-none focus:ring-2 focus:ring-gold"
                />
              </div>
              <textarea 
                placeholder="Enter Your Message" 
                rows={4}
                className="w-full bg-white px-6 py-4 text-dark focus:outline-none focus:ring-2 focus:ring-gold resize-none"
              ></textarea>
              
              <button 
                type="submit" 
                className="bg-gold hover:bg-gold/90 text-white px-12 py-4 font-medium transition-colors w-full sm:w-auto"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
