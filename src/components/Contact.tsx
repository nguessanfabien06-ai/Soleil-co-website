import { motion } from "motion/react";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-luxury-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <span className="text-luxury-gold uppercase tracking-[0.3em] text-xs font-semibold block mb-4">Nous trouver</span>
              <h2 className="font-serif text-4xl md:text-5xl">Prenez rendez-vous dans <br /><span className="italic">votre futur centre</span></h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div className="space-y-4">
                <div className="flex items-center text-luxury-gold gap-3">
                  <MapPin size={20} />
                  <span className="uppercase text-[10px] tracking-widest font-bold">Adresse</span>
                </div>
                <p className="text-luxury-white/70 font-light leading-relaxed">
                  27 Rue Nadaud <br /> 59100 Roubaix
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center text-luxury-gold gap-3">
                  <Phone size={20} />
                  <span className="uppercase text-[10px] tracking-widest font-bold">Téléphone</span>
                </div>
                <a href="tel:0362659371" className="text-luxury-white/70 font-light block hover:text-luxury-gold transition-colors">
                  03 62 65 93 71
                </a>
              </div>

              <div className="space-y-4">
                <div className="flex items-center text-luxury-gold gap-3">
                  <Clock size={20} />
                  <span className="uppercase text-[10px] tracking-widest font-bold">Horaires</span>
                </div>
                <div className="text-luxury-white/70 font-light text-sm space-y-1">
                  <p className="flex justify-between"><span>Lun - Ven :</span> <span>09h00 - 21h00</span></p>
                  <p className="flex justify-between"><span>Samedi :</span> <span>10h00 - 19h00</span></p>
                  <p className="flex justify-between"><span>Dimanche :</span> <span className="text-luxury-gold/50">Fermé</span></p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center text-luxury-gold gap-3">
                  <Mail size={20} />
                  <span className="uppercase text-[10px] tracking-widest font-bold">Email</span>
                </div>
                <p className="text-luxury-white/70 font-light">contact@soleiletco.fr</p>
              </div>
            </div>

            <div className="pt-6">
              <button className="bg-luxury-gold text-luxury-black px-12 py-5 text-sm uppercase tracking-widest font-bold hover:bg-white transition-all duration-500 rounded-sm">
                Envoyer un message
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-[500px] w-full border border-luxury-gold/20 grayscale h-full overflow-hidden"
          >
            {/* Embedded Google Maps with grayscale filter */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2527.91572911245!2d3.176426477169458!3d50.68436577163864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c328ef7820719d%3A0xc3f3a099a84497e2!2s27%20Rue%20Nadaud%2C%2059100%20Roubaix!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(120%)' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
