import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PRODUCTS, Product } from '../data/products';
import ProductCard from '../components/ProductCard';
import { motion, AnimatePresence } from 'motion/react';

type Category = 'All' | 'Men' | 'Women' | 'Accessories' | 'New Arrivals' | 'Footwear';

export default function Shop() {
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get('category') as Category;
    if (category && ['All', 'Men', 'Women', 'Accessories', 'New Arrivals', 'Footwear'].includes(category)) {
      setActiveCategory(category);
    }
  }, [location]);

  const categories: Category[] = ['All', 'Men', 'Women', 'Footwear', 'Accessories', 'New Arrivals'];

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="pt-40 pb-32 px-6 max-w-7xl mx-auto">
      <header className="mb-20 text-center">
        <h1 className="text-sm font-bold uppercase tracking-[0.5em] text-gold mb-4">Collection</h1>
        <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight">The Royal Vault</h2>
      </header>

      {/* Categories */}
      <div className="flex flex-wrap justify-center gap-8 mb-20">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`text-[10px] uppercase tracking-[0.3em] font-bold py-2 border-b-2 transition-all duration-300 ${
              activeCategory === cat ? 'border-gold text-gold' : 'border-transparent text-white/40 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-12">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredProducts.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-white/40 uppercase tracking-widest text-xs">No pieces found in this category.</p>
        </div>
      )}
    </div>
  );
}
