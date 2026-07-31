import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Users, Video, Briefcase } from "lucide-react";

function AnimatedCounter({ value, duration = 2, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    // Extract numerical value from string if needed
    const end = parseFloat(value);
    if (isNaN(end)) return;

    const totalSteps = 60;
    const stepTime = (duration * 1000) / totalSteps;
    const increment = end / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        // Round to 1 decimal place if input is a float
        setCount(value.includes(".") ? Math.round(start * 10) / 10 : Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-poppins font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
      {count}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  const stats = [
    {
      id: "years",
      label: "Years of Excellence",
      value: "2.5",
      suffix: "+",
      icon: Award,
      desc: "Providing top-tier practical training",
    },
    {
      id: "students",
      label: "Students Trained",
      value: "600",
      suffix: "+",
      icon: Users,
      desc: "Thriving in photography & films",
    },
    {
      id: "experts",
      label: "Industry Mentors",
      value: "12",
      suffix: "+",
      icon: Video,
      desc: "Experienced film professionals",
    },
    {
      id: "placement",
      label: "Placement Support",
      value: "100",
      suffix: "%",
      icon: Briefcase,
      desc: "Real-world portfolio building",
    },
  ];

  return (
    <div className="bg-secondary/40 border-y border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-center text-center p-6 bg-primary/30 border border-white/5 rounded-2xl backdrop-blur-sm"
              >
                <div className="bg-cinemaRed/10 text-cinemaRed p-3.5 rounded-2xl mb-4 border border-cinemaRed/20">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="flex items-center justify-center space-x-0.5 text-glow">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <h3 className="font-poppins font-bold text-white text-base mt-3 leading-snug">
                  {stat.label}
                </h3>
                <p className="text-white/40 text-xs mt-1.5 leading-relaxed">
                  {stat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
