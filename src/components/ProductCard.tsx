import { motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-white/5 border border-white/10 rounded-sm mb-4">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/80 to-transparent">
          <button className="w-full bg-white text-black py-4 text-xs font-bold uppercase tracking-widest hover:bg-gold transition-colors flex items-center justify-center space-x-2">
            <Plus size={16} />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
      <div>
        <h3 className="text-sm tracking-widest font-bold uppercase mb-1">{product.name}</h3>
        <p className="text-[10px] text-white/40 uppercase tracking-[0.2em]">{product.category}</p>
      </div>
    </motion.div>
  );
}
