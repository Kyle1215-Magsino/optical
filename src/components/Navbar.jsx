import { Link, useLocation } from "react-router-dom";
import { Eye, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const Navbar = () => {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Appointment", path: "/appointment" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/70 dark:bg-gray-900/80 backdrop-blur-xl shadow-lg border-b border-white/20 dark:border-gray-700 transition-all duration-500">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-primary dark:text-secondary font-extrabold text-2xl tracking-tight hover:scale-105 transition-transform duration-300"
        >
          <Eye className="w-6 h-6" />
          <span>OptiCare</span>
        </Link>

        {/* Nav Links */}
        <ul className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <li key={item.name} className="relative group">
              <Link
                to={item.path}
                className={`font-medium text-sm uppercase tracking-wide transition-all duration-300 ${
                  location.pathname === item.path
                    ? "text-primary dark:text-secondary"
                    : "text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-secondary"
                }`}
              >
                {item.name}
              </Link>
              <span
                className={`absolute left-0 bottom-0 h-[2px] bg-primary dark:bg-secondary transition-all duration-300 ${
                  location.pathname === item.path
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              ></span>
            </li>
          ))}
        </ul>

        {/* Theme Toggle + CTA */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            aria-label="Toggle Theme"
          >
            {theme === "light" ? (
              <Moon className="w-5 h-5 text-gray-800" />
            ) : (
              <Sun className="w-5 h-5 text-yellow-400" />
            )}
          </button>

          <Link
            to="/appointment"
            className="hidden md:inline-block bg-gradient-to-r from-primary to-secondary text-white font-semibold px-6 py-2 rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Book Now
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
