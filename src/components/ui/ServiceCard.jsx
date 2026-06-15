import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ServiceCard = ({ icon: Icon, title, description, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ x: 8 }}
      className="group p-8 border-l-2 border-white/10 hover:border-warm-stone transition-all duration-500 cursor-pointer bg-charcoal/30 hover:bg-charcoal/50"
    >
      <motion.div
        whileHover={{ rotate: 5, scale: 1.05 }}
        transition={{ duration: 0.2 }}
        className="mb-6"
      >
        <Icon
          size={40}
          className="text-warm-stone group-hover:text-warm-stone/80 transition-colors duration-300"
        />
      </motion.div>
      <h3 className="text-xl font-light tracking-wide mb-3 group-hover:text-warm-stone transition-colors duration-300">
        {title}
      </h3>
      <p className="text-off-white/60 text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
};

export default ServiceCard;
