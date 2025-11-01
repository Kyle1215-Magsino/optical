import { Mail, Phone, MapPin, Send } from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section className="relative py-24 bg-gradient-to-br from-primary via-blue-700 to-accent text-white dark:from-gray-900 dark:via-gray-950 dark:to-black transition-all duration-700 overflow-hidden">
      {/* ✨ Glowing Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-white/10 blur-[160px] rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center space-y-12">
        {/* 🔷 Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-extrabold mb-3">
            Get in <span className="text-accent">Touch</span>
          </h2>
          <p className="text-white/80 text-lg">
            We’d love to hear from you — reach out for appointments, questions, or consultations.
          </p>
        </motion.div>

        {/* 📞 Contact Info */}
        <div className="flex flex-col md:flex-row justify-center gap-12 mt-10">
          <div className="flex flex-col items-center gap-3">
            <Mail className="w-8 h-8 text-accent" />
            <p className="text-lg font-medium">contact@opticare.com</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Phone className="w-8 h-8 text-accent" />
            <p className="text-lg font-medium">(02) 555-1234</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <MapPin className="w-8 h-8 text-accent" />
            <p className="text-lg font-medium">123 Vision St., Makati City</p>
          </div>
        </div>

        {/* 📨 Contact Form */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto mt-16 bg-white/10 dark:bg-white/5 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/20"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="p-4 rounded-xl bg-white/20 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-accent text-white"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-4 rounded-xl bg-white/20 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-accent text-white"
            />
          </div>
          <textarea
            rows="4"
            placeholder="Your Message"
            className="w-full mt-6 p-4 rounded-xl bg-white/20 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-accent text-white"
          ></textarea>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="mt-6 inline-flex items-center justify-center gap-2 bg-accent text-primary font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-[0_0_25px_rgba(255,255,255,0.4)] transition-all"
          >
            Send Message <Send className="w-5 h-5" />
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
