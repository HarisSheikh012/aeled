import { motion } from 'motion/react';
import { ArrowRight, Zap, ShieldCheck, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-primary/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6">
              <Zap size={14} />
              Next-Gen Lighting
            </div>
            <h1 className="text-6xl lg:text-8xl font-black text-slate-950 leading-[0.9] tracking-tighter mb-8">
              DISCOVER <br />
              <span className="text-primary underline decoration-4 underline-offset-8">BETTER</span> <br />
              LIGHTING
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-lg leading-relaxed">
              We design smarter ways to light your space. From industrial scale factories to modern architectural homes, AE LED brings world-class efficiency.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/products" className="px-8 py-4 bg-slate-950 text-white rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2 group shadow-2xl shadow-slate-200">
                Explore Catalog
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/contact" className="px-8 py-4 bg-white border-2 border-slate-100 text-slate-900 rounded-2xl font-bold text-lg hover:border-primary/30 transition-all flex items-center justify-center gap-2">
                Calculate ROI
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-8 grayscale opacity-50">
              <div className="flex items-center gap-2">
                <ShieldCheck size={20} />
                <span className="text-sm font-semibold uppercase tracking-widest">Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe size={20} />
                <span className="text-sm font-semibold uppercase tracking-widest">Global Reach</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl relative group">
              <img
                src="https://images.unsplash.com/photo-1761679296920-b48e07e9e267?q=80&w=1364&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Modern Downlight Interior"
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-white"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-primary uppercase">Featured Tech</p>
                    <h3 className="text-xl font-black text-slate-900">UGR-19 Comfort Optics</h3>
                  </div>
                  <div className="h-12 w-12 bg-slate-900 rounded-full flex items-center justify-center text-white">
                    <ArrowRight size={24} />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Small floating card */}
            <div className="absolute -top-6 -left-6 bg-slate-950 text-white p-6 rounded-[32px] shadow-2xl hidden lg:block">
              <p className="text-4xl font-black italic">80%</p>
              <p className="text-[10px] uppercase font-bold tracking-[2px] opacity-70">Energy Savings</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
