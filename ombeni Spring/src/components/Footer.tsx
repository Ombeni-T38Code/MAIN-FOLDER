import { Heart, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-600 p-1.5 rounded-lg">
                <Heart className="w-6 h-6 text-white" fill="currentColor" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Springs of <span className="text-emerald-500">Hope</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-xs">
              Breaking the cycle of aid dependency by unlocking sustainable pathways to Education, Livelihoods, Well-Being, and Climate Action.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-emerald-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-emerald-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-emerald-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-emerald-500 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">Organization</h3>
            <ul className="space-y-4">
              <li><Link to="/about/history" className="hover:text-emerald-500 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-emerald-500 transition-colors">Where We Work</Link></li>
              <li><Link to="/impact/stats" className="hover:text-emerald-500 transition-colors">Our Impact</Link></li>
              <li><Link to="/involved/partner" className="hover:text-emerald-500 transition-colors">Partner With Us</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">Programs</h3>
            <ul className="space-y-4">
              <li><Link to="/what-we-do/education" className="hover:text-emerald-500 transition-colors">Education</Link></li>
              <li><Link to="/what-we-do/livelihood" className="hover:text-emerald-500 transition-colors">Livelihoods</Link></li>
              <li><Link to="/what-we-do/mhpss" className="hover:text-emerald-500 transition-colors">Well-Being</Link></li>
              <li><Link to="/what-we-do/environment" className="hover:text-emerald-500 transition-colors">Climate Action</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>Kakuma Refugee Camp & Kalobeyei Settlement, Turkana County, Kenya</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>springshope784@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>© 2026 Springs of Hope. All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="#" className="hover:text-emerald-500 transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-emerald-500 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
