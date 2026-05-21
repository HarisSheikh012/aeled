import React from 'react';
import { products } from '../data/products';
import { Sun, Battery, CloudRain } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SolarPage() {
  const solarProducts = products.filter(p => p.category === 'Solar');

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 text-orange-600 text-xs font-bold uppercase tracking-widest mb-8 border border-orange-100">
            <Sun size={16} />
            Renewable Power
          </div>
          <h1 className="text-6xl md:text-9xl font-black text-slate-950 tracking-tighter mb-10 leading-[0.8] uppercase">
            Solar <br />
            <span className="text-primary underline decoration-8 underline-offset-10">Energy</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Harness the power of the sun with our advanced solar LED systems. Cost-zero electricity, zero carbon footprint, maximum reliability.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-24">
           <FeatureCard icon={<Sun />} title="High Conversion" desc="Monocrystalline panels with 22%+ efficiency." />
           <FeatureCard icon={<Battery />} title="Smart Storage" desc="LiFePO4 batteries for 2000+ cycles." />
           <FeatureCard icon={<CloudRain />} title="All-Weather" desc="IP67 rated for extreme storm endurance." />
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {solarProducts.map((product) => (
            <div key={product.id} className="group bg-slate-50 rounded-[50px] p-10 border border-slate-100 hover:bg-primary transition-all duration-700">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="aspect-square rounded-[40px] overflow-hidden shadow-xl">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-slate-950 group-hover:text-white transition-colors mb-4 leading-tight">{product.name}</h3>
                  <p className="text-slate-500 group-hover:text-white/80 transition-colors mb-8">{product.description}</p>
                  <Link to="/products" className="px-8 py-4 bg-slate-950 text-white rounded-2xl font-bold group-hover:bg-white group-hover:text-primary transition-all text-center block">Product Sheet</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-100/50 hover:-translate-y-2 transition-all">
      <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8">
        {icon}
      </div>
      <h4 className="text-2xl font-black text-slate-950 mb-4">{title}</h4>
      <p className="text-slate-500 leading-relaxed">{desc}</p>
    </div>
  )
}
