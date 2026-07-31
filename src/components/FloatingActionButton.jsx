import { motion } from "framer-motion";
import { MessageSquare } from "lucide-react";

export default function FloatingActionButton() {
  const phoneNumber = "919579999698"; // PIC WhatsApp contact number
  const message = encodeURIComponent("Hello! I am interested in courses at Pune Institute of Cinematics. Please provide details.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <div className="fixed bottom-6 left-6 z-40">
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5, type: "spring" }}
        className="flex items-center group bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-[#25D366]/40 transition-all duration-300 relative"
      >
        <MessageSquare className="w-5 h-5 shrink-0" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-500 ease-out font-poppins text-sm font-semibold tracking-wide whitespace-nowrap">
          Chat on WhatsApp
        </span>
        {/* Pulsing Outer Ring */}
        <span className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-75 pointer-events-none -m-1"></span>
      </motion.a>
    </div>
  );
}
