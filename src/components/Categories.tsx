import { motion } from 'motion/react';
import { Factory, Building2, Home, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
  {
    title: 'Industrial',
    icon: <Factory size={32} />,
    description: 'High-power lighting for factories, warehouses, and storage facilities.',
    color: 'bg-blue-500',
    stats: '200+ Projects',
    link: '/industrial'
  },
  {
    title: 'Commercial',
    icon: <Building2 size={32} />,
    description: 'Aesthetic and efficient solutions for offices, retail, and hospitality.',
    color: 'bg-primary',
    stats: '150+ Offices',
    link: '/commercial'
  },
  {
    title: 'Residential',
    icon: <Home size={32} />,
    description: 'Modern, smart, and energy-saving lighting for contemporary homes.',
    color: 'bg-emerald-500',
    stats: '500+ Homes',
    link: '/products'
  },
  {
    title: 'Solar',
    icon: <Sun size={32} />,
    description: 'Sustainable street and area lighting powered by the sun.',
    color: 'bg-orange-500',
    stats: '100+ Sites',
    link: '/solar'
  }
];

export default function Categories() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tighter mb-6">
            ENGINEERED FOR <br /> EVERY SPACE
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            From heavy-duty industrial bays to smart residential hubs, our technology is designed to optimize visibility and reduce costs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="relative group cursor-pointer"
            >
              <Link to={cat.link} className="block bg-slate-50 rounded-[40px] p-8 h-full border border-slate-100 group-hover:border-primary/40 transition-all duration-500 group-hover:-translate-y-2">
                <div className={`${cat.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-slate-200 group-hover:rotate-12 transition-transform`}>
                  {cat.icon}
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">{cat.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8">{cat.description}</p>
                
                <div className="pt-6 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{cat.stats}</span>
                  <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-900 group-hover:bg-slate-950 group-hover:text-white transition-colors">
                    →
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
