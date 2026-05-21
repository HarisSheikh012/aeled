import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h1 className="text-5xl md:text-8xl font-black text-slate-950 tracking-tighter mb-10 leading-none">
              GET IN <br />
              <span className="text-primary italic">TOUCH</span>
            </h1>
            <p className="text-xl text-slate-600 mb-16 leading-relaxed">
              Have a project in mind? Our engineering team is ready to help you find the perfect lighting solution. Reach out for a free consultation and ROI analysis.
            </p>

            <div className="space-y-10">
              <ContactItem icon={<Phone />} label="Call Us" value="+923276946966" href="tel:+923276946966" />
              <ContactItem icon={<Mail />} label="Email Us" value="aeledstore@gmail.com" href="mailto:aeledstore@gmail.com" />
              <ContactItem icon={<MapPin />} label="Visit Us" value="Nayab Grace City, Multan, Pakistan" href="https://maps.app.goo.gl/734avL5Pwq2zsyBCA" />
            </div>
          </div>

          <div className="bg-slate-50 rounded-[50px] p-10 lg:p-16 border border-slate-100">
            <h2 className="text-3xl font-black text-slate-950 mb-10 tracking-tighter">Send a Message</h2>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Input label="First Name" placeholder="John" />
                <Input label="Last Name" placeholder="Doe" />
              </div>
              <Input label="Work Email" placeholder="john@company.com" type="email" />
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Message</label>
                <textarea
                  className="w-full bg-white border border-slate-200 rounded-2xl p-4 min-h-[150px] focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-slate-300"
                  placeholder="Tell us about your project requirements..."
                />
              </div>
              <button className="w-full py-5 bg-primary text-white rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-primary/20">
                Send Inquiry
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactItem({ icon, label, value, href }: { icon: React.ReactNode, label: string, value: string, href?: string }) {
  return (
    <div className="flex gap-6 items-center">
      <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-primary">
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
        {href ? (
          <a
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="text-lg font-bold text-slate-900 hover:text-primary transition-colors"
          >
            {value}
          </a>
        ) : (
          <p className="text-lg font-bold text-slate-900">{value}</p>
        )}
      </div>
    </div>
  )
}

function Input({ label, placeholder, type = "text" }: { label: string, placeholder: string, type?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-bold uppercase tracking-widest text-slate-400">{label}</label>
      <input
        type={type}
        className="w-full bg-white border border-slate-200 rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-slate-300 font-medium"
        placeholder={placeholder}
      />
    </div>
  )
}
