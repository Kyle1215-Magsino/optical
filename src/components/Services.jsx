import { motion } from "framer-motion";
import { Eye, Glasses, MessageCircle } from "lucide-react";

const services = [
  {
    icon: <Eye className="w-12 h-12 text-primary dark:text-accent" />,
    title: "Eye Examination",
    desc: "Comprehensive vision testing using the latest optical equipment.",
  },
  {
    icon: <Glasses className="w-12 h-12 text-primary dark:text-accent" />,
    title: "Lens Fitting",
    desc: "Precision lens fitting for comfort and crystal-clear vision.",
  },
  {
    icon: <MessageCircle className="w-12 h-12 text-primary dark:text-accent" />,
    title: "Consultation",
    desc: "Personalized guidance from certified eye specialists.",
  },
];

const Services = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950 transition-all duration-700">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-extrabold text-primary dark:text-accent mb-14 tracking-tight"
        >
          Our Services
        </motion.h2>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-10">
          {services.map((s, index) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative p-10 rounded-3xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg shadow-lg hover:shadow-[0_0_30px_rgba(0,200,255,0.3)] dark:hover:shadow-[0_0_40px_rgba(0,200,255,0.4)] border border-gray-200 dark:border-gray-700 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Glow Ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/10 to-accent/10 dark:from-blue-500/10 dark:to-cyan-500/10 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-700"></div>

              {/* Icon */}
              <div className="relative z-10 mb-6 flex justify-center">{s.icon}</div>

              {/* Title */}
              <h3 className="relative z-10 text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                {s.title}
              </h3>

              {/* Description */}
              <p className="relative z-10 text-gray-600 dark:text-gray-300 leading-relaxed">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
