import { motion } from "framer-motion";
import CourseCard from "../components/CourseCard";
import Accordion from "../components/Accordion";
import { Link } from "react-router-dom";
import { Award, Zap, Smile, BookOpen } from "lucide-react";
import cinematographyImg from "../assets/cinematography.png";

const allCourses = [
  {
    title: "Cinematography & Lighting",
    description: "Learn high-end cinema camera systems, anamorphic lenses, visual composition, camera movements, three-point studio lighting, and color temperatures.",
    image: cinematographyImg,
    duration: "30 Days Batch",
    icon: "cinematography",
  },
  {
    title: "Photography & Studio Lights",
    description: "Master exposure triangles, DSLR settings, outdoor lighting, portrait and fashion photography, landscape composition, and Adobe Lightroom editing.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800",
    duration: "30 Days Batch",
    icon: "photography",
  },
  {
    title: "Video Editing & Post Production",
    description: "Work on actual raw film footage. Master pacing, cut points, dialogue synchronization, Foley sound design, and advanced DaVinci Resolve color grading.",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800",
    duration: "30 Days Batch",
    icon: "editing",
  },
  {
    title: "Film Direction & Screenwriting",
    description: "Master screenplay formats, character arcs, scene staging, actor direction, shot list breakdowns, storyboard concepts, and scheduling.",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800",
    duration: "30 Days Batch",
    icon: "direction",
  },
  {
    title: "Acting & Screen Performance",
    description: "Develop body language, facial expressions, micro-emotions, vocal projection, screen staging, and receive audition-ready coaching.",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800",
    duration: "30 Days Batch",
    icon: "acting",
  },
  {
    title: "Sound Design & Audio Mix",
    description: "Understand sound dynamics, dialogue editing, background scoring, ambient soundscaping, foley recordings, and final surround stereo mixing.",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=800",
    duration: "30 Days Batch",
    icon: "sound",
  },
];

const courseFaqs = [
  {
    question: "What is the duration of each course?",
    answer: "All our foundational and advanced courses are structured as 30-day intensive crash courses, designed specifically to maximize practical field time and hands-on shoots instead of prolonged theoretical classes.",
  },
  {
    question: "Do I need my own equipment or camera to join?",
    answer: "No, you do not need your own camera. Pune Institute of Cinematics provides high-end professional mirrorless and cinema cameras, rigs, studio lights, and editing consoles during your practical classes. However, having your own laptop or basic camera is recommended for self-practice at home.",
  },
  {
    question: "Are there flexible batch timings for working professionals?",
    answer: "Yes, we offer multiple batches throughout the day (Morning: 10:00 AM - 12:00 PM, Afternoon: 2:00 PM - 4:00 PM, and Evening: 5:00 PM - 7:00 PM) from Monday to Saturday to accommodate college students and working professionals.",
  },
  {
    question: "What certification do I receive upon completion?",
    answer: "Upon successfully completing the 30-day course, passing the practical evaluation, and submitting your final showreel project, you will be awarded the official Certificate of Completion in your chosen discipline from the Pune Institute of Cinematics.",
  },
  {
    question: "What is the fee structure and cancellation policy?",
    answer: "Our fees are highly competitive and affordable. We provide standard installment plans during enrollment. Please note: Once admission is confirmed, it shall neither be cancelled nor transferred under any circumstances as per our institutional guidelines.",
  },
];

export default function Courses() {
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
            Explore Our <span className="text-gradient text-glow">Courses</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-sm sm:text-base mt-4 max-w-2xl mx-auto font-sans leading-relaxed"
          >
            Select from our 30-day intensive batches. Accelerate your career in photography, camera operation, editing, and screen acting with hands-on practice.
          </motion.p>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allCourses.map((course, idx) => (
              <CourseCard key={course.title} course={course} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Course Perks/Highlights */}
      <section className="py-20 bg-secondary/20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            <div className="flex flex-col items-center">
              <div className="bg-cinemaRed/15 text-cinemaRed p-4 rounded-full border border-cinemaRed/25 mb-4">
                <Zap className="w-6 h-6" />
              </div>
              <h4 className="font-poppins font-bold text-white text-base tracking-wide uppercase">
                100% Practical Sets
              </h4>
              <p className="text-white/60 text-xs mt-2 leading-relaxed font-sans max-w-xs">
                Learn framing, lighting, editing, and staging directly on live workshops and shoots. No redundant lectures.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="bg-cinemaRed/15 text-cinemaRed p-4 rounded-full border border-cinemaRed/25 mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h4 className="font-poppins font-bold text-white text-base tracking-wide uppercase">
                Industry Portfolios
              </h4>
              <p className="text-white/60 text-xs mt-2 leading-relaxed font-sans max-w-xs">
                Graduating students compile a comprehensive creative showreel to present to production houses and OTT directors.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="bg-cinemaRed/15 text-cinemaRed p-4 rounded-full border border-cinemaRed/25 mb-4">
                <Smile className="w-6 h-6" />
              </div>
              <h4 className="font-poppins font-bold text-white text-base tracking-wide uppercase">
                Flexible Timings
              </h4>
              <p className="text-white/60 text-xs mt-2 leading-relaxed font-sans max-w-xs">
                Multiple batches (Morning, Afternoon, Evening) configured to fit the routines of college students and freelancers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Collapsible section */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-cinemaRed font-poppins font-extrabold text-xs uppercase tracking-widest mb-2 block">
              Curriculum Queries
            </span>
            <h2 className="font-poppins font-extrabold text-3xl sm:text-4xl uppercase tracking-wide text-white">
              Course Frequently Asked Questions
            </h2>
          </div>

          <Accordion items={courseFaqs} />
        </div>
      </section>
    </div>
  );
}
