import { motion } from "framer-motion";
import InquiryForm from "../components/InquiryForm";
import { Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react";

export default function Contact() {
  const contactInfo = [
    {
      label: "Call / WhatsApp",
      value: "+91 95799 99698",
      subValue: "+91 93074 43268",
      link: "tel:+919579999698",
      icon: Phone,
    },
    {
      label: "Email Address",
      value: "info@puneinstituteofcinematics.com",
      subValue: "admissions@puneinstituteofcinematics.com",
      link: "mailto:info@puneinstituteofcinematics.com",
      icon: Mail,
    },
    {
      label: "Campus Address",
      value: "Parthavi Emerald, Shop No. 01, Narhe Ambegaon Rd, Narhe, Pune, Maharashtra 411041",
      subValue: "Open in Google Maps",
      link: "https://maps.app.goo.gl/1w9zK2k9sTzTzZzZ8", // placeholder location url
      icon: MapPin,
    },
    {
      label: "Working Hours",
      value: "Monday - Saturday",
      subValue: "10:00 AM - 07:00 PM (Sunday Closed)",
      link: null,
      icon: Clock,
    },
  ];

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
            Contact <span className="text-gradient text-glow">Us</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-sm sm:text-base mt-4 max-w-2xl mx-auto font-sans leading-relaxed"
          >
            Have queries about admissions, fees, or class schedules? Get in touch with our counselors or visit our Pune Narhe campus today.
          </motion.p>
        </div>
      </section>

      {/* Main Content (Contact Details & Form / Maps) */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Details and Map */}
            <div className="space-y-12">
              <div>
                <span className="text-cinemaRed font-poppins font-extrabold text-xs uppercase tracking-widest block">
                  Find Us
                </span>
                <h2 className="font-poppins font-extrabold text-3xl sm:text-4xl text-white uppercase tracking-wide mt-2">
                  Campus Coordinates
                </h2>
                <p className="text-white/60 text-sm mt-3 font-sans leading-relaxed">
                  We are situated in Narhe, Pune. Visit our campus to inspect our lighting studio labs and review student showreel portfolios.
                </p>
              </div>

              {/* Grid of contact details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {contactInfo.map((info, idx) => {
                  const IconComp = info.icon;
                  const isLink = !!info.link;

                  return (
                    <motion.div
                      key={info.label}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      className="glass-card p-5 rounded-2xl border border-white/5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="bg-cinemaRed/10 text-cinemaRed p-2.5 rounded-xl border border-cinemaRed/20 w-fit mb-4">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <h4 className="font-poppins font-bold text-white text-sm uppercase tracking-wide mb-2">
                          {info.label}
                        </h4>
                        <p className="text-white/80 text-sm font-semibold leading-relaxed font-sans break-words">
                          {info.value}
                        </p>
                      </div>
                      {info.subValue && (
                        <div className="mt-4 border-t border-white/5 pt-3">
                          {isLink ? (
                            <a
                              href={info.link}
                              target={info.link.startsWith("http") ? "_blank" : "_self"}
                              rel="noopener noreferrer"
                              className="text-gold hover:text-white text-xs font-semibold font-poppins flex items-center transition-colors duration-300"
                            >
                              <span>{info.subValue}</span>
                              <ExternalLink className="w-3 h-3 ml-1" />
                            </a>
                          ) : (
                            <span className="text-white/40 text-xs font-sans">
                              {info.subValue}
                            </span>
                          )}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Google Maps Embed Frame */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="aspect-video w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative bg-secondary/10"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.8197779374026!2d73.81881767598801!3d18.446487571434382!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc29505dd428b49%3A0xe54ef8529241b212!2sPune%20Institute%20of%20Cinematics!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Pune Institute of Cinematics Location Map"
                ></iframe>
              </motion.div>
            </div>

            {/* Inquiry Form Column */}
            <div className="lg:sticky lg:top-28">
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
