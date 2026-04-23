import { motion } from "motion/react";
import { Instagram, Facebook, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-black flex flex-col md:flex-row justify-between items-center py-10 px-12 border-t border-white/5 relative z-20">
      <div className="flex flex-col md:flex-row gap-12 mb-8 md:mb-0">
        <div className="flex flex-col">
          <span className="text-[9px] uppercase tracking-[0.4em] text-luxury-gold mb-2 font-bold font-sans">Localisation</span>
          <span className="text-xs text-white uppercase tracking-widest">27 Rue Nadaud, Roubaix</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[9px] uppercase tracking-[0.4em] text-luxury-gold mb-2 font-bold font-sans">Contact</span>
          <span className="text-xs text-white uppercase tracking-widest">03 62 65 93 71</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[9px] uppercase tracking-[0.4em] text-luxury-gold mb-2 font-bold font-sans">Horaires</span>
          <span className="text-xs text-white uppercase tracking-widest">Lun - Sam : 09h00 - 20h00</span>
        </div>
      </div>
      
      <div className="flex gap-6 items-center">
        <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[10px] tracking-tighter hover:border-luxury-gold transition-all duration-300">IG</a>
        <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[10px] tracking-tighter hover:border-luxury-gold transition-all duration-300">FB</a>
        <a href="https://wa.me/33362659371" className="w-10 h-10 rounded-full border border-luxury-gold/50 flex items-center justify-center text-[10px] tracking-tighter text-luxury-gold hover:bg-luxury-gold hover:text-black transition-all duration-500">WA</a>
      </div>
    </footer>
  );
}
