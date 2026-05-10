import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Instagram } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const featured = PRODUCTS.slice(0, 3);
  const newArrivals = PRODUCTS.filter(p => p.category === 'New Arrivals').concat(PRODUCTS.slice(4, 6));

  const testimonials = [
    { name: "Chidi O.", text: "The quality of the 'Royalty Crown Hoodie' is unmatched. Truly feels like luxury.", rating: 5 },
    { name: "Amaka E.", text: "Finally, a Nigerian brand that understands international street-fashion standards.", rating: 5 },
    { name: "Tunde W.", text: "Wearing Royalty Elevated makes me feel exactly that—Elevated. 10/10.", rating: 5 },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68624d5517?auto=format&fit=crop&q=80&w=1920" 
            alt="Luxury Street Fashion" 
            className="w-full h-full object-cover scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        
        <div className="relative z-10 text-center max-w-4xl px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gold text-xs font-bold uppercase tracking-[0.5em] mb-6"
          >
            Since 2024
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-8xl font-display font-bold tracking-tight mb-8 leading-tight"
          >
            Wear Your Crown.<br />Live <span className="italic text-gold">Elevated.</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col md:flex-row items-center justify-center gap-6"
          >
            <Link to="/shop" className="bg-white text-black px-12 py-5 text-xs font-bold uppercase tracking-widest hover:bg-gold transition-all duration-300 rounded-sm">
              Discover Collection
            </Link>
            <Link to="/about" className="border border-white underline-offset-8 hover:text-gold transition-colors text-xs font-bold uppercase tracking-widest px-12 py-5">
              Our Story
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Category Showcases */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Men's Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative h-[600px] overflow-hidden group rounded-sm"
          >
            <img 
              src="https://images.unsplash.com/photo-1488161628813-fa4466f658b3?auto=format&fit=crop&q=80&w=1000" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              alt="Men's Fashion"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
              <h3 className="text-4xl font-display font-bold uppercase tracking-tight mb-6">The Men's Palace</h3>
              <p className="text-white/70 text-sm font-medium mb-10 max-w-xs uppercase tracking-widest leading-relaxed">Tailored for the modern monarch. Strength meeting elegance.</p>
              <Link 
                to="/shop?category=Men" 
                className="bg-white text-black px-10 py-4 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-gold transition-colors"
              >
                Check out the men's section
              </Link>
            </div>
          </motion.div>

          {/* Women's Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative h-[600px] overflow-hidden group rounded-sm"
          >
            <img 
              src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=80&w=1000" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              alt="Women's Fashion"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
              <h3 className="text-4xl font-display font-bold uppercase tracking-tight mb-6">The Ladies' Empire</h3>
              <p className="text-white/70 text-sm font-medium mb-10 max-w-xs uppercase tracking-widest leading-relaxed">Grace redefined. Pieces built for the sovereign woman.</p>
              <Link 
                to="/shop?category=Women" 
                className="bg-white text-black px-10 py-4 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-gold transition-colors"
              >
                Check out the ladies' section
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Footwear Section (Full Width) */}
        <div className="max-w-7xl mx-auto px-6 mt-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="relative h-[500px] overflow-hidden group rounded-sm"
          >
            <img 
              src="https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=1500" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              alt="Footwear Collection"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-500" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
              <h3 className="text-5xl font-display font-bold uppercase tracking-tight mb-4 text-gold">Sole Mastery</h3>
              <p className="text-white text-sm font-bold uppercase tracking-[0.5em] mb-10">Sneakers • Shoes • Trackers</p>
              <Link 
                to="/shop?category=Footwear" 
                className="bg-gold text-black px-12 py-5 text-xs font-bold uppercase tracking-widest hover:bg-white transition-all duration-300"
              >
                Check out footprints of royalty
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-display font-bold mb-4 tracking-tight uppercase">Featured Collections</h2>
            <p className="text-white/40 max-w-md uppercase text-[10px] tracking-widest font-bold">Curated selections of our most iconic pieces.</p>
          </div>
          <Link to="/shop" className="mt-8 md:mt-0 group flex items-center text-xs font-bold uppercase tracking-widest text-gold">
            View All <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={16} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {featured.map((product) => (
            <div key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* Brand Statement Banner */}
      <section className="py-40 bg-zinc-950 border-y border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-white/20 text-xs font-bold uppercase tracking-[1em] mb-12"
          >
            Royalty Elevated
          </motion.p>
          <h2 className="text-3xl md:text-5xl font-display font-medium leading-relaxed max-w-5xl mx-auto italic">
            "We don't just sell clothes, we provide the armor for those building their own <span className="text-gold not-italic font-bold">empires</span>."
          </h2>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-gold mb-4">Latest Releases</h2>
          <h3 className="text-4xl font-display font-bold uppercase">New Arrivals</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-16">
          {newArrivals.slice(0, 4).map((product) => (
            <div key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* Instagram Feed Section (Placeholder for aesthetic) */}
      <section className="py-24 border-t border-white/5 overflow-hidden">
        <div className="px-6 mb-12 flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-gold mb-2">On the gram</h2>
            <p className="text-2xl font-display font-medium italic">@royaltyelevated</p>
          </div>
          <a 
            href="https://www.instagram.com/julianahgift488" 
            target="_blank"
            rel="noopener noreferrer"
            className="bg-zinc-900 border border-white/20 px-8 py-3 text-[10px] uppercase tracking-widest font-bold hover:bg-gold hover:text-black transition-all flex items-center gap-2"
          >
            <Instagram size={14} />
            <span>Follow Our Journey</span>
          </a>
        </div>
        <div className="flex space-x-4 animate-marquee hover:pause whitespace-nowrap">
          {[
            'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1576905341939-402d24277560?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1610384072758-3844f9aea33a?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1542272230-7f3936453bb2?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1614031679232-0dae775a7322?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=600'
          ].map((url, i) => (
            <div key={i} className="inline-block w-72 aspect-square bg-zinc-900 border border-white/10 overflow-hidden group">
               <img 
                 src={url} 
                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-60 group-hover:opacity-100" 
                 alt="Instagram feed"
                 referrerPolicy="no-referrer"
               />
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {testimonials.map((t, i) => (
              <div key={i} className="p-8 border border-white/5 bg-zinc-950/50 rounded-sm">
                <div className="flex mb-6">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} className="fill-gold text-gold mr-1" />)}
                </div>
                <p className="text-sm leading-relaxed mb-6 font-medium text-white/80">"{t.text}"</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">— {t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
