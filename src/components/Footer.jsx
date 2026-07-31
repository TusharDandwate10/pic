import { Link } from "react-router-dom";
import { Film, Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-primary border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo & Description */}
          <div className="flex flex-col space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-cinemaRed text-white p-2 rounded-lg flex items-center justify-center">
                <Film className="w-5 h-5" />
              </div>
              <div>
                <span className="font-poppins font-extrabold text-lg tracking-wider text-white block leading-none">
                  PUNE INSTITUTE
                </span>
                <span className="text-[9px] uppercase font-bold tracking-widest text-gold block mt-0.5">
                  Of Cinematics
                </span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed font-sans pt-2">
              Transforming passion into profession with 100% practical training and real on-shoot experience. Elevate your cinematic journey under the guidance of industry pioneers.
            </p>
            <div className="flex items-center space-x-4 pt-4">
              <a
                href="https://www.instagram.com/pune_institute_of_cinematics"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-secondary text-white hover:text-cinemaRed hover:bg-white/10 p-2.5 rounded-full transition-all duration-300"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="#"
                className="bg-secondary text-white hover:text-cinemaRed hover:bg-white/10 p-2.5 rounded-full transition-all duration-300"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0 -5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="#"
                className="bg-secondary text-white hover:text-cinemaRed hover:bg-white/10 p-2.5 rounded-full transition-all duration-300"
                aria-label="Youtube"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0 -1.95 -1.96C18.88 4 12 4 12 4s-6.88 0 -8.59 0.46A2.78 2.78 0 0 0 1.46 6.42C1 8.12 1 12 1 12s0 3.88 0.46 5.58a2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59 -0.46a2.78 2.78 0 0 0 1.95 -1.96C23 15.88 23 12 23 12s0 -3.88 -0.46 -5.58z" />
                  <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-poppins font-semibold text-white tracking-wider text-base uppercase mb-6 relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-8 after:h-0.5 after:bg-cinemaRed">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Courses", path: "/courses" },
                { name: "Admissions", path: "/admissions" },
                { name: "Gallery", path: "/gallery" },
                { name: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-white/60 hover:text-cinemaRed text-sm transition-colors duration-300 flex items-center"
                  >
                    <span className="mr-2">›</span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses Links */}
          <div>
            <h4 className="font-poppins font-semibold text-white tracking-wider text-base uppercase mb-6 relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-8 after:h-0.5 after:bg-cinemaRed">
              Our Courses
            </h4>
            <ul className="space-y-3">
              {[
                "Photography & Cinematography",
                "Direction & Screenwriting",
                "Acting & Performance",
                "Video & Film Editing",
                "Sound Design & Audio Mix",
                "Professional Portfolio Building",
              ].map((course) => (
                <li key={course}>
                  <Link
                    to="/courses"
                    className="text-white/60 hover:text-cinemaRed text-sm transition-colors duration-300 flex items-center"
                  >
                    <span className="mr-2">›</span>
                    {course}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="font-poppins font-semibold text-white tracking-wider text-base uppercase mb-6 relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-8 after:h-0.5 after:bg-cinemaRed">
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm">
                <MapPin className="w-5 h-5 text-cinemaRed shrink-0 mt-0.5" />
                <span className="text-white/60 leading-relaxed">
                  Parthavi Emerald, Shop No. 01, Narhe Ambegaon Rd, Narhe, Pune, Maharashtra 411041
                </span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <Phone className="w-5 h-5 text-cinemaRed shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+919579999698" className="text-white/60 hover:text-cinemaRed transition-colors">
                    +91 95799 99698
                  </a>
                  <a href="tel:+919307443268" className="text-white/60 hover:text-cinemaRed transition-colors">
                    +91 93074 43268
                  </a>
                </div>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <Mail className="w-5 h-5 text-cinemaRed shrink-0" />
                <a href="mailto:info@puneinstituteofcinematics.com" className="text-white/60 hover:text-cinemaRed transition-colors">
                  info@puneinstituteofcinematics.com
                </a>
              </li>
              <li className="flex items-center space-x-3 text-sm text-white/40">
                <Clock className="w-5 h-5 text-cinemaRed shrink-0" />
                <span>Mon - Sat: 10:00 AM - 7:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-white/40 text-xs text-center md:text-left">
            &copy; {currentYear} Pune Institute Of Cinematics. All Rights Reserved.
          </p>
          <div className="flex space-x-6 text-xs text-white/40">
            <Link to="/admissions" className="hover:text-cinemaRed transition-colors">Privacy Policy</Link>
            <Link to="/admissions" className="hover:text-cinemaRed transition-colors">Terms of Admission</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
