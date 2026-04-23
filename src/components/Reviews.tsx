import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

export default function Reviews() {
  const testimonials = [
    {
      name: "Sophie L.",
      role: "Cliente fidèle",
      text: "Le centre est d'une propreté incroyable. Les machines de dernière génération font toute la différence pour un bronzage uniforme.",
      rating: 5
    },
    {
      name: "Marc D.",
      role: "Client Premium",
      text: "Accueil très chaleureux et professionnel. On s'y sent tout de suite à l'aise, c'est mon moment détente de la semaine.",
      rating: 5
    },
    {
      name: "Inès B.",
      role: "Nouvelle cliente",
      text: "L'équipe m'a très bien conseillée pour mon type de peau. Le résultat est naturel et ma peau est restée bien hydratée.",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-luxury-black overflow-hidden relative">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-luxury-gold/5 rounded-full blur-[100px] z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 px-4">
          <span className="text-luxury-gold uppercase tracking-[0.3em] text-xs font-semibold block mb-4">Témoignages</span>
          <h2 className="font-serif text-4xl md:text-5xl">La satisfaction de nos <span className="italic">clients</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((review, idx) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className={`p-10 relative flex flex-col justify-between ${idx === 1 ? 'bg-luxury-gold text-black' : 'card-immersive'}`}
            >
              <Quote className={`absolute top-6 right-6 w-12 h-12 opacity-10 ${idx === 1 ? 'text-black' : 'text-luxury-gold'}`} />
              <div>
                <div className="flex mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 fill-current ${idx === 1 ? 'text-black' : 'text-luxury-gold'}`} />
                  ))}
                </div>
                <p className={`text-sm font-medium leading-relaxed italic mb-8 ${idx === 1 ? 'text-black' : 'text-luxury-white/60'}`}>
                  "{review.text}"
                </p>
              </div>
              <div>
                <span className={`block font-serif text-xl ${idx === 1 ? 'text-black' : 'text-luxury-gold'}`}>{review.name}</span>
                <span className={`text-[10px] uppercase tracking-widest ${idx === 1 ? 'text-black/60' : 'text-white/30'}`}>{review.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
