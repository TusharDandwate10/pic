import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, Camera } from "lucide-react";
import cinematographyImg from "../assets/cinematography.png";
import heroBg from "../assets/hero_bg.png";

const galleryCategories = ["All", "Workshops", "Shoots", "Events"];

const galleryItems = [
  {
    id: 1,
    title: "Cinematography Practical Shoot",
    category: "Shoots",
    image: cinematographyImg,
    description: "Students handling high-end camera rigs during an advanced lighting workshop.",
  },
  {
    id: 2,
    title: "Camera Dolly Setup",
    category: "Workshops",
    image: heroBg,
    description: "Demonstration of dolly track leveling and professional camera balancing.",
  },
  {
    id: 3,
    title: "Studio Lighting Workshop",
    category: "Workshops",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=800",
    description: "Mentors explaining three-point studio lighting configurations and grid attachments.",
  },
  {
    id: 4,
    title: "Post-Production Lab",
    category: "Workshops",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800",
    description: "Students editing raw shoot footages and practicing color matching.",
  },
  {
    id: 5,
    title: "Outdoor Model Shoot",
    category: "Shoots",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800",
    description: "Practical outdoor portrait session focusing on exposure balance and subject focus.",
  },
  {
    id: 6,
    title: "Direction Block Setup",
    category: "Shoots",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800",
    description: "Staging actors and planning shot list transitions during a practical direction class.",
  },
  {
    id: 7,
    title: "Cinematic Film Screening",
    category: "Events",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&q=80&w=800",
    description: "Weekly evaluation and screening of student projects and short film submissions.",
  },
  {
    id: 8,
    title: "Fashion Studio Photography",
    category: "Shoots",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800",
    description: "A student practicing fashion framing under professional continuous softbox lighting.",
  },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxImage, setLightboxImage] = useState(null);

  const filteredItems = activeCategory === "All"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div className="pt-24 pb-16">
      {/* Page Header */}
      <section className="relative py-20 bg-secondary/10 border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-transparent to-primary"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-poppins font-extrabold text-4xl sm:text-5xl uppercase tracking-wider text-white"
          >
            Campus <span className="text-gradient text-glow">Gallery</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-sm sm:text-base mt-4 max-w-2xl mx-auto font-sans leading-relaxed"
          >
            A visual overview of our workshops, outdoor shooting sessions, studio lighting practices, and weekly short film screenings.
          </motion.p>
        </div>
      </section>

      {/* Gallery Filter & Grid */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Buttons */}
          <div className="flex flex-wrap justify-center items-center gap-3 mb-16">
            {galleryCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`font-poppins font-semibold text-xs tracking-wider uppercase px-6 py-2.5 rounded-full border transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-cinemaRed border-cinemaRed text-white shadow-lg shadow-cinemaRed/15"
                    : "bg-secondary/40 border-white/10 text-white/70 hover:text-white hover:border-white/20"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Grid Layout */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative h-72 rounded-2xl overflow-hidden border border-white/5 bg-secondary/10 cursor-pointer shadow-lg"
                  onClick={() => setLightboxImage(item)}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                    <span className="text-[10px] font-bold text-cinemaRed bg-cinemaRed/15 border border-cinemaRed/20 px-2.5 py-0.5 rounded-md uppercase font-poppins tracking-wider w-fit mb-2">
                      {item.category}
                    </span>
                    <h3 className="font-poppins font-extrabold text-white text-base tracking-wide leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-white/60 text-[11px] leading-relaxed font-sans mt-1 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="absolute top-4 right-4 bg-primary/80 backdrop-blur-sm text-white p-2 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-primary/95 backdrop-blur-lg flex items-center justify-center p-4 sm:p-6"
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 bg-secondary/80 border border-white/10 text-white p-3 rounded-full hover:bg-cinemaRed hover:text-white transition-colors duration-300 z-50 focus:outline-none"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ duration: 0.3 }}
              className="bg-secondary/30 border border-white/10 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-video w-full overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={lightboxImage.image}
                  alt={lightboxImage.title}
                  className="max-w-full max-h-[70vh] object-contain"
                />
              </div>
              <div className="p-6 md:p-8 bg-primary/90 backdrop-blur-md border-t border-white/5">
                <div className="flex items-center space-x-2">
                  <Camera className="w-4.5 h-4.5 text-cinemaRed" />
                  <span className="font-poppins text-xs font-bold text-cinemaRed uppercase tracking-widest">
                    {lightboxImage.category}
                  </span>
                </div>
                <h2 className="font-poppins font-extrabold text-white text-xl sm:text-2xl mt-2 tracking-wide uppercase">
                  {lightboxImage.title}
                </h2>
                <p className="text-white/60 text-sm leading-relaxed mt-2.5 font-sans">
                  {lightboxImage.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
