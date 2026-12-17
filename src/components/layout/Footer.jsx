
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Properties", href: "/properties" },
    { label: "Projects", href: "/projects" },
    { label: "About Us", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ];

  const propertyLinks = [
    { label: "Apartments", href: "/properties?type=apartment" },
    { label: "Luxury Villas", href: "/properties?type=villa" },
    { label: "Family Houses", href: "/properties?type=house" },
    { label: "Office Spaces", href: "/properties?type=office" },
    { label: "Commercial", href: "/properties?type=commercial" },
  ];

  const socialLinks = [
    {
      icon: FaFacebookF,
      href: "https://facebook.com",
      label: "Facebook",
    },
    {
      icon: FaInstagram,
      href: "https://instagram.com",
      label: "Instagram",
    },
    {
      icon: FaLinkedinIn,
      href: "https://linkedin.com",
      label: "LinkedIn",
    },
  ];

  return (
    <footer className="bg-[#10172A] text-white">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8 md:pt-20">

        {/* Footer Main Content */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500">
                <span className="text-xl font-bold text-white">A</span>
              </div>

              <span className="text-2xl font-bold tracking-tight">
                Asmi<span className="text-[#FF8A70]"> Garden City</span>
              </span>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-8 text-slate-400">
              Discover exceptional properties, explore inspiring
              neighborhoods, and find a place that feels like home.
            </p>

            {/* Social Links */}
            <div className="mt-7 flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:bg-indigo-500 hover:text-white"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold">Quick Links</h3>

            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}

                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Categories */}
          <div>
            <h3 className="text-lg font-bold">Property Types</h3>

            <ul className="mt-6 space-y-4">
              {propertyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold">Get in Touch</h3>

            <ul className="mt-6 space-y-5">
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <MapPin
                  size={19}
                  className="mt-0.5 shrink-0 text-indigo-400"
                />
                <span>Dhaka, Bangladesh</span>
              </li>

              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Phone
                  size={18}
                  className="shrink-0 text-indigo-400"
                />
                <a
                  href="tel:+8801700000000"
                  className="transition-colors hover:text-white"
                >
                  +880 1700-000000
                </a>
              </li>

              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Mail
                  size={18}
                  className="shrink-0 text-indigo-400"
                />
                <a
                  href="mailto:hello@estateflow.com"
                  className="break-all transition-colors hover:text-white"
                >
                  hello@jamanscity.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            © {currentYear} Jamans City. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-6 text-sm text-slate-500">
            <Link
              to="/privacy-policy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="transition-colors hover:text-white"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;