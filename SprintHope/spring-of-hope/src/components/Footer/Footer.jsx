import { Heart, Mail, MapPin } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";
import { Link } from "react-router-dom";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-emerald-600 p-2 rounded-xl">
                <Heart className="w-6 h-6 text-white fill-white" />
              </div>

              <h2 className="text-xl font-bold text-white">
                Springs of <span className="text-emerald-500">Hope</span>
              </h2>
            </div>

            <p className="text-slate-400 leading-relaxed mb-6">
              Breaking the cycle of aid dependency through education,
              livelihoods, well-being, and climate action.
            </p>

            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-emerald-600 transition flex items-center justify-center"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-emerald-600 transition flex items-center justify-center"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-emerald-600 transition flex items-center justify-center"
              >
                <FaXTwitter />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-emerald-600 transition flex items-center justify-center"
              >
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Organization */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">
              Organization
            </h3>

            <ul className="space-y-3">
              <li><Link to="/about/history">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/impact/stats">Our Impact</Link></li>
              <li><Link to="/involved/partner">Partner With Us</Link></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">
              Programs
            </h3>

            <ul className="space-y-3">
              <li><Link to="/what-we-do/education">Education</Link></li>
              <li><Link to="/what-we-do/livelihood">Livelihoods</Link></li>
              <li><Link to="/what-we-do/mhpss">Mental Health</Link></li>
              <li><Link to="/what-we-do/environment">Climate Action</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">
              Contact Us
            </h3>

            <div className="space-y-5">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-emerald-500 mt-1 shrink-0" />
                <p>
                  Kakuma Refugee Camp & Kalobeyei Settlement
                  <br />
                  Turkana County, Kenya
                </p>
              </div>

              <div className="flex gap-3">
                <Mail className="w-5 h-5 text-emerald-500 mt-1 shrink-0" />
                <p>springshope784@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-slate-500">
            © {currentYear} Springs of Hope. All Rights Reserved.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export { Footer };
export default Footer;