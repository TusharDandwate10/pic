import { motion } from "framer-motion";
import InquiryForm from "../components/InquiryForm";
import { UserCheck, HelpCircle, FileCheck, Film, AlertTriangle } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Submit Application",
    description: "Fill out the online quick inquiry form or visit our Pune Narhe campus to specify your preferred course and batch timings.",
    icon: FileCheck,
  },
  {
    number: "02",
    title: "Counseling Session",
    description: "Attend a detailed orientation with our expert faculty to discuss course outlines, batches, and career paths.",
    icon: HelpCircle,
  },
  {
    number: "03",
    title: "Confirm Admission",
    description: "Secure your seat by submitting the required documentation and registering via our flexible fee payment plans.",
    icon: UserCheck,
  },
  {
    number: "04",
    title: "Start Practical Shoots",
    description: "Receive your student badge, join your designated batch, get your hands on cameras, and begin live workshops.",
    icon: Film,
  },
];

export default function Admissions() {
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
            Admission <span className="text-gradient text-glow">Process</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-sm sm:text-base mt-4 max-w-2xl mx-auto font-sans leading-relaxed"
          >
            Start your filmmaking and photography career with our simple step-by-step admissions structure. Learn the tools from our experts.
          </motion.p>
        </div>
      </section>

      {/* Main Content Split (Timeline & Inquiry Form) */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Timeline Column */}
            <div className="space-y-12">
              <div>
                <span className="text-cinemaRed font-poppins font-extrabold text-xs uppercase tracking-widest block">
                  Enrolling in 4 Steps
                </span>
                <h2 className="font-poppins font-extrabold text-3xl sm:text-4xl text-white uppercase tracking-wide mt-2">
                  Your Path to Film Industry
                </h2>
                <p className="text-white/60 text-sm mt-3 font-sans leading-relaxed">
                  Below is the step-by-step timeline of our onboarding structure. We make sure every student finds their right cinematic discipline before batches start.
                </p>
              </div>

              {/* Steps Layout */}
              <div className="space-y-8 relative before:absolute before:top-4 before:bottom-4 before:left-7 before:w-0.5 before:bg-white/5">
                {steps.map((step, idx) => {
                  const IconComp = step.icon;
                  return (
                    <motion.div
                      key={step.number}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className="flex items-start space-x-6 relative"
                    >
                      <div className="bg-secondary border border-white/10 text-white w-14 h-14 rounded-full flex items-center justify-center shrink-0 z-10 shadow-lg group hover:border-cinemaRed transition-colors duration-300">
                        <IconComp className="w-5 h-5 text-gold group-hover:text-cinemaRed" />
                      </div>
                      <div className="pt-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-poppins font-extrabold text-xs text-cinemaRed">
                            Step {step.number}
                          </span>
                          <h3 className="font-poppins font-extrabold text-white text-lg tracking-wide uppercase">
                            {step.title}
                          </h3>
                        </div>
                        <p className="text-white/60 text-sm mt-2 leading-relaxed font-sans">
                          {step.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Warning/Refund Policy Alert */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-cinemaRed/10 border border-cinemaRed/25 p-5 rounded-2xl flex items-start space-x-4"
              >
                <AlertTriangle className="w-6 h-6 text-cinemaRed shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-poppins font-bold text-white text-sm uppercase tracking-wide">
                    Admission Confirmation Policy
                  </h4>
                  <p className="text-white/70 text-xs mt-1.5 leading-relaxed font-sans">
                    Once admission is confirmed and registration is finalized, it shall **neither be cancelled nor transferred** under any circumstances. Please clarify all batch timings and installment options during counseling.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Form Column */}
            <div className="lg:sticky lg:top-28">
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
