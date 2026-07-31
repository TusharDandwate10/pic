import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Film, Phone } from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Courses", path: "/courses" },
  { name: "Admissions", path: "/admissions" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact Us", path: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-primary/90 backdrop-blur-md border-b border-white/10 py-3 shadow-lg"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="bg-cinemaRed text-white p-2 rounded-lg flex items-center justify-center transition-transform group-hover:rotate-12 duration-300">
                <Film className="w-6 h-6" />
              </div>
              <div>
                <span className="font-poppins font-extrabold text-xl tracking-wider text-white block leading-none">
                  PUNE INSTITUTE
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-gold block mt-0.5">
                  Of Cinematics
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <div className="flex space-x-6">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.name}
                      to={link.path}
                      className={`relative font-poppins text-sm font-semibold tracking-wide transition-colors duration-300 py-2 ${
                        isActive ? "text-cinemaRed" : "text-white/80 hover:text-white"
                      }`}
                    >
                      {link.name}
                      {isActive && (
                        <motion.div
                          layoutId="activeNavIndicator"
                          className="absolute bottom-0 left-0 w-full h-0.5 bg-cinemaRed"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </Link>
                  );
                })}
              </div>

              {/* Call Action Button */}
              <Link
                to="/admissions"
                className="bg-cinemaRed hover:bg-cinemaRed/95 text-white font-poppins font-semibold text-sm px-5 py-2.5 rounded-full shadow-lg hover:shadow-cinemaRed/20 transition-all duration-300 hover:-translate-y-0.5"
              >
                Apply Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white hover:text-cinemaRed focus:outline-none p-2"
                aria-label="Toggle menu"
                id="mobile-menu-btn"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-40 bg-primary/98 backdrop-blur-lg flex flex-col justify-center px-6 py-12 md:hidden"
          >
            {/* Top Close Bar */}
            <div className="absolute top-5 right-5">
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-cinemaRed p-2"
                aria-label="Close menu"
              >
                <X className="w-7 h-7" />
              </button>
            </div>

            <div className="flex flex-col space-y-6 text-center">
              {navLinks.map((link, idx) => {
                const isActive = location.pathname === link.path;
                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={`font-poppins text-2xl font-bold tracking-wide block ${
                        isActive ? "text-cinemaRed" : "text-white hover:text-gold"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="pt-6 flex flex-col items-center gap-4"
              >
                <Link
                  to="/admissions"
                  onClick={() => setIsOpen(false)}
                  className="w-full max-w-xs bg-cinemaRed hover:bg-cinemaRed/90 text-white font-poppins font-bold py-3.5 rounded-full shadow-lg text-center"
                >
                  Apply Now
                </Link>
                <a
                  href="tel:+919579999698"
                  className="flex items-center space-x-2 text-white/80 hover:text-gold font-poppins text-sm py-2"
                >
                  <Phone className="w-4 h-4 text-cinemaRed" />
                  <span>+91 95799 99698</span>
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
