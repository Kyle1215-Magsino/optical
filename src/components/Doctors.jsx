import { motion } from "framer-motion";
import { Stethoscope, Eye, HeartPulse } from "lucide-react";

const doctors = [
  {
    name: "Dr. Sarah Cruz",
    specialty: "Optometrist",
    img: "/doctor1.jpg",
    icon: <Eye className="w-8 h-8 text-primary dark:text-accent" />,
  },
  {
    name: "Dr. John Dela Cruz",
    specialty: "Eye Specialist",
    img: "/doctor2.jpg",
    icon: <Stethoscope className="w-8 h-8 text-primary dark:text-accent" />,
  },
  {
    name: "Dr. Anne Lim",
    specialty: "Vision Therapist",
    img: "/doctor3.jpg",
    icon: <HeartPulse className="w-8 h-8 text-primary dark:text-accent" />,
  },
];

const Doctors = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950 transition-all duration-700">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Section Header */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-extrabold text-primary dark:text-accent mb-14 tracking-tight"
        >
          Meet Our Experts
        </motion.h2>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {doctors.map((doc, index) => (
            <motion.div
              key={doc.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative group bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg border border-gray-200 dark:border-gray-700 rounded-3xl p-8 shadow-lg hover:shadow-[0_0_35px_rgba(0,200,255,0.3)] dark:hover:shadow-[0_0_40px_rgba(0,200,255,0.4)] transition-all duration-500 hover:-translate-y-2"
            >
              {/* Glow Overlay */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/10 to-accent/10 dark:from-blue-500/10 dark:to-cyan-500/10 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-700"></div>

              {/* Doctor Image */}
              <div className="relative z-10 flex flex-col items-center">
                <img
                  src={doc.img}
                  alt={doc.name}
                  className="w-32 h-32 rounded-full object-cover border-4 border-primary/30 dark:border-accent/30 shadow-md"
                />
                <div className="mt-5 mb-3">{doc.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {doc.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {doc.specialty}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Doctors;
