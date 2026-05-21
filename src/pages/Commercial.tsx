import { products } from '../data/products';
import { Building2, Sparkles, Footprints } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CommercialPage() {
  const commercialProducts = products.filter(p => p.category === 'Commercial');

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-950 rounded-[60px] p-12 lg:p-24 text-white overflow-hidden relative mb-24">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
             <div className="absolute top-[-20%] right-[-10%] w-[80%] h-[80%] bg-primary blur-[160px] rounded-full" />
          </div>

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-primary text-xs font-bold uppercase tracking-wider mb-8 border border-white/5">
              <Building2 size={14} />
              Professional Environments
            </div>
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-10 leading-none">
              COMMERCIAL <br />
              <span className="text-primary italic">FINESSE</span>
            </h1>
            <p className="text-xl text-slate-400 mb-12 leading-relaxed">
              Design meets efficiency. Elevate your workspace with lighting that enhances productivity, ergonomics, and architectural beauty.
            </p>
            <div className="grid grid-cols-2 gap-8">
               <div className="flex flex-col gap-2">
                 <Sparkles className="text-primary" />
                 <p className="font-bold text-lg">Anti-Glare Tech</p>
                 <p className="text-sm text-slate-500">UGR-19 comfort for prolonged focus</p>
               </div>
               <div className="flex flex-col gap-2">
                 <Footprints className="text-primary" />
                 <p className="font-bold text-lg">Slim Profile</p>
                 <p className="text-sm text-slate-500">Seamless architectural integration</p>
               </div>
            </div>
          </div>
        </div>

        <h2 className="text-4xl font-black text-slate-950 mb-12 tracking-tighter">Office & Retail Solutions</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {commercialProducts.map((product) => (
            <div key={product.id} className="group bg-white rounded-[40px] p-8 border border-slate-100 hover:shadow-2xl transition-all duration-500">
              <div className="aspect-video rounded-3xl overflow-hidden mb-8">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <h3 className="text-2xl font-black text-slate-950 mb-3">{product.name}</h3>
              <p className="text-slate-500 mb-6 line-clamp-2">{product.description}</p>
              <Link to="/products" className="w-full py-4 bg-slate-950 text-white rounded-2xl font-bold hover:bg-primary transition-all text-center block">Specifications</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
