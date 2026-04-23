/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Equipment from "./components/Equipment";
import Reviews from "./components/Reviews";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";

export default function App() {
  return (
    <div className="bg-luxury-black text-luxury-white relative overflow-hidden">
      {/* Background Glow Effects from Theme */}
      <div className="fixed top-[-200px] right-[-200px] w-[600px] h-[600px] bg-luxury-gold opacity-[0.07] rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-[-100px] left-[-100px] w-[400px] h-[400px] bg-luxury-gold opacity-[0.05] rounded-full blur-[100px] pointer-events-none z-0" />

      <Header />
      
      <main className="relative z-10">
        <Hero />
        <About />
        <Equipment />
        
        {/* Why Choose Us - Extra value section */}
        <section className="py-24 bg-luxury-black/40 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="card-immersive p-12 group">
                <span className="text-luxury-gold/40 text-4xl font-serif mb-6 block group-hover:text-luxury-gold transition-colors">01</span>
                <h3 className="font-serif text-2xl mb-4 uppercase tracking-wider">Hygiène Absolue</h3>
                <p className="text-luxury-white/40 font-light text-sm leading-relaxed italic">Protocoles de désinfection stricts après chaque séance pour une sécurité totale.</p>
              </div>
              <div className="card-immersive p-12 group">
                <span className="text-luxury-gold/40 text-4xl font-serif mb-6 block group-hover:text-luxury-gold transition-colors">02</span>
                <h3 className="font-serif text-2xl mb-4 uppercase tracking-wider">Conseil Expert</h3>
                <p className="text-luxury-white/40 font-light text-sm leading-relaxed italic">Accompagnement personnalisé selon votre type de peau pour des résultats optimaux.</p>
              </div>
              <div className="card-immersive p-12 group">
                <span className="text-luxury-gold/40 text-4xl font-serif mb-6 block group-hover:text-luxury-gold transition-colors">03</span>
                <h3 className="font-serif text-2xl mb-4 uppercase tracking-wider">Cadre de Prestige</h3>
                <p className="text-luxury-white/40 font-light text-sm leading-relaxed italic">Une ambiance spa raffinée et relaxante pour faire de votre séance une véritable pause.</p>
              </div>
            </div>
          </div>
        </section>

        <Reviews />
        <Pricing />

        {/* Final CTA */}
        <section className="py-32 bg-luxury-black relative overflow-hidden text-center">
            <div className="absolute inset-0 z-0 opacity-40">
                <img 
                    src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2670&auto=format&fit=crop" 
                    alt="Luxury glow background" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/60 to-luxury-black z-10" />
            
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative z-20 max-w-4xl mx-auto px-6"
            >
                <h2 className="font-serif text-5xl md:text-7xl mb-8 leading-tight text-glow-gold">
                    Révélez votre <br /> <span className="italic text-luxury-gold">éclat solaire</span>
                </h2>
                <p className="text-luxury-white/70 text-xl mb-12 font-light">
                    Plongez dans l'univers Soleil & Co et offrez-vous l'excellence du bronzage à Roubaix.
                </p>
                <button className="bg-luxury-gold text-luxury-black px-12 py-5 text-sm uppercase tracking-widest font-black hover:bg-white transition-all duration-500 rounded-sm shadow-2xl shadow-luxury-gold/40">
                    Réservez votre séance dès maintenant
                </button>
            </motion.div>
        </section>

        <Contact />
      </main>

      <Footer />

      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/33362659371" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-40 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}

