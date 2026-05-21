import { products } from '../data/products';
import { Factory, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import industrialLightImg from '../assets/images/Industrial Light.avif';

export default function IndustrialPage() {
  const industrialProducts = products.filter(p => p.category === 'Industrial');

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6">
              <Factory size={14} />
              Heavy Duty Solutions
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-slate-950 tracking-tighter mb-8 leading-none">
              INDUSTRIAL <br />
              <span className="text-primary italic">PRECISION</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed">
              Engineered for the most demanding environments. Our industrial LED solutions provide maximum visibility while drastically reducing maintenance costs and energy consumption.
            </p>
            <div className="flex gap-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-primary">
                  <ShieldCheck size={24} />
                </div>
                <span className="font-bold text-slate-900">IK10 Rated</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-primary">
                  <Zap size={24} />
                </div>
                <span className="font-bold text-slate-900">High Lumen/W</span>
              </div>
            </div>
          </div>
          <div className="rounded-[40px] overflow-hidden shadow-2xl">
            <img src={industrialLightImg} alt="Industrial Lighting" className="w-full h-full object-cover" />
          </div>
        </div>

        <h2 className="text-4xl font-black text-slate-950 mb-12 tracking-tighter">Featured Industrial Gear</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industrialProducts.map((product) => (
            <div key={product.id} className="group bg-white rounded-[40px] p-8 border border-slate-100 hover:shadow-2xl transition-all duration-500">
              <div className="aspect-square rounded-3xl overflow-hidden mb-8">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <h3 className="text-2xl font-black text-slate-950 mb-3">{product.name}</h3>
              <p className="text-slate-500 mb-6 line-clamp-2">{product.description}</p>
              <Link to="/products" className="w-full py-4 bg-slate-50 text-slate-900 rounded-2xl font-bold hover:bg-primary hover:text-white transition-all text-center block">Details</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
