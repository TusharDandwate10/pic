import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleIndex = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-4 max-w-3xl mx-auto">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;

        return (
          <div
            key={idx}
            className="border border-white/5 bg-secondary/10 rounded-2xl overflow-hidden transition-all duration-350"
          >
            {/* Header Trigger */}
            <button
              onClick={() => toggleIndex(idx)}
              className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none group"
              aria-expanded={isOpen}
            >
              <span className="font-poppins font-extrabold text-white text-base md:text-lg tracking-wide group-hover:text-cinemaRed transition-colors duration-300">
                {item.question}
              </span>
              <span className="bg-secondary/60 text-white group-hover:bg-cinemaRed group-hover:text-white p-1.5 rounded-lg ml-4 transition-all duration-300">
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>

            {/* Collapsible Content */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="px-5 md:px-6 pb-6 border-t border-white/5 pt-4">
                    <p className="font-sans text-white/60 text-sm leading-relaxed whitespace-pre-line">
                      {item.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
