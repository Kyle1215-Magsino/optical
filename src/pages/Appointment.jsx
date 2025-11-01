import { useState } from "react";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { User, Mail, Calendar, Clock, UserCircle2, Send } from "lucide-react";

const MySwal = withReactContent(Swal);

const AppointmentForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    doctor: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const isDark =
      document.documentElement.classList.contains("dark") ||
      window.matchMedia("(prefers-color-scheme: dark)").matches;

    MySwal.fire({
      title: `<span style="font-size: 1.5rem; font-weight: 700;">Appointment Confirmed</span>`,
      html: `
        <div style="font-size: 1rem; line-height: 1.6; text-align: center;">
          <p><strong>${formData.fullName}</strong>, your appointment has been successfully booked.</p>
          <p style="opacity: 0.85;">${formData.doctor || "Doctor not selected"}</p>
          <p style="margin-top: 6px;">${formData.date} — ${formData.time}</p>
        </div>
      `,
      showConfirmButton: true,
      confirmButtonText: "Done",
      background: isDark ? "#0f172a" : "#ffffff",
      color: isDark ? "#e2e8f0" : "#1e293b",
      confirmButtonColor: "transparent",
      customClass: {
        popup: "rounded-3xl shadow-2xl border border-gray-700/30 dark:border-gray-600/40",
        confirmButton:
          "swal2-confirm bg-gradient-to-r from-blue-600 to-cyan-400 text-white font-semibold px-6 py-3 rounded-xl transition-all hover:scale-105",
      },
      buttonsStyling: false,
      showClass: {
        popup: "animate__animated animate__fadeInDown animate__faster",
      },
      hideClass: {
        popup: "animate__animated animate__fadeOutUp animate__faster",
      },
    });

    // Reset form
    setFormData({
      fullName: "",
      email: "",
      doctor: "",
      date: "",
      time: "",
    });
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative max-w-4xl mx-auto mt-20 mb-20 p-10 rounded-3xl 
      bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl 
      shadow-[0_0_30px_rgba(0,0,0,0.15)] 
      border border-white/20 dark:border-gray-700"
    >
      <h2 className="text-3xl font-bold text-center text-primary dark:text-cyan-400 mb-10">
        Appointment Details
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {[
          {
            name: "fullName",
            type: "text",
            label: "Full Name",
            icon: <User className="w-5 h-5 text-cyan-500" />,
            placeholder: "Enter your full name",
          },
          {
            name: "email",
            type: "email",
            label: "Email Address",
            icon: <Mail className="w-5 h-5 text-cyan-500" />,
            placeholder: "Enter your email",
          },
          {
            name: "doctor",
            type: "select",
            label: "Choose Doctor",
            icon: <UserCircle2 className="w-5 h-5 text-cyan-500" />,
            options: [
              { label: "Select a doctor", value: "" },
              { label: "Dr. Sarah Cruz — Optometrist", value: "Dr. Sarah Cruz" },
              { label: "Dr. John Dela Cruz — Eye Specialist", value: "Dr. John Dela Cruz" },
              { label: "Dr. Anne Lim — Vision Therapist", value: "Dr. Anne Lim" },
            ],
          },
          {
            name: "date",
            type: "date",
            label: "Preferred Date",
            icon: <Calendar className="w-5 h-5 text-cyan-500" />,
          },
          {
            name: "time",
            type: "time",
            label: "Preferred Time",
            icon: <Clock className="w-5 h-5 text-cyan-500" />,
          },
        ].map((field) => (
          <div key={field.name} className="relative flex flex-col group">
            <label className="mb-2 font-semibold text-gray-700 dark:text-gray-200 flex items-center gap-2">
              {field.icon}
              {field.label}
            </label>
            {field.type === "select" ? (
              <select
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                required
                className="p-3 rounded-xl border border-gray-300 dark:border-gray-700 
                bg-white/70 dark:bg-gray-800/50 text-gray-900 dark:text-white 
                focus:ring-2 focus:ring-cyan-400 outline-none transition-all hover:shadow-md"
              >
                {field.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={field.type}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                required
                placeholder={field.placeholder || ""}
                className="p-3 rounded-xl border border-gray-300 dark:border-gray-700 
                bg-white/70 dark:bg-gray-800/50 text-gray-900 dark:text-white 
                focus:ring-2 focus:ring-cyan-400 outline-none transition-all 
                hover:shadow-md placeholder-gray-400 dark:placeholder-gray-500"
              />
            )}
          </div>
        ))}
      </div>

      <motion.div
        className="flex justify-center mt-12"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <button
          type="submit"
          className="inline-flex items-center gap-3 bg-gradient-to-r 
          from-blue-600 via-blue-500 to-cyan-400 text-white font-semibold 
          px-10 py-4 rounded-2xl shadow-[0_0_25px_rgba(0,200,255,0.4)] 
          hover:shadow-[0_0_35px_rgba(0,200,255,0.6)] transition-all duration-300"
        >
          <Send className="w-5 h-5" />
          Book Appointment
        </button>
      </motion.div>
    </motion.form>
  );
};

export default AppointmentForm;
