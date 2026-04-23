import { motion } from "motion/react";
import { Flame, ShieldCheck, Heart, Sparkles } from "lucide-react";

export default function Equipment() {
  const machines = [
    {
      name: "Ergoline Prestige 1600",
      type: "Performance Intense",
      desc: "Le summum de la technologie pour un bronzage rapide et profond avec soins de peau intégrés.",
      features: ["Technologie hybride", "Climatisation", "Aromathérapie"],
      img: "https://images.unsplash.com/photo-1590439471364-192aa70c0b53?q=80&w=2574&auto=format&fit=crop"
    },
    {
      name: "Solarium Excellence",
      type: "Confort & Éclat",
      desc: "Idéal pour les teints délicats cherchant un résultat naturel et une relaxation totale.",
      features: ["Lumière bleue", "Ergonomie", "Music system"],
      img: "https://images.unsplash.com/photo-1512433012648-552ca99f2b92?q=80&w=2671&auto=format&fit=crop"
    },
    {
      name: "Sun Tower Diamond",
      type: "Bronzage Vertical",
      desc: "Pour une séance express sans zones d'ombre, parfait pour les emplois du temps serrés.",
      features: ["360 degrees", "Power cooling", "Clean touch"],
      img: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <section id="equipment" className="py-24 bg-luxury-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-luxury-gold uppercase tracking-[0.3em] text-xs font-semibold block mb-4">Technologie</span>
          <h2 className="font-serif text-4xl md:text-6xl mb-6">Nos Équipements de <span className="italic">Pointé</span></h2>
          <p className="text-luxury-white/60 max-w-2xl mx-auto font-light">
            Nous avons sélectionné le meilleur du marché mondial pour vous offrir des résultats visibles dès la première séance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {machines.map((device, idx) => (
            <motion.div
              key={device.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group card-immersive overflow-hidden"
            >
              <div className="h-72 overflow-hidden relative">
                <img
                  src={device.img}
                  alt={device.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-[0.7] grayscale-[0.2]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-luxury-gold text-luxury-black text-[10px] uppercase tracking-widest font-bold px-3 py-1">
                    {device.type}
                  </span>
                </div>
              </div>
              <div className="p-8 space-y-4">
                <h3 className="font-serif text-2xl group-hover:text-luxury-gold transition-colors tracking-wide">{device.name}</h3>
                <p className="text-xs text-luxury-white/40 font-light leading-relaxed italic">
                  {device.desc}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {device.features.map(f => (
                    <span key={f} className="text-[9px] uppercase border border-white/10 px-3 py-1 rounded-full text-white/30 tracking-widest">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-luxury-gold/10 pt-16">
          <div className="flex flex-col items-center text-center space-y-4 hover:translate-y-[-5px] transition-transform">
            <div className="w-16 h-16 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold">
              <Flame />
            </div>
            <span className="text-xs uppercase tracking-widest font-semibold">Performance</span>
          </div>
          <div className="flex flex-col items-center text-center space-y-4 hover:translate-y-[-5px] transition-transform">
            <div className="w-16 h-16 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold">
              <ShieldCheck />
            </div>
            <span className="text-xs uppercase tracking-widest font-semibold">Hygiène</span>
          </div>
          <div className="flex flex-col items-center text-center space-y-4 hover:translate-y-[-5px] transition-transform">
            <div className="w-16 h-16 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold">
              <Heart />
            </div>
            <span className="text-xs uppercase tracking-widest font-semibold">Confort</span>
          </div>
          <div className="flex flex-col items-center text-center space-y-4 hover:translate-y-[-5px] transition-transform">
            <div className="w-16 h-16 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold">
              <Sparkles />
            </div>
            <span className="text-xs uppercase tracking-widest font-semibold">Éclat</span>
          </div>
        </div>
      </div>
    </section>
  );
}
