import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with zoom effect */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/60 via-luxury-black/40 to-luxury-black z-10" />
        <img
          src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2670&auto=format&fit=crop"
          alt="Luxe Spa Atmosphere"
          className="h-full w-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="space-y-6"
        >
          <span className="text-luxury-gold uppercase tracking-[0.5em] text-xs font-semibold block">
            Bienvenue chez Soleil & Co
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight">
            L'excellence du <br />
            <span className="italic text-luxury-gold">bronzage</span> à Roubaix
          </h1>
          <p className="text-luxury-white/70 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Des équipements haut de gamme pour un teint parfait en toute sécurité dans un cadre de prestige.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
            <button className="w-full sm:w-auto bg-luxury-gold text-luxury-black px-10 py-5 text-sm uppercase tracking-widest font-bold hover:bg-white transition-all duration-500 rounded-sm shadow-xl shadow-luxury-gold/20">
              Prendre rendez-vous
            </button>
            <button className="w-full sm:w-auto border border-luxury-gold/50 text-luxury-white px-10 py-5 text-sm uppercase tracking-widest font-medium hover:bg-luxury-gold hover:text-luxury-black transition-all duration-500 rounded-sm">
              Découvrir le centre
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-luxury-gold cursor-pointer"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
}
