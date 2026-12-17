
import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";

import { navigationLinks } from "../../data/navigation";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(
    document.documentElement.classList.contains("dark")
  );

  const closeMenu = () => setIsMenuOpen(false);

  const toggleTheme = () => {
    const nextTheme = !isDark;

    document.documentElement.classList.toggle("dark", nextTheme);
    localStorage.setItem(
      "asmi-garden-city-theme",
      nextTheme ? "dark" : "light"
    );

    setIsDark(nextTheme);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-[100] h-20 px-4 pt-4 sm:px-6">
      <nav className="mx-auto flex h-16 max-w-[1280px] items-center justify-between rounded-2xl border border-white/60 bg-white/70 px-4 shadow-lg shadow-slate-900/5 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/75 sm:px-6">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white shadow-lg shadow-indigo-600/20">
            A
          </span>

          <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
            Asmi <span className="text-indigo-600 dark:text-indigo-400">Garden City</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 xl:flex">
          {navigationLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/50 text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <Link
            to="/login"
            className="text-sm font-semibold text-slate-800 transition-colors hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="group inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-indigo-700"
          >
            List Your Property
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:bg-indigo-50 dark:text-white dark:hover:bg-white/10"
          >
            {isDark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-indigo-700 dark:bg-white/10 dark:text-white"
          >
            {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-3 max-w-[1280px] rounded-2xl border border-white/60 bg-white/90 p-5 shadow-xl shadow-slate-900/10 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/95"
          >
            <div className="flex flex-col gap-1">
              {navigationLinks.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-200 dark:hover:bg-white/10"
                >
                  {item.label}
                </motion.a>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-3 border-t border-slate-200 pt-4 dark:border-white/10">
              <Link
                to="/login"
                onClick={closeMenu}
                className="flex-1 rounded-xl border border-slate-200 py-3 text-center text-sm font-semibold text-slate-800 dark:border-white/10 dark:text-white"
              >
                Login
              </Link>

              <Link
                to="/signup"
                onClick={closeMenu}
                className="flex-1 rounded-xl bg-indigo-600 py-3 text-center text-sm font-semibold text-white"
              >
                Sign Up
              </Link>
            </div>

            <Link
              to="/signup"
              onClick={closeMenu}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#FF7657] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#f26445]"
            >
              List Your Property
              <ArrowUpRight size={17} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
