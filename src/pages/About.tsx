import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="pt-20">
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68624d5517?auto=format&fit=crop&q=80&w=1920" 
            alt="About Royalty Elevated" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        <div className="relative z-10 text-center max-w-4xl px-6">
          <h1 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tight mb-8">Our Heritage</h1>
          <p className="text-gold text-sm font-bold uppercase tracking-[0.5em]">The Story of Royalty Elevated</p>
        </div>
      </section>

      <section className="py-32 px-6 max-w-4xl mx-auto">
        <div className="prose prose-invert max-w-none text-white/70 leading-loose space-y-12 text-lg">
          <p className="first-letter:text-7xl first-letter:font-display first-letter:text-gold first-letter:mr-4 first-letter:float-left">
            Founded in Lagos in 2024, ROYALTY ELEVATED was born from a vision to redefine the Nigerian fashion landscape. We believe that fashion is more than just fabric—it is a statement of identity, a declaration of intent, and the crown we wear while navigating our modern empires.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 py-12">
            <div className="space-y-6">
              <h3 className="text-gold font-display text-2xl font-bold uppercase italic underline underline-offset-8">Confidence</h3>
              <p className="text-sm tracking-wide">Every piece we create is designed to empower the wearer. We build the silhouettes that mirror your inner strength and ambition.</p>
            </div>
            <div className="space-y-6">
              <h3 className="text-gold font-display text-2xl font-bold uppercase italic underline underline-offset-8">Excellence</h3>
              <p className="text-sm tracking-wide">From the choice of premium cotton to the hand-finished golden embroidery, we accept nothing less than royal standards in our craftsmanship.</p>
            </div>
          </div>

          <p>
            Our brand appeals to the young adults who are carving their paths in Nigeria and across the globe. We merge the grit of street-culture with the elegance of high-fashion, creating a unique aesthetic we call "Street-Fashion Sophistication."
          </p>

          <blockquote className="border-l-4 border-gold pl-12 py-8 my-20">
            <p className="text-3xl font-display italic text-white leading-relaxed">
              "To be Elevated is not a status of wealth, but a state of mind. It is the refusal to sit low when you were born for the throne."
            </p>
          </blockquote>
          
          <p className="text-center font-bold uppercase tracking-widest text-xs text-white/40 pt-12">
            Wear Your Crown. Live Elevated.
          </p>
        </div>
      </section>
    </div>
  );
}
