import { motion } from 'motion/react';
import { products } from '../data/products';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FeaturedProducts() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <p className="text-primary font-black tracking-widest uppercase text-sm mb-4">Precision Engineering</p>
            <h2 className="text-5xl md:text-7xl font-black text-slate-950 tracking-tighter leading-tight">
              CRAFTED FOR <br /> PERFORMANCE
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Explore our range of premium lighting solutions, where efficiency meets architectural elegance. Built to endure the toughest environments.
            </p>
            <Link to="/products" className="flex items-center gap-2 font-bold text-slate-950 border-b-2 border-slate-950 pb-1 hover:gap-4 transition-all">
              View All Products
              <ArrowUpRight size={20} />
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white rounded-[32px] p-6 border border-slate-100 hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 flex flex-col h-full"
            >
              <div className="aspect-square rounded-2xl overflow-hidden mb-6 relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-900">
                  {product.category}
                </div>
              </div>
              
              <div className="flex-grow">
                <h3 className="text-xl font-bold text-slate-950 mb-2">{product.name}</h3>
                <p className="text-slate-500 text-sm mb-6 line-clamp-2">{product.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {product.features.map(feature => (
                    <span key={feature} className="text-[10px] font-bold bg-slate-50 text-slate-600 px-2.5 py-1 rounded-md">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              <Link to="/products" className="w-full py-4 bg-slate-50 text-slate-900 rounded-2xl font-bold text-sm group-hover:bg-slate-950 group-hover:text-white transition-all duration-300 text-center">
                View Specifications
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
