import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

const coursesList = [
  "Photography & Cinematography",
  "Direction & Screenwriting",
  "Acting & Performance",
  "Video & Film Editing",
  "Sound Design & Audio Mix",
  "Professional Portfolio Building",
];

export default function InquiryForm() {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Set course from query param if available
  useEffect(() => {
    const courseParam = searchParams.get("course");
    if (courseParam) {
      // Find matching course or set custom param
      const matched = coursesList.find((c) => c.toLowerCase().includes(courseParam.toLowerCase()));
      setFormData((prev) => ({ ...prev, course: matched || courseParam }));
    }
  }, [searchParams]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone.replace(/[^0-9]/g, ""))) {
      newErrors.phone = "Please enter a valid 10-digit mobile number";
    }
    if (!formData.course) newErrors.course = "Please select a course";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field-specific error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        course: "",
        message: "",
      });
    }, 1500);
  };

  return (
    <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden">
      {/* Light glow decorative */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-cinemaRed/10 rounded-full blur-3xl -z-10"></div>

      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-5"
            noValidate
          >
            <div>
              <h3 className="font-poppins font-extrabold text-white text-xl tracking-wide">
                Quick Inquiry
              </h3>
              <p className="text-white/60 text-xs mt-1 font-sans">
                Fill out the form below, and our counseling team will get back to you within 24 hours.
              </p>
            </div>

            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-white/80 font-poppins text-xs font-semibold uppercase tracking-wider mb-2">
                Your Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full bg-secondary/30 text-white border rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-350 ${
                  errors.name ? "border-cinemaRed focus:border-cinemaRed" : "border-white/10 focus:border-gold"
                }`}
                placeholder="Enter your full name"
                required
              />
              {errors.name && (
                <p className="flex items-center text-cinemaRed text-xs mt-1.5 font-sans">
                  <AlertCircle className="w-3.5 h-3.5 mr-1" />
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email & Phone grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-white/80 font-poppins text-xs font-semibold uppercase tracking-wider mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full bg-secondary/30 text-white border rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-350 ${
                    errors.email ? "border-cinemaRed focus:border-cinemaRed" : "border-white/10 focus:border-gold"
                  }`}
                  placeholder="name@example.com"
                  required
                />
                {errors.email && (
                  <p className="flex items-center text-cinemaRed text-xs mt-1.5 font-sans">
                    <AlertCircle className="w-3.5 h-3.5 mr-1" />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-white/80 font-poppins text-xs font-semibold uppercase tracking-wider mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full bg-secondary/30 text-white border rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-350 ${
                    errors.phone ? "border-cinemaRed focus:border-cinemaRed" : "border-white/10 focus:border-gold"
                  }`}
                  placeholder="10-digit phone number"
                  required
                />
                {errors.phone && (
                  <p className="flex items-center text-cinemaRed text-xs mt-1.5 font-sans">
                    <AlertCircle className="w-3.5 h-3.5 mr-1" />
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Course Dropdown */}
            <div>
              <label htmlFor="course" className="block text-white/80 font-poppins text-xs font-semibold uppercase tracking-wider mb-2">
                Select Course *
              </label>
              <select
                id="course"
                name="course"
                value={formData.course}
                onChange={handleChange}
                className={`w-full bg-secondary/30 text-white border rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-350 ${
                  errors.course ? "border-cinemaRed focus:border-cinemaRed" : "border-white/10 focus:border-gold"
                }`}
                required
              >
                <option value="" disabled className="bg-primary">Select your cinematic discipline</option>
                {coursesList.map((course) => (
                  <option key={course} value={course} className="bg-primary text-white">
                    {course}
                  </option>
                ))}
              </select>
              {errors.course && (
                <p className="flex items-center text-cinemaRed text-xs mt-1.5 font-sans">
                  <AlertCircle className="w-3.5 h-3.5 mr-1" />
                  {errors.course}
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-white/80 font-poppins text-xs font-semibold uppercase tracking-wider mb-2">
                Message / Queries (Optional)
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                className="w-full bg-secondary/30 text-white border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold transition-all duration-350 resize-none"
                placeholder="Ask us anything about admissions, class timings, batches, fees, etc."
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-cinemaRed hover:bg-cinemaRed/95 text-white font-poppins font-bold text-sm tracking-wide py-3.5 rounded-xl flex items-center justify-center space-x-2 shadow-lg hover:shadow-cinemaRed/25 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none"
            >
              {isSubmitting ? (
                <span>Sending Application...</span>
              ) : (
                <>
                  <span>Submit Inquiry</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center text-center py-12 px-4 space-y-4"
          >
            <div className="bg-[#25D366]/10 text-[#25D366] p-4 rounded-full border border-[#25D366]/20 mb-2">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h3 className="font-poppins font-extrabold text-white text-2xl tracking-wide">
              Inquiry Submitted!
            </h3>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm font-sans">
              Thank you for reaching out to us. Our admissions counselor will get in touch with you shortly.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="bg-secondary text-white hover:text-cinemaRed hover:bg-white/5 border border-white/10 font-poppins font-bold text-xs tracking-wider uppercase px-6 py-2.5 rounded-xl transition-all duration-300"
            >
              Send Another Inquiry
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
