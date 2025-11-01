import { Mail, Phone, MapPin, Clock } from "lucide-react";

const Contact = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-blue-100 via-blue-50 to-white dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 transition-all duration-700">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold mb-6 bg-gradient-to-r from-blue-900 via-blue-700 to-cyan-400 dark:from-cyan-300 dark:to-white bg-clip-text text-transparent">
          Get in Touch With Us
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-12">
          Have questions or need an appointment? Our team is here to assist you with all your vision needs.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="p-6 bg-white/80 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-lg backdrop-blur-md">
            <Mail className="w-8 h-8 text-blue-700 dark:text-cyan-400 mx-auto mb-3" />
            <h4 className="text-lg font-semibold mb-1">Email</h4>
            <p className="text-gray-600 dark:text-gray-400">contact@opticcare.com</p>
          </div>

          <div className="p-6 bg-white/80 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-lg backdrop-blur-md">
            <Phone className="w-8 h-8 text-blue-700 dark:text-cyan-400 mx-auto mb-3" />
            <h4 className="text-lg font-semibold mb-1">Phone</h4>
            <p className="text-gray-600 dark:text-gray-400">(02) 555-1234</p>
          </div>

          <div className="p-6 bg-white/80 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-lg backdrop-blur-md">
            <MapPin className="w-8 h-8 text-blue-700 dark:text-cyan-400 mx-auto mb-3" />
            <h4 className="text-lg font-semibold mb-1">Address</h4>
            <p className="text-gray-600 dark:text-gray-400">
              123 Vision St., Makati City, Philippines
            </p>
          </div>

          <div className="p-6 bg-white/80 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-lg backdrop-blur-md">
            <Clock className="w-8 h-8 text-blue-700 dark:text-cyan-400 mx-auto mb-3" />
            <h4 className="text-lg font-semibold mb-1">Clinic Hours</h4>
            <p className="text-gray-600 dark:text-gray-400">
              Mon – Sat: 9AM – 6PM <br /> Sun: Closed
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
