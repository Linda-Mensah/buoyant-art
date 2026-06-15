import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn } from "lucide-react";
import { IMAGES } from "../../constants/images";
import Lightbox from "../ui/Lightbox";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const galleryItems = [
    {
      category: "Tattoos",
      src: IMAGES.artwork1,
      alt: "Fine line botanical tattoo on forearm",
    },
    {
      category: "Tattoos",
      src: IMAGES.salon2,
      alt: "Blackwork geometric sleeve in progress",
    },
    {
      category: "Artwork",
      src: IMAGES.artwork1,
      alt: "Abstract acrylic painting on canvas",
    },
    {
      category: "Piercings",
      src: IMAGES.salon1,
      alt: "Curated ear piercing with gold jewelry",
    },
    {
      category: "Salon",
      src: IMAGES.salon1,
      alt: "Warm balayage hair transformation",
    },
    {
      category: "Artwork",
      src: IMAGES.artwork2,
      alt: "Detailed ink illustration",
    },
    {
      category: "Piercings",
      src: IMAGES.salon2,
      alt: "Septum and nostril piercing setup",
    },
    { category: "Salon", src: IMAGES.salon2, alt: "Textured modern pixie cut" },
  ];

  const categories = ["All", "Tattoos", "Artwork", "Piercings", "Salon"];
  const filtered =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-28 px-6 bg-charcoal-light">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-light mb-6">Portfolio</h2>
          <div className="w-12 h-px bg-warm-stone mx-auto mb-6"></div>
          <p className="text-off-white/60">
            A curated collection of our finest work.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 text-sm uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? "bg-warm-stone text-charcoal"
                  : "border border-white/20 hover:border-warm-stone hover:text-warm-stone"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="wait">
            {filtered.map((item, idx) => (
              <motion.div
                layout
                key={`${activeCategory}-${idx}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -8 }}
                className="break-inside-avoid cursor-pointer group relative overflow-hidden"
                onClick={() =>
                  setSelectedImage({ src: item.src, alt: item.alt })
                }
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-auto grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-start p-6">
                  <div>
                    <p className="text-warm-stone text-xs uppercase tracking-wider">
                      {item.category}
                    </p>
                    <p className="text-white text-sm mt-1">{item.alt}</p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <ZoomIn size={20} className="text-white" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <Lightbox
            images={[{ src: selectedImage.src }]}
            initialIndex={0}
            onClose={() => setSelectedImage(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
