import { motion } from "framer-motion";
import { Camera, Film, MonitorPlay, Users, Clapperboard, Volume2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

// Mapping names to icons
const iconMap = {
  photography: Camera,
  cinematography: Film,
  editing: MonitorPlay,
  acting: Users,
  direction: Clapperboard,
  sound: Volume2,
};

export default function CourseCard({ course, index }) {
  const IconComponent = iconMap[course.icon] || Film;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col h-full"
    >
      {/* Course Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent"></div>

        {/* Floating Duration Tag */}
        <div className="absolute top-4 right-4 bg-cinemaRed/90 backdrop-blur-sm text-white px-3 py-1 rounded-full font-poppins text-xs font-semibold tracking-wide">
          {course.duration}
        </div>
      </div>

      {/* Course Details */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Icon & Title */}
        <div className="flex items-center space-x-3 mb-3">
          <div className="bg-cinemaRed/15 text-cinemaRed p-2 rounded-xl border border-cinemaRed/20">
            <IconComponent className="w-5 h-5" />
          </div>
          <h3 className="font-poppins font-extrabold text-white text-lg tracking-wide group-hover:text-cinemaRed transition-colors duration-300">
            {course.title}
          </h3>
        </div>

        {/* Short Description */}
        <p className="text-white/60 text-sm leading-relaxed mb-6 flex-grow font-sans">
          {course.description}
        </p>

        {/* Action Button */}
        <div className="mt-auto border-t border-white/5 pt-4">
          <Link
            to={`/contact?course=${encodeURIComponent(course.title)}`}
            className="flex items-center justify-between text-gold hover:text-white font-poppins font-bold text-sm tracking-wider transition-colors duration-300 w-full group/btn"
          >
            <span>Learn More / Enroll</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-350 group-hover/btn:translate-x-1.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
