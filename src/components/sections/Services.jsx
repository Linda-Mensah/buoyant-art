import { motion } from "framer-motion";
import {
  Feather,
  Droplets,
  Palette,
  Scissors,
  Sparkles,
  Brush,
} from "lucide-react";
import ServiceCard from "../ui/ServiceCard";

const Services = () => {
  const tattooServices = [
    {
      icon: Feather,
      title: "Custom Tattoos",
      description:
        "Bespoke designs from award-winning artists, crafted to your vision.",
    },
    {
      icon: Droplets,
      title: "Piercings",
      description:
        "Precision piercing with premium jewelry and aftercare guidance.",
    },
    {
      icon: Palette,
      title: "Artwork & Commissions",
      description: "Original paintings, prints, and commissioned fine art.",
    },
  ];

  const salonServices = [
    {
      icon: Scissors,
      title: "Barbering",
      description:
        "Classic cuts, hot towel shaves, and modern barber techniques.",
    },
    {
      icon: Sparkles,
      title: "Hair Coloring",
      description:
        "Balayage, vivids, and natural transformations with premium products.",
    },
    {
      icon: Brush,
      title: "Hair Styling",
      description: "Editorial styling, blowouts, and special occasion looks.",
    },
  ];

  return (
    <section id="services" className="py-28 px-6 bg-charcoal">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-light mb-6">Services</h2>
          <div className="w-12 h-px bg-warm-stone mx-auto mb-6"></div>
          <p className="text-off-white/60">
            Two studios, one vision, where body art meets refined grooming.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Tattoo & Art Studio */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="text-2xl font-light mb-8 pb-4 border-b border-warm-stone/30 inline-block"
            >
              Tattoo & Art Studio
            </motion.h3>
            <div className="space-y-4 mt-6">
              {tattooServices.map((service, idx) => (
                <ServiceCard key={idx} {...service} index={idx} />
              ))}
            </div>
          </div>

          {/* Salon & Grooming */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-2xl font-light mb-8 pb-4 border-b border-warm-stone/30 inline-block"
            >
              Salon & Grooming
            </motion.h3>
            <div className="space-y-4 mt-6">
              {salonServices.map((service, idx) => (
                <ServiceCard key={idx} {...service} index={idx + 3} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
