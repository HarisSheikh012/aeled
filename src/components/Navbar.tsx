import { motion } from 'motion/react';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-28 items-center">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="AE LED LIGHT" className="h-24 w-24 object-contain rounded-lg" />
            <span className="text-2xl font-black tracking-tighter text-slate-900">
              AE <span className="text-primary">LED</span> LIGHT
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Home</Link>
            <Link to="/products" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Products</Link>
            <Link to="/industrial" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Industrial</Link>
            <Link to="/commercial" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Commercial</Link>
            <Link to="/solar" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Solar</Link>
            <Link to="/contact" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Contact</Link>
            <Link to="/products" className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all flex items-center gap-2">
              <ShoppingCart size={16} />
              Shop Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-900 p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 flex flex-col gap-4 shadow-xl"
        >
          <Link to="/" onClick={() => setIsOpen(false)} className="text-lg font-medium text-slate-900">Home</Link>
          <Link to="/products" onClick={() => setIsOpen(false)} className="text-lg font-medium text-slate-900">Products</Link>
          <Link to="/industrial" onClick={() => setIsOpen(false)} className="text-lg font-medium text-slate-900">Industrial</Link>
          <Link to="/commercial" onClick={() => setIsOpen(false)} className="text-lg font-medium text-slate-900">Commercial</Link>
          <Link to="/solar" onClick={() => setIsOpen(false)} className="text-lg font-medium text-slate-900">Solar</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="text-lg font-medium text-slate-900">Contact</Link>
          <Link to="/products" onClick={() => setIsOpen(false)} className="bg-primary text-white w-full py-3 rounded-xl font-bold text-center">Shop Now</Link>
        </motion.div>
      )}
    </nav>
  );
}
