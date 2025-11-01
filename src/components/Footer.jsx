import { Facebook, Instagram, Twitter, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative w-full bg-gradient-to-b from-blue-950 via-blue-900 to-blue-800 dark:from-gray-900 dark:via-gray-950 dark:to-black text-white py-10 mt-auto transition-all duration-700">
      {/* ✨ Decorative Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-cyan-400/20 blur-[120px] rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center flex flex-col items-center gap-6">
        {/* 🔷 Brand */}
        <h2 className="text-2xl font-extrabold bg-gradient-to-r from-white via-cyan-200 to-accent bg-clip-text text-transparent drop-shadow-lg tracking-wide">
          OptiCare Vision Center
        </h2>

        {/* 🌐 Social Icons */}
        <div className="flex gap-6 justify-center">
          {[Facebook, Instagram, Twitter, Mail].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 backdrop-blur-md hover:scale-110"
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </div>

        {/* 🧾 Copyright */}
        <p className="text-sm text-white/80">
          © {new Date().getFullYear()} <span className="font-semibold">OptiCare</span> — All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
