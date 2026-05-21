import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-8">
              <img src={logo} alt="AE LED LIGHT" className="h-10 w-10 object-contain rounded-lg bg-white p-0.5" />
              <span className="text-3xl font-black tracking-tighter">
                AE <span className="text-primary">LED</span> LIGHT
              </span>
            </Link>
            <p className="text-slate-400 text-xl max-w-md leading-relaxed mb-10">
              Transforming spaces with precision-led engineering. Leading the way in sustainable and efficient lighting technology globally.
            </p>
            <div className="flex gap-4">
              <SocialIcon icon={<Instagram size={20} />} />
              <SocialIcon icon={<Facebook size={20} />} />
              <SocialIcon icon={<Linkedin size={20} />} />
              <SocialIcon icon={<Twitter size={20} />} />
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[3px] text-primary mb-8">Solutions</h4>
            <ul className="space-y-4">
              <li><FooterLink to="/industrial">Industrial Lighting</FooterLink></li>
              <li><FooterLink to="/commercial">Commercial Solutions</FooterLink></li>
              <li><FooterLink to="/products">Residential Design</FooterLink></li>
              <li><FooterLink to="/solar">Solar Technology</FooterLink></li>
              <li><FooterLink to="/contact">Custom Engineering</FooterLink></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[3px] text-primary mb-8">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <Phone className="text-primary shrink-0" size={20} />
                <a href="tel:+923276946966" className="text-slate-300 font-medium hover:text-primary transition-colors">+923276946966</a>
              </li>
              <li className="flex gap-4">
                <Mail className="text-primary shrink-0" size={20} />
                <a href="mailto:aeledstore@gmail.com" className="text-slate-300 font-medium hover:text-primary transition-colors">aeledstore@gmail.com</a>
              </li>
              <li className="flex gap-4">
                <MapPin className="text-primary shrink-0" size={20} />
                <a href="https://maps.app.goo.gl/734avL5Pwq2zsyBCA" target="_blank" rel="noopener noreferrer" className="text-slate-300 font-medium hover:text-primary transition-colors">
                  Nayab Grace City, Multan<br />Pakistan
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm font-medium">
          <p>© 2026 AE LED LIGHT. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <a href="#" className="w-12 h-12 rounded-full border border-slate-800 flex items-center justify-center hover:bg-white hover:text-slate-950 transition-all duration-300">
      {icon}
    </a>
  );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to} className="text-slate-400 hover:text-white font-medium transition-colors">
      {children}
    </Link>
  );
}
