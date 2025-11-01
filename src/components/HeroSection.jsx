import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Eye } from "lucide-react";
import heroImg from "../assets/optical-hero.jpg"; // 👈 update path & filename to match your image

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-secondary to-blue-400 text-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-32 pb-28 mt-16 transition-all duration-700">
      {/* 🔮 Glowing Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute -top-32 -left-20 w-[400px] h-[400px] bg-cyan-300/30 dark:bg-blue-900/30 blur-[140px] rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-200/20 dark:bg-cyan-700/20 blur-[180px] rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-20">
        {/* ✨ Text Section */}
        <motion.div
          className="flex-1 space-y-8"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/20 dark:bg-gray-700/40 rounded-full backdrop-blur-md shadow-lg">
              <Eye className="w-6 h-6 text-white" />
            </div>
            <span className="uppercase tracking-widest text-white/80 dark:text-gray-300 text-sm font-semibold">
              Your Vision, Our Mission
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight drop-shadow-lg">
            See the World <br />
            <span className="bg-gradient-to-r from-white via-accent to-white bg-clip-text text-transparent dark:from-blue-400 dark:via-cyan-400 dark:to-white">
              in Perfect Clarity.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-white/90 dark:text-gray-300 max-w-lg leading-relaxed">
            Experience precision optical care with advanced eye technology,
            modern facilities, and compassionate specialists who focus on your
            vision health.
          </p>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/appointment"
              className="inline-flex items-center gap-2 bg-white text-primary dark:bg-gray-800 dark:text-accent font-semibold px-8 py-4 rounded-2xl shadow-[0_0_20px_rgba(255,255,255,0.3)] dark:shadow-[0_0_25px_rgba(0,200,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.6)] dark:hover:shadow-[0_0_40px_rgba(0,200,255,0.6)] hover:bg-accent transition-all duration-300"
            >
              Book Appointment
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </motion.div>

        {/* 🖼️ Hero Image Section */}
        <motion.div
          className="flex-1 flex justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          <div className="relative group">
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-r from-cyan-300 to-blue-500 dark:from-blue-600 dark:to-cyan-700 opacity-40 blur-2xl group-hover:opacity-70 transition-all duration-500"></div>

            <img
              src={heroImg}
              alt="Optical Care"
              className="relative w-full max-w-md md:max-w-lg rounded-[2rem] shadow-2xl border border-white/30 dark:border-gray-700 group-hover:scale-105 transition-transform duration-700 object-cover"
            />
          </div>
        </motion.div>
      </div>

      {/* 🌟 Floating Glow Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-2 h-2 bg-white dark:bg-cyan-300 rounded-full animate-pulse blur-sm"></div>
        <div className="absolute bottom-10 right-20 w-3 h-3 bg-accent dark:bg-blue-500 rounded-full animate-ping"></div>
        <div className="absolute top-40 right-40 w-1.5 h-1.5 bg-white/70 dark:bg-blue-300 rounded-full animate-bounce"></div>
      </div>
    </section>
  );
};

export default HeroSection;
