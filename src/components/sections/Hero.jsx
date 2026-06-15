import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useScrollTo } from "../../hooks/useScrollTo";

const Hero = () => {
  const scrollTo = useScrollTo();

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image with dark overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={"/images/heroBg.jpg"}
          alt="Studio background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/50 to-black/80"></div>
      </div>

      {/* Subtle ink texture overlay */}
      <div className="absolute inset-0 opacity-30 bg-[url('https://grainy-gradients.vercel.app/grain.svg')] pointer-events-none mix-blend-overlay"></div>

      <div className="container mx-auto px-6 z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        ></motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-6xl md:text-8xl font-light tracking-tighter mb-8"
        >
          Art. Ink.{" "}
          <span className="font-serif italic text-warm-stone">Style.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl max-w-2xl mx-auto text-off-white/80 mb-12 leading-relaxed"
        >
          A creative studio for tattoos, piercings, artwork, and modern
          grooming.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <motion.button
            whileHover={{
              scale: 1.05,
              backgroundColor: "rgba(184, 169, 154, 0.15)",
            }}
            whileTap={{ scale: 0.98 }}
            onClick={() => scrollTo("gallery")}
            className="px-10 py-4 border border-white/30 hover:border-warm-stone transition-all duration-300 uppercase tracking-wider text-sm cursor-pointer"
          >
            View Gallery
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => scrollTo("contact")}
            className="px-10 py-4 bg-warm-stone text-charcoal hover:bg-warm-stone/90 transition-all duration-300 uppercase tracking-wider text-sm cursor-pointer shadow-xl"
          >
            Contact Us
          </motion.button>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        onClick={() => scrollTo("services")}
      >
        <ChevronDown
          size={24}
          className="opacity-50 hover:opacity-100 transition-opacity duration-300"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
