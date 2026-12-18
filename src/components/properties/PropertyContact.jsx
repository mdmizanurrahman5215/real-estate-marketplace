
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Send,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

const PropertyContact = ({ property }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const contact = property?.contact;

  if (!contact) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Property Inquiry - ${property.name}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  const inputClass =
    "w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3.5 text-sm text-[var(--color-text-primary)] outline-none transition placeholder:text-[var(--color-text-secondary)] focus:border-amber-500";

  return (
    <section
      id="property-contact"
      className="scroll-mt-28 bg-[var(--color-background)] px-5 py-20 sm:px-8 lg:px-10"
    >
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl bg-slate-950 shadow-2xl lg:grid-cols-[0.8fr_1.2fr]">
        <div className="relative flex flex-col justify-between overflow-hidden p-8 text-white sm:p-12">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl" />

          <div className="relative z-10">
            <span className="text-xs font-bold uppercase tracking-[3px] text-amber-400">
              Let's Connect
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-5xl">
              Make Your
              <span className="block text-amber-400">Next Move.</span>
            </h2>

            <p className="mt-6 text-sm leading-7 text-white/60">
              Interested in {property.name}? Get in touch with our team for
              project information, apartment details and property visits.
            </p>
          </div>

          <div className="relative z-10 mt-12 space-y-5">
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-4 text-sm text-white/80 transition hover:text-amber-400"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-amber-400">
                <Mail size={19} />
              </span>
              {contact.email}
            </a>

            <a
              href={`tel:${contact.phone?.replace(/\s/g, "")}`}
              className="flex items-center gap-4 text-sm text-white/80 transition hover:text-amber-400"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-amber-400">
                <Phone size={19} />
              </span>
              {contact.phone}
            </a>
          </div>
        </div>

        <div className="bg-[var(--color-surface)] p-7 sm:p-12">
          <div className="mb-8">
            <div className="flex items-center gap-2 text-amber-500">
              <CalendarDays size={19} />
              <span className="text-xs font-bold uppercase tracking-[2px]">
                Schedule a Visit
              </span>
            </div>

            <h3 className="mt-3 text-2xl font-bold text-[var(--color-text-primary)]">
              Send Us an Inquiry
            </h3>
          </div>

          {submitted && (
            <div
              role="status"
              className="mb-6 flex items-start gap-3 rounded-xl bg-emerald-500/10 p-4 text-sm text-emerald-600 dark:text-emerald-400"
            >
              <CheckCircle2 size={20} className="shrink-0" />
              Your email application should open with your inquiry details.
              Please send the email to complete your request.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="property-name"
                  className="mb-2 block text-sm font-semibold text-[var(--color-text-primary)]"
                >
                  Full Name *
                </label>
                <input
                  id="property-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="property-email"
                  className="mb-2 block text-sm font-semibold text-[var(--color-text-primary)]"
                >
                  Email Address *
                </label>
                <input
                  id="property-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={inputClass}
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="property-phone"
                className="mb-2 block text-sm font-semibold text-[var(--color-text-primary)]"
              >
                Phone Number *
              </label>
              <input
                id="property-phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+880 1XXXXXXXXX"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label
                htmlFor="property-message"
                className="mb-2 block text-sm font-semibold text-[var(--color-text-primary)]"
              >
                Your Message
              </label>
              <textarea
                id="property-message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us what you are looking for..."
                className={`${inputClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-amber-500 px-6 py-4 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
            >
              Send Inquiry
              <Send size={17} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default PropertyContact;
