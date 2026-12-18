import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import logo from "../../assets/logo.jpeg";

import {
  ArrowUpRight,
  Building2,
  CalendarDays,
  ChevronDown,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";

import { navigationLinks } from "../../data/navigation";

const Navbar = () => {
  const location = useLocation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPropertiesOpen, setIsPropertiesOpen] = useState(false);

  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  const [isAtTop, setIsAtTop] = useState(() => window.scrollY <= 10);

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY <= 10);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsPropertiesOpen(false);
  }, [location.pathname, location.hash]);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsPropertiesOpen(false);
  };

  const toggleTheme = () => {
    const nextTheme = !isDark;

    document.documentElement.classList.toggle("dark", nextTheme);

    localStorage.setItem(
      "asmi-garden-city-theme",
      nextTheme ? "dark" : "light"
    );

    setIsDark(nextTheme);
  };

  const isActiveRoute = (href) => {
    if (!href) return false;
    if (href === "/") return location.pathname === "/";
    return location.pathname === href || location.pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <header
        className={`fixed inset-x-0 z-[100] px-4 transition-all duration-300 sm:px-6 ${
          isAtTop ? "top-11" : "top-0"
        }`}
      >
        <nav
          className={`mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-4 rounded-2xl border px-4 transition-all duration-300 sm:px-6 ${
            isDark
              ? "border-slate-700/70 bg-slate-950/90 text-white shadow-xl shadow-black/10 backdrop-blur-xl"
              : "border-white/70 bg-white/90 text-slate-900 shadow-lg shadow-slate-900/5 backdrop-blur-xl"
          }`}
        >
          {/* ================= LOGO ================= */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-3"
          >
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl sm:h-16 sm:w-16">
              <img
                src={logo}
                alt="Asmi Garden City Logo"
                className="h-full w-full rounded-2xl object-cover"
              />
            </div>

            <div className="leading-tight">
              <span className="block whitespace-nowrap text-base font-bold tracking-tight sm:text-lg">
                Asmi Garden City
              </span>

              <span className="text-[9px] font-medium uppercase tracking-[2px] text-slate-500 dark:text-slate-400 sm:text-[10px]">
                Building Your Future
              </span>
            </div>
          </Link>

          {/* ================= DESKTOP NAVIGATION + ACTIONS ================= */}
          <div className="hidden items-center gap-5 xl:flex">
            <div className="flex items-center gap-5">
              {navigationLinks.map((item) => {
                const active = isActiveRoute(item.href);

                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => {
                      if (item.submenu) {
                        setIsPropertiesOpen(true);
                      }
                    }}
                    onMouseLeave={() => {
                      if (item.submenu) {
                        setIsPropertiesOpen(false);
                      }
                    }}
                  >
                    {item.submenu ? (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setIsPropertiesOpen((prev) => !prev)
                          }
                          aria-expanded={isPropertiesOpen}
                          className={`flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold transition ${
                            active
                              ? "text-indigo-600 dark:text-indigo-400"
                              : "text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                          }`}
                        >
                          {item.label}

                          <ChevronDown
                            size={15}
                            className={`transition-transform duration-300 ${
                              isPropertiesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence>
                          {isPropertiesOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 10 }}
                              transition={{ duration: 0.2 }}
                              className="absolute left-0 top-full z-50 w-80 pt-5"
                            >
                              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-900/10 dark:border-slate-700 dark:bg-slate-900">
                                <Link
                                  to={item.href || "/properties/city-properties"}
                                  onClick={() => setIsPropertiesOpen(false)}
                                  className="mb-2 flex items-center justify-between rounded-xl bg-indigo-50 px-4 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-400 dark:hover:bg-indigo-500/20"
                                >
                                  Explore All Properties
                                  <ArrowUpRight size={17} />
                                </Link>

                                {item.submenu.map((subItem) => (
                                  <Link
                                    key={subItem.label}
                                    to={subItem.href}
                                    onClick={() => setIsPropertiesOpen(false)}
                                    className="group flex items-start gap-3 rounded-xl px-4 py-3 transition hover:bg-slate-50 dark:hover:bg-slate-800"
                                  >
                                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-indigo-600 transition group-hover:bg-indigo-100 dark:bg-slate-800 dark:text-indigo-400 dark:group-hover:bg-indigo-500/10">
                                      <Building2 size={18} />
                                    </div>

                                    <div>
                                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                                        {subItem.label}
                                      </p>

                                      {subItem.description && (
                                        <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                                          {subItem.description}
                                        </p>
                                      )}
                                    </div>
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        to={item.href}
                        className={`whitespace-nowrap text-sm font-semibold transition ${
                          active
                            ? "text-indigo-600 dark:text-indigo-400"
                            : "text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                        }`}
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Side Actions */}
            <div className="flex shrink-0 items-center gap-3 border-l border-slate-200 pl-5 dark:border-slate-700">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {isDark ? <Sun size={19} /> : <Moon size={19} />}
              </button>

              <Link
                to="/login"
                className="whitespace-nowrap px-1 py-2 text-sm font-semibold text-slate-700 transition hover:text-indigo-600 dark:text-slate-200 dark:hover:text-indigo-400"
              >
                Login
              </Link>

              <Link
                to="/booking"
                className="group inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-indigo-600 px-5 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-indigo-600/30"
              >
                <CalendarDays size={17} />
                Book Now
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>

          {/* ================= MOBILE HEADER ACTIONS ================= */}
          <div className="flex shrink-0 items-center gap-2 xl:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
            >
              {isDark ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white transition hover:bg-indigo-700"
            >
              {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </nav>
      </header>

      {/* ================= MOBILE NAVIGATION ================= */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 z-[105] bg-black/50 backdrop-blur-sm xl:hidden"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                damping: 28,
                stiffness: 250,
              }}
              className="fixed right-0 top-0 z-[110] flex h-dvh w-[85%] max-w-sm flex-col overflow-y-auto border-l border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-950 xl:hidden"
            >
              <div className="mb-8 flex items-center justify-between">
                <Link
                  to="/"
                  onClick={closeMenu}
                  className="flex items-center gap-3"
                >
                  <img
                    src="/src/assets/logo.jpeg"
                    alt="Asmi Garden City Logo"
                    className="h-10 w-10 rounded-lg object-cover"
                  />

                  <span className="font-bold text-slate-900 dark:text-white">
                    Asmi Garden City
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close navigation"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-1 flex-col gap-2">
                {navigationLinks.map((item) => (
                  <div key={item.label}>
                    {item.submenu ? (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setIsPropertiesOpen((prev) => !prev)
                          }
                          aria-expanded={isPropertiesOpen}
                          className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
                        >
                          {item.label}

                          <ChevronDown
                            size={17}
                            className={`transition-transform duration-300 ${
                              isPropertiesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence>
                          {isPropertiesOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="ml-4 border-l border-slate-200 py-2 pl-3 dark:border-slate-700">
                                <Link
                                  to={item.href || "/properties/city-properties"}
                                  onClick={closeMenu}
                                  className="block rounded-lg px-3 py-2.5 text-sm font-bold text-indigo-600 dark:text-indigo-400"
                                >
                                  Explore All Properties
                                </Link>

                                {item.submenu.map((subItem) => (
                                  <Link
                                    key={subItem.label}
                                    to={subItem.href}
                                    onClick={closeMenu}
                                    className="block rounded-lg px-3 py-2.5 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-indigo-400"
                                  >
                                    {subItem.label}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        to={item.href}
                        onClick={closeMenu}
                        className="block rounded-xl px-4 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-indigo-400"
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-8 space-y-3 border-t border-slate-200 pt-6 dark:border-slate-800">
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center rounded-xl border border-slate-200 px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-500 dark:border-slate-700 dark:text-slate-200"
                >
                  Login
                </Link>

                <Link
                  to="/booking"
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  <CalendarDays size={17} />
                  Book Now
                  <ArrowUpRight size={16} />
                </Link>

                <Link
                  to="/list-property"
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-200"
                >
                  List Your Property
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;