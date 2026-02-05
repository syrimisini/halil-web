import { Instagram, Facebook, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-bold text-white tracking-tighter mb-6 block">H&L</Link>
            <p className="text-sm leading-relaxed mb-6">
              Ihr Partner für hochwertige Renovierungen und Innenausbau. Wir schaffen Räume zum Wohlfühlen.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-amber-500 transition-colors">Start</Link></li>
              <li><Link to="/services" className="hover:text-amber-500 transition-colors">Leistungen</Link></li>
              <li><Link to="/about" className="hover:text-amber-500 transition-colors">Über uns</Link></li>
              <li><Link to="/contact" className="hover:text-amber-500 transition-colors">Kontakt</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Leistungen</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/services" className="hover:text-amber-500 transition-colors">Komplettsanierung</Link></li>
              <li><Link to="/services" className="hover:text-amber-500 transition-colors">Innenausbau</Link></li>
              <li><Link to="/services" className="hover:text-amber-500 transition-colors">Badrenovierung</Link></li>
              <li><Link to="/services" className="hover:text-amber-500 transition-colors">Bodenbeläge</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Rechtliches</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-amber-500 transition-colors">Impressum</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Datenschutz</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">AGB</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {new Date().getFullYear()} H&L Handwerk. Alle Rechte vorbehalten.</p>
          <p className="mt-2 md:mt-0">Design und Programmierung von Solar Vision</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;