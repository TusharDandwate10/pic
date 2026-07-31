import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Play, ArrowRight, Camera, Monitor, Award, Film, Users, ShieldCheck, Cpu, Library } from "lucide-react";
import StatsSection from "../components/StatsSection";
import CourseCard from "../components/CourseCard";
import TestimonialCarousel from "../components/TestimonialCarousel";
import heroBg from "../assets/hero_bg.png";
import cinematographyImg from "../assets/cinematography.png";

// Sample courses for preview (3 items)
const previewCourses = [
  {
    title: "Cinematography & Lighting",
    description: "Master cinema camera rigs, lenses, lighting styles, camera movements, and shot compositions in practical live studio environments.",
    image: cinematographyImg,
    duration: "30 Days Course",
    icon: "cinematography",
  },
  {
    title: "Direction & Screenwriting",
    description: "Learn script structures, character building, staging, crew management, and the visual storytelling techniques used by master directors.",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800",
    duration: "30 Days Course",
    icon: "direction",
  },
  {
    title: "Video Editing & Color Grading",
    description: "Develop professional post-production skills in premiere timelines, cut-pacing, sound mixing, and DaVinci color wheels.",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800",
    duration: "30 Days Course",
    icon: "editing",
  },
];

// Why Choose Us features
const features = [
  {
    title: "Experienced Faculty",
    description: "Learn directly from active industry directors, photographers, and editors with decades of screen experience.",
    icon: Users,
  },
  {
    title: "100% Practical Training",
    description: "No boring lectures. 100% hands-on training with real cameras, lights, and editing workstations.",
    icon: Camera,
  },
  {
    title: "Hands-on Projects",
    description: "Write, direct, shoot, and edit your own projects. Graduate with a high-end personal showreel.",
    icon: Film,
  },
  {
    title: "Affordable Fees",
    description: "Premium film academy training at highly accessible fee structures, complete with installment options.",
    icon: Award,
  },
  {
    title: "Studio & Studio Shoots",
    description: "Get real experience inside professional shooting studios, working with professional talent and setups.",
    icon: Library,
  },
  {
    title: "Career Guidance & Support",
    description: "Personalized mentorship to help build your portfolio, secure internships, and launch a creative career.",
    icon: ShieldCheck,
  },
];

