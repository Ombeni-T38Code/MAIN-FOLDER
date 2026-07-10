import { Link } from 'react-router-dom';
import { Droplets, Facebook, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center">
                <Droplets size={18} className="text-white" />
              </div>
              <div>
                <span className="font-display font-bold text-white text-sm block">Springs Of Hope</span>
                <span className="text-emerald-400 text-xs">Organization</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm font-body leading-relaxed">
              A Refugee-Led Organization empowering communities in Kakuma and Kalobeyei through livelihoods, education, and environmental action.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-emerald-700 flex items-center justify-center text-slate-400 hover:text-white transition-all">
                <Facebook size={16} />
              </a>
              <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-emerald-700 flex items-center justify-center text-slate-400 hover:text-white transition-all">
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us' },
                { to: '/programs', label: 'Our Programs' },
                { to: '/membership', label: 'Membership' },
                { to: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-slate-400 hover:text-emerald-400 text-sm font-body transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-4 uppercase tracking-wider">Programmes</h4>
            <ul className="space-y-2.5">
              {['Livelihoods & VSLAs', 'Vocational Training', 'Literacy & Education', 'Psychosocial Support', 'Reforestation', 'Clean Cookstoves'].map((item) => (
                <li key={item}><span className="text-slate-400 text-sm font-body">{item}</span></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-4 uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                <span className="text-slate-400 text-sm font-body leading-relaxed">Kakuma 2, Zone 1, Block 6<br />Turkana County, Kenya</span>
              </li>
              <li>
                <a href="tel:+254788087696" className="flex items-center gap-3 text-slate-400 hover:text-emerald-400 transition-colors">
                  <Phone size={15} className="text-emerald-400 flex-shrink-0" />
                  <span className="text-sm font-body">+254 788 087 696</span>
                </a>
              </li>
              <li>
                <a href="mailto:spingshope616@gmail.com" className="flex items-center gap-3 text-slate-400 hover:text-emerald-400 transition-colors">
                  <Mail size={15} className="text-emerald-400 flex-shrink-0" />
                  <span className="text-sm font-body break-all">spingshope616@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs font-body">
            &copy; {new Date().getFullYear()} Springs Of Hope Organization. Constituted March 30, 2026.
          </p>
          <p className="text-slate-600 text-xs font-mono">RLO &bull; Kakuma, Kenya &bull; +3.7089&deg;N, 34.8770&deg;E</p>
        </div>
      </div>
    </footer>
  );
}
