import { motion } from "framer-motion";
import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-28 px-6 bg-charcoal-light">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-light mb-6">Studio</h2>
          <div className="w-12 h-px bg-warm-stone mx-auto mb-6"></div>
          <p className="text-off-white/60">
            Visit us or reach out — we'd love to bring your vision to life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-warm-stone mb-2">
                <MapPin size={20} />
                <span className="text-sm uppercase tracking-wider">
                  Location
                </span>
              </div>
              <p className="text-off-white/80 leading-relaxed">
                Near Paris Villa
                <br />
                LEKMA Road, Teshie
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-3 text-warm-stone mb-2">
                <Phone size={20} />
                <span className="text-sm uppercase tracking-wider">Call</span>
              </div>
              <a
                href="tel:+233593135603"
                className="text-off-white/80 hover:text-warm-stone transition-colors duration-300 inline-flex items-center gap-2 group"
              >
                +233 5931 356 03
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  →
                </span>
              </a>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-3 text-warm-stone mb-2">
                <MessageCircle size={20} />
                <span className="text-sm uppercase tracking-wider">
                  WhatsApp
                </span>
              </div>
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="https://wa.me/233593135603"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 bg-[#25D366] text-white rounded-lg hover:bg-[#20bd5a] transition-all duration-300 shadow-lg cursor-pointer"
              >
                <MessageCircle size={20} />
                <span>Chat with us on WhatsApp</span>
              </motion.a>
            </div>

            <div className="space-y-2 pt-4 border-t border-white/10">
              <div className="flex items-center gap-3 text-warm-stone mb-2">
                <Clock size={20} />
                <span className="text-sm uppercase tracking-wider">Hours</span>
              </div>
              <div className="text-off-white/70 space-y-1">
                <p>Tuesday - Friday: 11am – 8pm</p>
                <p>Saturday: 10am – 6pm</p>
                <p className="text-off-white/50 text-sm mt-2">Sunday: Closed</p>
                <p className="text-off-white/50 text-sm">
                  (Private bookings available)
                </p>
              </div>
            </div>
          </motion.div>

          {/* Map / Additional Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-charcoal/50 p-8 border border-white/5"
          >
            <h3 className="text-xl font-light mb-6">Visit Us</h3>
            <div className="aspect-video bg-charcoal rounded-lg overflow-hidden mb-6">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.7338036641563!2d-0.12516562552389607!3d5.6062817331431045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf855d6c5bac11%3A0x45656c4d2204ce00!2sPARIS%20VILLA%20HOUSE%20LEKMA%20ROAD!5e0!3m2!1sen!2sgh!4v1781513742688!5m2!1sen!2sgh"
                width="600"
                height="450"
                style="border:0;"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Studio Location"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              ></iframe>
            </div>
            <p className="text-off-white/50 text-sm leading-relaxed">
              Located close to Paris Villa, Teshie.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
