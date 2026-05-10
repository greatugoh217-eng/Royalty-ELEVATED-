import { ShoppingBag, ArrowRight, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Cart() {
  // Empty cart logic for demo
  return (
    <div className="pt-40 pb-32 max-w-7xl mx-auto px-6">
      <header className="mb-12 border-b border-white/5 pb-8 flex justify-between items-end">
        <h1 className="text-4xl font-display font-bold uppercase tracking-tight">Your Bag</h1>
        <p className="text-xs font-bold uppercase tracking-widest text-white/40">0 Items in Session</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
        <div className="lg:col-span-2 space-y-12">
          <div className="py-20 text-center border-2 border-dashed border-white/5 rounded-sm">
            <ShoppingBag className="mx-auto text-white/10 mb-6" size={64} />
            <h2 className="text-xl font-bold uppercase tracking-widest mb-4 italic">The bag is empty</h2>
            <p className="text-sm text-white/40 max-w-sm mx-auto mb-10">Start building your armor. Browse our latest collections and find your crown.</p>
            <Link to="/shop" className="inline-flex items-center space-x-3 bg-white text-black px-10 py-4 text-[10px] font-bold uppercase tracking-widest hover:bg-gold transition-colors">
              <span>Go To Shop</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-white/5">
            <div className="flex flex-col items-center text-center space-y-4">
              <Truck className="text-gold" size={24} />
              <h4 className="text-[10px] font-bold uppercase tracking-widest">Fast Delivery</h4>
              <p className="text-[10px] text-white/40 leading-relaxed">Secured shipping across Nigeria & International.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <RotateCcw className="text-gold" size={24} />
              <h4 className="text-[10px] font-bold uppercase tracking-widest">Returns</h4>
              <p className="text-[10px] text-white/40 leading-relaxed">Premium exchange policy for the perfect fit.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <ShieldCheck className="text-gold" size={24} />
              <h4 className="text-[10px] font-bold uppercase tracking-widest">Security</h4>
              <p className="text-[10px] text-white/40 leading-relaxed">Encrypted payments via Paystack/Flutterwave.</p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-zinc-950 p-10 border border-white/10 rounded-sm">
            <h3 className="text-sm font-bold uppercase tracking-widest mb-10 border-b border-white/5 pb-4">Order Summary</h3>
            <div className="space-y-6 mb-10">
              <div className="flex justify-between text-xs font-medium uppercase tracking-widest">
                <span className="text-white/40">Subtotal</span>
                <span>—</span>
              </div>
              <div className="flex justify-between text-xs font-medium uppercase tracking-widest">
                <span className="text-white/40">Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="pt-6 border-t border-white/10 flex justify-between text-sm font-bold uppercase tracking-[0.2em]">
                <span className="text-gold">Total</span>
                <span className="text-gold">—</span>
              </div>
            </div>
            <button disabled className="w-full bg-white/10 text-white/40 cursor-not-allowed py-5 text-xs font-bold uppercase tracking-widest rounded-sm">
              Checkout Unavailable
            </button>
            <p className="text-[9px] text-center mt-6 text-white/30 tracking-widest uppercase leading-relaxed">
              Nigeria-friendly payment options (Paystack/Flutterwave ready in production)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
