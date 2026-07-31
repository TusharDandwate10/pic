import { motion } from "framer-motion";
import { Star, Video, Award } from "lucide-react";

export default function FacultyCard({ faculty, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-secondary/20 hover:bg-secondary/40 border border-white/5 hover:border-cinemaRed/30 rounded-2xl overflow-hidden transition-all duration-300 shadow-xl"
    >
      {/* Mentor Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={faculty.image}
          alt={faculty.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Cinema Red Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/10 to-transparent"></div>

        {/* Specialization Badge */}
        <div className="absolute bottom-4 left-4 bg-cinemaRed text-white px-3 py-1 rounded-md font-poppins text-xs font-semibold tracking-wider uppercase">
          {faculty.specialization}
        </div>
      </div>

      {/* Faculty Credentials */}
      <div className="p-6">
        <h3 className="font-poppins font-extrabold text-white text-xl tracking-wide group-hover:text-gold transition-colors duration-300">
          {faculty.name}
        </h3>
        <div className="flex items-center space-x-2 text-gold mt-1.5 mb-4">
          <Star className="w-4 h-4 fill-gold text-gold" />
          <span className="font-poppins text-xs font-bold tracking-wider uppercase">
            {faculty.experience} Experience
          </span>
        </div>

        <p className="text-white/60 text-sm leading-relaxed mb-6 font-sans">
          {faculty.bio}
        </p>

        {/* Key Achievements */}
        <div className="border-t border-white/5 pt-4">
          <div className="flex items-center space-x-2 text-white/50 text-xs font-semibold font-poppins uppercase tracking-wider mb-2">
            <Award className="w-4 h-4 text-cinemaRed" />
            <span>Notable Achievements</span>
          </div>
          <ul className="space-y-1">
            {faculty.achievements.map((achievement, idx) => (
              <li key={idx} className="text-white/80 text-xs leading-relaxed flex items-start">
                <span className="text-cinemaRed mr-1.5 font-bold">•</span>
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
