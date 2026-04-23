import { motion } from "motion/react";
import { Phone, Calendar, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Accueil", href: "#hero" },
    { name: "L'Institut", href: "#about" },
    { name: "Équipements", href: "#equipment" },
    { name: "Tarifs", href: "#pricing" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled ? "bg-luxury-black/80 backdrop-blur-md py-4 border-b border-white/10" : "bg-transparent py-8 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-luxury-white">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <span className="font-serif text-2xl lg:text-3xl tracking-[0.2em] text-luxury-gold uppercase">Soleil & Co</span>
            <span className="text-[10px] uppercase tracking-[0.3em] opacity-60 -mt-1 font-semibold">Institut de Bronzage • Roubaix</span>
          </motion.div>

          <nav className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link, idx) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="text-xs uppercase tracking-widest text-luxury-white/80 hover:text-luxury-gold transition-colors duration-300"
              >
                {link.name}
              </motion.a>
            ))}
          </nav>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden lg:flex items-center space-x-6"
          >
            <a
              href="tel:0362659371"
              className="flex items-center text-xs uppercase tracking-widest text-luxury-white/80 hover:text-luxury-gold transition-colors"
            >
              <Phone className="w-4 h-4 mr-2" />
              03 62 65 93 71
            </a>
            <button className="bg-luxury-gold text-luxury-black px-6 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-white transition-all duration-500 rounded-sm flex items-center shadow-lg shadow-luxury-gold/10">
              <Calendar className="w-4 h-4 mr-2" />
              Réserver
            </button>
          </motion.div>

          <button
            className="lg:hidden text-luxury-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isMobileMenuOpen ? { x: 0 } : { x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed inset-0 z-[60] bg-luxury-black flex flex-col items-center justify-center lg:hidden"
      >
        <button
          className="absolute top-8 right-8 text-luxury-white text-3xl"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X />
        </button>
        <div className="flex flex-col space-y-8 text-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-serif text-luxury-white hover:text-luxury-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-luxury-gold text-luxury-black px-10 py-4 text-sm uppercase tracking-widest font-semibold rounded-sm">
            Réserver maintenant
          </button>
        </div>
      </motion.div>
    </>
  );
}
