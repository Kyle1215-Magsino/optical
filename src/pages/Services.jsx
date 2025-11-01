import { Eye, Glasses, CalendarCheck, Stethoscope } from "lucide-react";

const services = [
  {
    icon: Eye,
    title: "Comprehensive Eye Exams",
    description:
      "Our expert optometrists use state-of-the-art diagnostic tools to assess your vision and eye health.",
  },
  {
    icon: Glasses,
    title: "Prescription Eyewear",
    description:
      "We provide high-quality lenses and stylish frames that perfectly match your prescription and personality.",
  },
  {
    icon: CalendarCheck,
    title: "Appointment-Based Consultation",
    description:
      "Book online with your preferred optometrist and avoid long waiting times in the clinic.",
  },
  {
    icon: Stethoscope,
    title: "Eye Disease Management",
    description:
      "We help detect and manage conditions like glaucoma, cataracts, and macular degeneration early on.",
  },
];

const Services = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-blue-50 via-white to-blue-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 transition-all duration-700">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold mb-4 bg-gradient-to-r from-blue-900 via-blue-700 to-cyan-400 dark:from-cyan-300 dark:to-white bg-clip-text text-transparent">
          Our Eye Care Services
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-12">
          At OptiCare, your vision is our mission. Explore the services that make us one of the leading optical clinics in the region.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map(({ icon: Icon, title, description }, index) => (
            <div
              key={index}
              className="p-8 bg-white/80 dark:bg-gray-900/60 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-2xl shadow-lg hover:shadow-cyan-500/20 hover:-translate-y-2 transition-all duration-500"
            >
              <div className="flex justify-center mb-4">
                <Icon className="w-10 h-10 text-blue-700 dark:text-cyan-400" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-blue-900 dark:text-cyan-300">
                {title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
