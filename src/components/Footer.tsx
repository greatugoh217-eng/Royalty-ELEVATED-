import { Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <h3 className="font-display text-2xl font-bold text-gold mb-6 tracking-widest">ROYALTY ELEVATED</h3>
          <p className="text-white/50 text-sm leading-relaxed mb-6">
            Reflecting luxury, confidence, and elevated street-fashion sophistication. Wear Your Crown. Live Elevated.
          </p>
          <div className="flex flex-col space-y-4">
            <a 
              href="https://www.instagram.com/julianahgift488" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group flex items-center space-x-3 text-white/50 hover:text-gold transition-colors"
            >
              <div className="p-2 border border-white/10 rounded-full group-hover:border-gold transition-colors">
                <Instagram size={18} />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest">@royaltyelevated</span>
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-white">Shop</h4>
          <ul className="space-y-4 text-sm text-white/50 font-medium">
            <li><Link to="/shop" className="hover:text-gold transition-colors">Men</Link></li>
            <li><Link to="/shop" className="hover:text-gold transition-colors">Women</Link></li>
            <li><Link to="/shop" className="hover:text-gold transition-colors">Accessories</Link></li>
            <li><Link to="/shop" className="hover:text-gold transition-colors">New Arrivals</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-white">Information</h4>
          <ul className="space-y-4 text-sm text-white/50 font-medium">
            <li><Link to="/about" className="hover:text-gold transition-colors">Our Story</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
            <li><a href="#" className="hover:text-gold transition-colors">Size Guide</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Shipping & Returns</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-white">Newsletter</h4>
          <p className="text-xs text-white/50 mb-4 tracking-wider">Join the Elevated lifestyle for exclusive updates.</p>
          <div className="flex border border-white/10 rounded-sm overflow-hidden">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-transparent px-4 py-2 text-sm w-full outline-none focus:bg-white/5 transition-colors"
            />
            <button className="bg-white text-black px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-gold transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">
        <p>© {new Date().getFullYear()} ROYALTY ELEVATED. All rights reserved.</p>
        <p className="mt-4 md:mt-0">Crafted for Excellence.</p>
      </div>
    </footer>
  );
}
