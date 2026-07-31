import { motion } from "framer-motion";
import FacultyCard from "../components/FacultyCard";
import StatsSection from "../components/StatsSection";
import { BookOpen, Award, Sparkles, CheckCircle } from "lucide-react";

const facultyList = [
  {
    name: "Vikram Kapoor",
    specialization: "Cinematography & Camera",
    experience: "15+ Years",
    bio: "Vikram has worked as a Lead Cinematographer on several Bollywood feature films, OTT shows, and commercial advertisements. He specializes in anamorphic shooting, advanced multi-cam lighting rigs, and visual pacing.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600",
    achievements: [
      "Cinematographer for 12+ feature films",
      "Awarded Best Visual Designer at regional film fest",
      "Conducted 50+ camera workshops across India",
    ],
  },
  {
    name: "Sameer Joshi",
    specialization: "Direction & Screenwriting",
    experience: "12+ Years",
    bio: "Sameer is an acclaimed indie film director and writer. He specializes in narrative script layouts, guiding actor performances, staging, and scene breakdowns. He focuses on converting raw stories into expressive frames.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600",
    achievements: [
      "National Award for Best Short Fiction Film",
      "Screenplay writer for multiple web series",
      "Former director at a leading television network",
    ],
  },
  {
    name: "Anjali Deshmukh",
    specialization: "Acting & Screen Presence",
    experience: "10+ Years",
    bio: "Anjali is a professional theater and film actress. She teaches body language, expression delivery, micro-emotions, vocal modulation, and audition preparation to help students establish screen confidence.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600",
    achievements: [
      "Starred in 15+ critically acclaimed plays",
      "Lead actress in multiple Marathi feature films",
      "Audition coach for prominent acting houses",
    ],
  },
];

export default function About() {
  return (
    <div className="pt-24 pb-16">
      {/* Header Banner */}
      <section className="relative py-20 bg-secondary/10 border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-transparent to-primary"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-poppins font-extrabold text-4xl sm:text-5xl uppercase tracking-wider text-white"
          >
            About Our <span className="text-gradient text-glow">Institute</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-sm sm:text-base mt-4 max-w-2xl mx-auto font-sans leading-relaxed"
          >
            Learn filmmaking and photography through practical sets, studio shoots, and live portfolios. We bridge the gap between classroom theory and real film sets.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision cards */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-3xl border border-white/5 relative"
            >
              <div className="bg-cinemaRed/10 text-cinemaRed p-3 rounded-xl border border-cinemaRed/20 w-fit mb-5">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="font-poppins font-extrabold text-white text-xl tracking-wide mb-4">
                OUR MISSION
              </h3>
              <p className="text-white/70 text-sm leading-relaxed font-sans">
                Our mission is to democratize high-end cinematic education. By focusing purely on **100% hands-on practical shoots**, 
                we ensure students acquire the real-world skills required to work on feature films, ads, YouTube channels, and OTT content. We bypass abstract theories to prioritize direct shooting, editing, and staging.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-3xl border border-white/5 relative"
            >
              <div className="bg-cinemaRed/10 text-cinemaRed p-3 rounded-xl border border-cinemaRed/20 w-fit mb-5">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-poppins font-extrabold text-white text-xl tracking-wide mb-4">
                OUR VISION
              </h3>
              <p className="text-white/70 text-sm leading-relaxed font-sans">
                We envision the Pune Institute of Cinematics as the premium breeding ground for the next generation of visual storytellers. 
                Our vision is to empower aspiring artists from all walks of life to build self-sustaining careers in the creative industry through robust portfolios, professional mentoring, and placement-driven practical batches.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats container */}
      <StatsSection />

      {/* Detailed Story Section */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <span className="text-cinemaRed font-poppins font-extrabold text-xs uppercase tracking-widest block">
                Our Story & Philosophy
              </span>
              <h2 className="font-poppins font-extrabold text-3xl sm:text-4xl text-white uppercase tracking-wide">
                Building Careers in Cinematics Since Day One
              </h2>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed font-sans">
                Pune Institute of Cinematics was established with a singular idea: **filmmaking is a craft of the hands, not just the eyes.** 
                Traditional academic degrees consume years with abstract historical studies. We offer 30-day intensive batches loaded with active shooting workshops.
              </p>
              <p className="text-white/60 text-sm leading-relaxed font-sans">
                Over the past 2.5+ years, we have successfully trained over 600+ students, helping them find placement supports and start freelancing. 
                Our students are equipped to build frames, balance lighting temperatures, stage actor blocks, edit timelines, and mix soundtracks from scratch.
              </p>

              {/* Checklist points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  "100% Practical Field Shoots",
                  "Advanced Camera & Lights",
                  "Affordable Fee Structure",
                  "Portfolio Showreel Building",
                  "Active Industry Placement",
                  "Mentorship by Veterans",
                ].map((item) => (
                  <div key={item} className="flex items-center space-x-2 text-sm text-white/80 font-sans">
                    <CheckCircle className="w-4.5 h-4.5 text-cinemaRed shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Visual Screen */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-3xl overflow-hidden border border-white/5 shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=800"
                alt="Audio sound mixing suite"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Faculty Team Section */}
      <section className="py-24 bg-secondary/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-cinemaRed font-poppins font-extrabold text-xs uppercase tracking-widest mb-2 block">
              Academic Mentors
            </span>
            <h2 className="font-poppins font-extrabold text-3xl sm:text-4xl uppercase tracking-wide text-white">
              Meet Our Professional Faculty
            </h2>
            <p className="text-white/60 text-sm mt-3 font-sans">
              Learn from active industry professionals who direct projects, shoot advertising campaigns, and master editor workstations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facultyList.map((faculty, idx) => (
              <FacultyCard key={faculty.name} faculty={faculty} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
