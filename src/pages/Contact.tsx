import { Mail, Phone, Instagram, MapPin, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

export default function Contact() {
  const shopLocation = { lat: 6.4654, lng: 3.4064 }; // Example Lagos coordinates

  return (
    <div className="pt-40 pb-32">
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-20">
          <h1 className="text-sm font-bold uppercase tracking-[0.5em] text-gold mb-4">Get In Touch</h1>
          <h2 className="text-4xl md:text-6xl font-display font-bold uppercase">Contact The Palace</h2>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-white/50">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b border-white/20 py-4 outline-none focus:border-gold transition-colors text-sm" placeholder="Your royal name..." />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-white/50">Email Address</label>
                <input type="email" className="w-full bg-transparent border-b border-white/20 py-4 outline-none focus:border-gold transition-colors text-sm" placeholder="email@royalty.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold tracking-widest text-white/50">Your Message</label>
              <textarea rows={5} className="w-full bg-transparent border-b border-white/20 py-4 outline-none focus:border-gold transition-colors text-sm resize-none" placeholder="Tell us how we can elevate your experience..." />
            </div>
            <button className="bg-white text-black px-12 py-5 text-xs font-bold uppercase tracking-widest hover:bg-gold transition-all duration-300 rounded-sm flex items-center space-x-3">
              <Send size={16} />
              <span>Send Message</span>
            </button>

            <div className="pt-12 grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-white/5">
               <div className="flex items-start space-x-6">
                 <Mail className="text-gold mt-1" size={24} />
                 <div>
                   <p className="text-[10px] uppercase font-bold tracking-widest text-white/30 mb-2">Email Us</p>
                   <p className="text-sm font-medium">royaltyelevated979@gmail.com</p>
                 </div>
               </div>
               <div className="flex items-start space-x-6">
                 <Instagram className="text-gold mt-1" size={24} />
                 <div>
                   <p className="text-[10px] uppercase font-bold tracking-widest text-white/30 mb-2">Follow Us</p>
                   <p className="text-sm font-medium">@royaltyelevated</p>
                 </div>
               </div>
            </div>
          </motion.div>

          {/* Location / Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="aspect-video bg-zinc-900 border border-white/10 rounded-sm overflow-hidden relative">
              {hasValidKey ? (
                <Map
                  defaultCenter={shopLocation}
                  defaultZoom={13}
                  mapId="ROYALTY_MAP_ID"
                  className="w-full h-full"
                >
                  <AdvancedMarker position={shopLocation}>
                    <Pin background="#D4AF37" glyphColor="#000" borderColor="#D4AF37" />
                  </AdvancedMarker>
                </Map>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-zinc-950">
                  <MapPin className="text-gold mb-6" size={48} />
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-2">Store Location</h3>
                  <p className="text-xs text-white/40 max-w-xs leading-relaxed">
                    Once you provide your Google Maps API Key in the settings, the interactive map will appear here.
                  </p>
                  <div className="mt-6 text-[10px] uppercase tracking-widest text-gold font-bold">
                    Lagos, Nigeria
                  </div>
                </div>
              )}
            </div>
            
            <div className="p-8 border border-white/5 bg-zinc-950/50 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center space-x-4">
                <Phone className="text-gold" size={24} />
                <span className="text-sm font-medium">+234 916 4425 994</span>
              </div>
              <a 
                href="https://wa.me/2349164425994" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[10px] uppercase font-bold tracking-widest py-3 px-8 border border-white/20 hover:border-gold hover:text-gold transition-all"
              >
                WhatsApp Inquiry
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
