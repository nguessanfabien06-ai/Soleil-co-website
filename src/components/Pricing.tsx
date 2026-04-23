import { motion } from "motion/react";
import { Check } from "lucide-react";

export default function Pricing() {
  const offers = [
    {
      name: "Séance Unitaire",
      price: "15",
      period: "/ séance",
      desc: "Idéal pour tester nos équipements ou entretenir votre teint.",
      features: ["Accès aux machines confort", "Hygiène Premium", "Conseils d'experts"],
      featured: false
    },
    {
      name: "Pass Illimité Luxe",
      price: "59",
      period: "/ mois",
      desc: "La liberté totale pour un teint parfait toute l'année.",
      features: ["Machines Haute Performance", "Accès prioritaire", "Soin après-soleil offert", "Engagement 12 mois"],
      featured: true
    },
    {
      name: "Carnet 10 Séances",
      price: "120",
      period: "/ forfait",
      desc: "Profitez de nos meilleurs tarifs sans engagement mensuel.",
      features: ["Économie de 30€", "Valable 1 an", "Toutes machines incluses"],
      featured: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-luxury-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-luxury-gold uppercase tracking-[0.3em] text-xs font-semibold block mb-4">Tarifs</span>
          <h2 className="font-serif text-4xl md:text-5xl mb-6">Nos Offres <span className="italic">Privilèges</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offers.map((offer, idx) => (
            <motion.div
              key={offer.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className={`p-10 flex flex-col h-full border ${
                offer.featured ? "bg-luxury-black border-luxury-gold" : "bg-luxury-black/40 border-luxury-gold/10"
              } relative`}
            >
              {offer.featured && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-luxury-gold text-luxury-black px-4 py-1 text-[10px] uppercase font-black tracking-widest">
                  Plus Populaire
                </div>
              )}
              <div className="mb-8">
                <span className="text-luxury-gold uppercase tracking-widest text-[10px] font-bold block mb-2">{offer.name}</span>
                <div className="flex items-baseline">
                  <span className="text-5xl font-serif text-luxury-white">{offer.price}€</span>
                  <span className="text-luxury-white/40 text-sm ml-2">{offer.period}</span>
                </div>
              </div>
              <p className="text-luxury-white/60 text-sm font-light leading-relaxed mb-8">
                {offer.desc}
              </p>
              <ul className="space-y-4 mb-10 flex-grow">
                {offer.features.map(f => (
                  <li key={f} className="flex items-center text-xs text-luxury-white/80 font-light">
                    <Check className="w-4 h-4 text-luxury-gold mr-3 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-4 text-xs uppercase tracking-widest font-bold transition-all duration-500 rounded-sm ${
                  offer.featured
                    ? "bg-luxury-gold text-luxury-black hover:bg-white"
                    : "border border-luxury-gold/50 text-luxury-white hover:bg-luxury-gold hover:text-luxury-black"
                }`}
              >
                Choisir cette offre
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
