import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Determine navbar style based on page and scroll state
  // On Home: Transparent at top, white when scrolled. Text white at top, dark when scrolled.
  // On Other pages: Always white (or dark theme), text dark.
  
  // Let's go with: 
  // Home: Transparent -> White. Text: White -> Slate-900
  // Others: White background always. Text: Slate-900 always.
  
  const isTransparent = !isScrolled;
  
  const navClass = `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
    isTransparent ? "bg-transparent py-6" : "bg-white/95 backdrop-blur-md shadow-sm py-4"
  }`;

  const textClass = isTransparent ? "text-white" : "text-slate-900";
  const hoverClass = isTransparent ? "text-white/90 hover:text-amber-400" : "text-slate-600 hover:text-amber-500";
  const buttonClass = isTransparent 
    ? "bg-white text-slate-900 hover:bg-gray-100" 
    : "bg-slate-900 text-white hover:bg-slate-800";

  const navLinks = [
    { name: "Start", path: "/" },
    { name: "Leistungen", path: "/services" },
    { name: "Über uns", path: "/about" },
    { name: "Kontakt", path: "/contact" },
  ];

  return (
    <nav className={navClass}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link to="/" className={`text-2xl font-bold tracking-tighter ${textClass}`}>
          H&L
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium transition-colors ${hoverClass} ${location.pathname === link.path ? "font-bold" : ""}`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${buttonClass}`}
          >
            Beratung anfragen
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`md:hidden p-2 ${textClass}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden shadow-xl"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-slate-800 text-lg font-medium ${location.pathname === link.path ? "text-amber-500" : ""}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                className="inline-block text-center w-full px-5 py-3 rounded-lg bg-slate-900 text-white font-semibold"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Beratung anfragen
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
