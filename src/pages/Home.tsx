import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import FeaturedProducts from '../components/Products';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
      
      {/* Quality Section - unique branding block */}
      <section className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
           <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary blur-[120px] rounded-full" />
           <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500 blur-[120px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter mb-8 leading-none">
            QUALITY THAT SHOWS <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400 italic">
              IN EVERY SWITCH ON
            </span>
          </h2>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-12">
            Our products undergo rigorous testing to ensure they withstand extreme voltage fluctuations and harsh industrial conditions.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <Stat value="5yr+" label="Warranty" />
            <Stat value="L90" label="Lifespan" />
            <Stat value="95%" label="CRI Avail." />
            <Stat value="IK10" label="Impact Res." />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-12">
            <h2 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tighter text-center md:text-left">
              READY TO BRIGHTEN <br /> YOUR FUTURE?
            </h2>
            <div className="flex gap-4">
              <Link to="/contact" className="px-10 py-5 bg-slate-950 text-white rounded-2xl font-black text-lg hover:scale-105 transition-transform shadow-xl">
                Contact Sales
              </Link>
              <Link to="/products" className="px-10 py-5 bg-white text-slate-950 rounded-2xl font-black text-lg hover:scale-105 transition-transform">
                Download Catalog
              </Link>
            </div>
         </div>
      </section>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <p className="text-3xl md:text-5xl font-black text-primary mb-2 italic tracking-tighter">{value}</p>
      <p className="text-xs font-bold text-slate-500 uppercase tracking-[3px]">{label}</p>
    </div>
  );
}
