import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-luxury-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="border border-luxury-gold/30 absolute inset-4 -m-4 z-0 translate-x-4 translate-y-4" />
          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289a5090a?q=80&w=2670&auto=format&fit=crop"
            alt="Soleil & Co Interior"
            className="relative z-10 w-full h-[600px] object-cover rounded-sm grayscale-[0.3]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-8 -right-8 bg-luxury-gold p-8 z-20 hidden md:block">
            <span className="text-luxury-black text-4xl font-serif block italic">15 ans</span>
            <span className="text-luxury-black uppercase text-[10px] tracking-widest font-bold">D'expertise bronzage</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="space-y-8"
        >
          <span className="text-luxury-gold uppercase tracking-[0.3em] text-xs font-semibold">L'institut</span>
          <h2 className="font-serif text-4xl md:text-5xl leading-tight">
            Une expérience <br />
            <span className="text-luxury-gold italic underline underline-offset-8">sensorielle unique</span>
          </h2>
          <div className="space-y-6 text-luxury-white/70 leading-relaxed font-light">
            <p>
              Situé au cœur de Roubaix, Soleil & Co n'est pas seulement un centre de bronzage, c'est un sanctuaire dédié à votre bien-être et à l'éclat de votre peau.
            </p>
            <p>
              Nous allions les dernières technologies UV à un accueil sur mesure, dans une ambiance feutrée et luxueuse. Notre équipe d'experts vous accompagne pour définir un programme personnalisé, respectueux de votre phototype.
            </p>
            <p>
              L’hygiène est notre priorité absolue. Chaque cabine est rigoureusement désinfectée après chaque passage pour vous garantir une tranquillité d’esprit totale.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 pt-6">
            <div>
              <span className="text-luxury-gold block font-serif text-3xl mb-1">Elite UV</span>
              <p className="text-[10px] uppercase tracking-widest text-luxury-white/50">Machines Hautes Performances</p>
            </div>
            <div>
              <span className="text-luxury-gold block font-serif text-3xl mb-1">Safe Care</span>
              <p className="text-[10px] uppercase tracking-widest text-luxury-white/50">Hygiène Norme Médicale</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
