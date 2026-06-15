import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart, Shield, User, Sparkles } from "lucide-react";
import { IMAGES } from "../../constants/images";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      id="about"
      className="py-28 px-6 bg-charcoal relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <img
          src={IMAGES.aboutBg}
          className="w-full h-full object-cover"
          alt="texture"
        />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex mb-6"
            >
              <Sparkles size={32} className="text-warm-stone" />
            </motion.div>

            <h2 className="text-5xl md:text-7xl font-light mb-8">
              Creative{" "}
              <span className="font-serif italic text-warm-stone">
                Rebellion
              </span>
            </h2>

            <div className="w-24 h-px bg-warm-stone mx-auto mb-8"></div>

            <p className="text-lg md:text-xl leading-relaxed text-off-white/70 mb-12 max-w-2xl mx-auto">
              Buoyant Art is where ink meets elegance, and self-expression is
              paramount. Our studio merges the raw energy of tattoo culture with
              the precision of a high-end salon. Every line, every color, every
              cut — intentional.
            </p>

            <div className="flex flex-wrap gap-10 justify-center">
              {[
                { icon: Heart, text: "Passionate Artists" },
                { icon: Shield, text: "Premium Standards" },
                { icon: User, text: "Bespoke Experience" },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="flex flex-col items-center gap-2"
                >
                  <item.icon size={24} className="text-warm-stone" />
                  <span className="text-sm tracking-wide">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
