import { products } from '../data/products';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProductsPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h1 className="text-5xl md:text-7xl font-black text-slate-950 tracking-tighter mb-6">ALL PRODUCTS</h1>
          <p className="text-xl text-slate-600 max-w-2xl">Discover our complete range of high-efficiency LED solutions for every environment.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group bg-white rounded-[40px] p-8 border border-slate-100 hover:shadow-2xl transition-all duration-500">
              <div className="aspect-square rounded-3xl overflow-hidden mb-8 relative">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-6 left-6 bg-primary text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
                  {product.category}
                </div>
              </div>
              <h2 className="text-3xl font-black text-slate-950 mb-3">{product.name}</h2>
              <p className="text-slate-500 mb-8 text-lg leading-relaxed">{product.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-10">
                {product.features.map(f => (
                  <span key={f} className="bg-slate-50 text-slate-600 px-3 py-1.5 rounded-xl text-xs font-bold">{f}</span>
                ))}
              </div>

              <div className="flex gap-4">
                <Link to="/contact" className="flex-1 bg-slate-950 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                  <ShoppingCart size={18} />
                  Inquiry
                </Link>
                <Link to="/contact" className="w-14 h-14 border-2 border-slate-100 rounded-2xl flex items-center justify-center hover:border-primary/30 transition-colors">
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
