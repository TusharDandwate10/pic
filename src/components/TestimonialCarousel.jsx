import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Akash Sharma",
    course: "Cinematography & Video Editing",
    rating: 5,
    text: "Joining PIC was the best decision of my life. The 100% practical approach with actual live shooting sessions helped me understand the camera details. Today, I'm working as a freelance cinematographer in Pune, earning doing what I love!",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
  },
  {
    name: "Priya Deshmukh",
    course: "Professional Photography",
    rating: 5,
    text: "The mentors are outstanding! They explain everything from camera settings to framing and lighting. The studio practice is hands-on. I highly recommend this institute to anyone seeking real film industry skills.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
  },
  {
    name: "Rahul Mehta",
    course: "Film Direction",
    rating: 5,
    text: "Amazing learning experience. Within 30 days, my perspective on composition, storytelling, and visual harmony completely changed. The guidance on building a portfolio is excellent. I'm already scripting my second short film!",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
  },
  {
    name: "Sneha Patil",
    course: "Video Editing",
    rating: 5,
    text: "Post-production training is superb. We worked on actual shoot footage, learning color grading, cut-points, and sound syncing. The lab environment is great, and the fees are highly affordable compared to other institutes.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200",
  },
];

export default function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const variants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  const current = testimonials[activeIndex];

  return (
    <div className="relative max-w-4xl mx-auto px-4 py-8">
      {/* Background Quote Icon */}
      <div className="absolute top-0 left-6 text-cinemaRed/5 pointer-events-none">
        <Quote className="w-48 h-48 -rotate-12" />
      </div>

      <div className="relative overflow-hidden min-h-[320px] flex items-center justify-center">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={activeIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="w-full flex flex-col items-center text-center px-4 md:px-12"
          >
            {/* Stars */}
            <div className="flex space-x-1 justify-center mb-6">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-gold text-gold" />
              ))}
            </div>

            {/* Testimonial Text */}
            <p className="font-sans text-white/80 text-lg md:text-xl italic leading-relaxed mb-8 max-w-2xl">
              "{current.text}"
            </p>

            {/* Avatar & Name */}
            <div className="flex flex-col items-center">
              <img
                src={current.avatar}
                alt={current.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-cinemaRed mb-3 shadow-lg"
              />
              <h4 className="font-poppins font-extrabold text-white text-base tracking-wide">
                {current.name}
              </h4>
              <span className="text-gold font-poppins text-xs font-semibold tracking-wider uppercase mt-0.5">
                {current.course}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-center items-center space-x-6 mt-8">
        <button
          onClick={handlePrev}
          className="bg-secondary/40 hover:bg-cinemaRed hover:text-white border border-white/10 text-white/60 p-2.5 rounded-full transition-all duration-350 focus:outline-none hover:-translate-x-0.5"
          aria-label="Previous review"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Indicators */}
        <div className="flex space-x-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > activeIndex ? 1 : -1);
                setActiveIndex(idx);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeIndex ? "w-8 bg-cinemaRed" : "w-2 bg-white/20"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="bg-secondary/40 hover:bg-cinemaRed hover:text-white border border-white/10 text-white/60 p-2.5 rounded-full transition-all duration-350 focus:outline-none hover:translate-x-0.5"
          aria-label="Next review"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