export default function Home() {
  return (
    <div className="relative overflow-x-hidden">
      {/* 1. Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Cinematic Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroBg}
            alt="Cinematic camera setup"
            className="w-full h-full object-cover object-center scale-105 filter brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-transparent to-primary/40"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center mb-6"
          >
            <span className="inline-flex items-center space-x-2 bg-cinemaRed/25 border border-cinemaRed/30 px-4 py-1.5 rounded-full text-gold font-poppins text-xs font-semibold uppercase tracking-widest shadow-md">
              <Play className="w-3.5 h-3.5 fill-gold animate-pulse" />
              <span>Enrollments Open for 2026 Batch</span>
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-poppins font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white leading-tight uppercase"
          >
            Turn Your Passion for Cinema <br />
            <span className="text-gradient text-glow">Into a Professional Career</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-white/70 text-base sm:text-lg md:text-xl max-w-3xl mx-auto mt-6 leading-relaxed"
          >
            Pune Institute of Cinematics provides 100% practical, hands-on filmmaking and photography training. 
            Learn to guide the viewer's eye, capture raw emotion, and color stories with industry experts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 px-4"
          >
            <Link
              to="/admissions"
              className="w-full sm:w-auto bg-cinemaRed hover:bg-cinemaRed/95 text-white font-poppins font-bold text-base px-8 py-4 rounded-full shadow-lg hover:shadow-cinemaRed/40 transition-all duration-300 hover:-translate-y-0.5"
            >
              Start Learning
            </Link>
            <Link
              to="/courses"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/15 text-white border border-white/20 font-poppins font-semibold text-base px-8 py-4 rounded-full transition-all duration-300 hover:-translate-y-0.5"
            >
              Explore Courses
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
          <span className="text-white/40 text-[10px] uppercase font-bold tracking-widest mb-2 font-poppins">
            Scroll Down
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-5 h-8 border-2 border-white/20 rounded-full flex justify-center pt-1"
          >
            <div className="w-1.5 h-1.5 bg-cinemaRed rounded-full"></div>
          </motion.div>
        </div>
      </section>

      {/* 2. Stats Section */}
      <StatsSection />

      {/* 3. About Brief Section */}
      <section className="py-24 bg-primary relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Visual Side */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl overflow-hidden border border-white/5 shadow-2xl group"
            >
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800"
                alt="Student behind camera"
                className="w-full h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent"></div>
              {/* Play Badge overlay */}
              <div className="absolute bottom-6 left-6 glass-card p-4 rounded-2xl flex items-center space-x-3 max-w-xs border border-white/10">
                <div className="w-10 h-10 rounded-full bg-cinemaRed flex items-center justify-center shrink-0">
                  <Film className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-poppins font-bold text-sm text-white">100% Practical Sets</h4>
                  <p className="text-[10px] text-white/50 leading-normal">Building raw skills through active shoots.</p>
                </div>
              </div>
            </motion.div>

            {/* Copy Side */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col space-y-6"
            >
              <span className="text-cinemaRed font-poppins font-extrabold text-xs uppercase tracking-widest relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-8 after:h-0.5 after:bg-cinemaRed block w-fit">
                Who We Are
              </span>
              <h2 className="font-poppins font-extrabold text-3xl sm:text-4xl uppercase leading-tight text-white tracking-wide">
                Where Passion Meets Creative Craft
              </h2>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed font-sans">
                At the **Pune Institute of Cinematics**, we believe that cinematography, direction, and acting cannot be taught inside rigid classrooms. 
                Our pedagogy centers around real on-shoot setups, professional lights, cameras, and colors.
              </p>
              <p className="text-white/60 text-sm leading-relaxed font-sans">
                Whether it is understanding the power of compositions, handling anamorphic frameworks, or mastering post-production tools, 
                our 30-day crash courses provide the ultimate acceleration to render you industry-ready.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Link
                  to="/about"
                  className="bg-cinemaRed hover:bg-cinemaRed/95 text-white px-6 py-3 rounded-full font-poppins font-bold text-sm tracking-wide shadow-md transition-all duration-300 flex items-center group"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <div className="text-white/40 text-xs py-2">
                  Notice: Once admission is confirmed, it is non-transferable under any circumstances.
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Course Preview Showcase */}
      <section className="py-24 bg-secondary/20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="max-w-xl">
              <span className="text-cinemaRed font-poppins font-extrabold text-xs uppercase tracking-widest mb-2 block">
                Featured Programs
              </span>
              <h2 className="font-poppins font-extrabold text-3xl sm:text-4xl text-white uppercase tracking-wide">
                Learn the Language of Visuals
              </h2>
              <p className="text-white/60 text-sm mt-3 font-sans leading-relaxed">
                Explore our high-impact professional courses designed to teach you scriptwriting, composition, frame balance, post-production editing, and sound design.
              </p>
            </div>
            <div className="mt-6 md:mt-0">
              <Link
                to="/courses"
                className="inline-flex items-center text-gold hover:text-white font-poppins font-bold tracking-wide text-sm transition-colors group"
              >
                <span>View All Courses</span>
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {previewCourses.map((course, idx) => (
              <CourseCard key={course.title} course={course} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us Section */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-cinemaRed font-poppins font-extrabold text-xs uppercase tracking-widest mb-2 block">
              Institute Perks
            </span>
            <h2 className="font-poppins font-extrabold text-3xl sm:text-4xl uppercase tracking-wide text-white">
              Why Choose Pune Institute of Cinematics
            </h2>
            <p className="text-white/60 text-sm mt-3 font-sans">
              We design paths that accelerate entry into filmmaking, production, advertising, and OTT platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card p-6 sm:p-8 rounded-2xl hover:border-cinemaRed/20 transition-all duration-300"
                >
                  <div className="bg-cinemaRed/10 text-cinemaRed p-3 rounded-xl border border-cinemaRed/20 w-fit mb-5">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="font-poppins font-extrabold text-white text-base tracking-wide mb-2.5">
                    {feature.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed font-sans">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Video Showcase / Student Life Highlight */}
      <section className="py-24 bg-secondary/15 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-3xl p-8 sm:p-12 border border-white/5 relative overflow-hidden flex flex-col lg:flex-row items-center gap-12">
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-cinemaRed/5 rounded-full blur-3xl"></div>

            <div className="lg:w-1/2 space-y-6 relative z-10">
              <span className="text-cinemaRed font-poppins font-extrabold text-xs uppercase tracking-widest block">
                Practical Sets
              </span>
              <h2 className="font-poppins font-extrabold text-3xl sm:text-4xl text-white uppercase tracking-wide leading-tight">
                Get Real Shooting Experience
              </h2>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed font-sans">
                Our students don't just sit in classrooms. They visit actual film shoots, model photography sessions, and creative event layouts. 
                They handle professional lighting systems, dolly tracks, camera stabilizers, and post-production software workflows.
              </p>
              <div className="pt-2">
                <Link
                  to="/gallery"
                  className="bg-cinemaRed hover:bg-cinemaRed/95 text-white font-poppins font-bold text-sm px-6 py-3.5 rounded-full shadow-md transition-all duration-300 inline-flex items-center"
                >
                  <span>Explore Gallery</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>

            <div className="lg:w-1/2 w-full relative">
              {/* Cinematic Mock Screen */}
              <div className="aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative group bg-black">
                <img
                  src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800"
                  alt="Post production video timeline"
                  className="w-full h-full object-cover filter brightness-75 group-hover:scale-102 transition-transform duration-500"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-cinemaRed text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-350 cursor-pointer">
                    <Play className="w-6 h-6 fill-white ml-1" />
                  </div>
                </div>
                {/* Visual labels overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-primary/80 backdrop-blur-sm p-3 border border-white/5 rounded-xl flex items-center justify-between">
                  <span className="font-poppins text-xs font-semibold text-white tracking-wide">
                    Live Workshop Showcase
                  </span>
                  <span className="text-[10px] font-bold text-cinemaRed bg-cinemaRed/15 px-2 py-0.5 rounded uppercase font-poppins tracking-wider">
                    01:45 Min
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Student Testimonials */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-cinemaRed font-poppins font-extrabold text-xs uppercase tracking-widest mb-2 block">
              Success Stories
            </span>
            <h2 className="font-poppins font-extrabold text-3xl sm:text-4xl uppercase tracking-wide text-white">
              What Our Students Say
            </h2>
            <p className="text-white/60 text-sm mt-3 font-sans">
              Real reviews from students who successfully launched their photography and filmmaking careers.
            </p>
          </div>

          <TestimonialCarousel />
        </div>
      </section>

      {/* 8. Call To Action Admissions */}
      <section className="py-20 bg-gradient-to-r from-secondary/50 via-cinemaRed/10 to-secondary/50 border-t border-white/5 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/20 backdrop-blur-[1px] -z-10"></div>
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="font-poppins font-extrabold text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight leading-tight">
            Ready to Begin Your Cinematic Journey?
          </h2>
          <p className="text-white/70 text-sm sm:text-base max-w-xl mx-auto mt-4 leading-relaxed font-sans">
            Enroll in our 30-day practical filmmaking, editing, and photography batches. Learn the tools, build a robust showreel, and get industry ready.
          </p>
          <div className="mt-8">
            <Link
              to="/admissions"
              className="bg-cinemaRed hover:bg-cinemaRed/95 text-white font-poppins font-bold text-base px-8 py-4 rounded-full shadow-lg hover:shadow-cinemaRed/40 transition-all duration-300 hover:-translate-y-0.5 inline-block"
            >
              Apply Online Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
