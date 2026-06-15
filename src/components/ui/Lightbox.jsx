import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const Lightbox = ({ images, initialIndex, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
      }
      if (e.key === "ArrowRight") {
        setCurrentIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "auto";
    };
  }, [images.length, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/98 flex items-center justify-center p-8"
      onClick={onClose}
    >
      <motion.button
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.95 }}
        className="absolute top-6 right-6 z-10 p-2 hover:text-warm-stone transition-all duration-300 cursor-pointer"
        onClick={onClose}
      >
        <X size={32} />
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.1, x: -5 }}
        whileTap={{ scale: 0.95 }}
        className="absolute left-6 top-1/2 -translate-y-1/2 p-3 hover:text-warm-stone transition-all duration-300 cursor-pointer bg-white/5 rounded-full backdrop-blur-sm"
        onClick={(e) => {
          e.stopPropagation();
          setCurrentIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
        }}
      >
        <ChevronLeft size={28} />
      </motion.button>

      <motion.img
        key={currentIndex}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        src={images[currentIndex].src}
        alt="Gallery"
        className="max-h-[85vh] max-w-[90vw] object-contain shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />

      <motion.button
        whileHover={{ scale: 1.1, x: 5 }}
        whileTap={{ scale: 0.95 }}
        className="absolute right-6 top-1/2 -translate-y-1/2 p-3 hover:text-warm-stone transition-all duration-300 cursor-pointer bg-white/5 rounded-full backdrop-blur-sm"
        onClick={(e) => {
          e.stopPropagation();
          setCurrentIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
        }}
      >
        <ChevronRight size={28} />
      </motion.button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-off-white/60">
        {currentIndex + 1} / {images.length}
      </div>
    </motion.div>
  );
};

export default Lightbox;
