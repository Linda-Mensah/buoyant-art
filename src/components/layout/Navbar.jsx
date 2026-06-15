import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useScrollTo } from "../../hooks/useScrollTo";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("home");
  const scrollTo = useScrollTo();

  const links = useMemo(() => ["Home", "Services", "Gallery", "About", "Contact"], []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Update active link based on scroll position
      const sections = links.map((link) => link.toLowerCase());
      const scrollPosition = window.scrollY + 200;

      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop) {
          setActiveLink(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [links]);

  const handleNavClick = (link) => {
    const id = link.toLowerCase();
    setActiveLink(id);
    scrollTo(id);
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-charcoal/90 backdrop-blur-md py-4 shadow-2xl"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => handleNavClick("home")}
          className="text-2xl font-light tracking-wider cursor-pointer group"
        >
          <span className="font-serif italic group-hover:text-warm-stone transition-colors duration-300">
            Buoyant
          </span>
          <span className="font-light tracking-tight group-hover:text-warm-stone transition-colors duration-300">
            {" "}
            Art
          </span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-12 text-sm uppercase tracking-wider">
          {links.map((link) => {
            const linkId = link.toLowerCase();
            const isActive = activeLink === linkId;

            return (
              <motion.button
                key={link}
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
                onClick={() => handleNavClick(link)}
                className={`relative transition-all duration-300 cursor-pointer ${
                  isActive ? "text-warm-stone" : "hover:text-warm-stone"
                }`}
              >
                {link}
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-warm-stone"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Mobile Toggle */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="md:hidden cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-charcoal/95 backdrop-blur-md absolute w-full mt-2 py-8 flex flex-col items-center space-y-8 text-sm uppercase tracking-wider"
          >
            {links.map((link) => (
              <motion.button
                key={link}
                whileHover={{ x: 10 }}
                onClick={() => handleNavClick(link)}
                className={`cursor-pointer transition-colors duration-300 ${
                  activeLink === link.toLowerCase()
                    ? "text-warm-stone"
                    : "hover:text-warm-stone"
                }`}
              >
                {link}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
