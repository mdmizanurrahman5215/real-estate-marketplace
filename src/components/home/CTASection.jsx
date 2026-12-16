
import { motion } from "framer-motion";
import { ArrowRight, Mail, House, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const newsletterSchema = Yup.object({
  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Email address is required"),
});

const CTASection = () => {
  return (
    <section
      id="contact"
      className="bg-[var(--color-background)] px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] bg-[#10172A] px-7 py-16 text-center sm:px-12 md:py-20"
        >
          {/* Decorative Background */}
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-indigo-500/30 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#FF7657]/20 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-indigo-200 backdrop-blur-md">
              <House size={15} />
              Your Next Chapter Starts Here
            </span>

            <h2 className="mt-7 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
              Ready to Find
              <span className="text-[#FF8A70]">
                {" "}Your Perfect Place?
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Explore beautiful properties, discover inspiring locations,
              and take the next step toward a place you can call home.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="/properties"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-indigo-500 px-7 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-400"
              >
                Explore Properties
                <ArrowRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/properties"
                className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20"
              >
                List Your Property
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-16 max-w-3xl text-center"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
            <Mail size={25} />
          </div>

          <h3 className="mt-5 font-serif text-3xl font-bold text-[var(--color-text-primary)] sm:text-4xl">
            Stay in the Loop
          </h3>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[var(--color-text-secondary)] sm:text-base">
            Get the latest property updates, new listings, and real estate
            insights delivered to your inbox.
          </p>

          <Formik
            initialValues={{ email: "" }}
            validationSchema={newsletterSchema}
            onSubmit={(values, { resetForm, setStatus }) => {
              // Demo only: connect an API before collecting real subscriptions.
              setStatus({
                success: `Thanks! ${values.email} has passed the demo subscription flow.`,
              });
              resetForm();
            }}
          >
            {({ isSubmitting, status }) => (
              <Form className="mx-auto mt-8 max-w-xl">
                <div className="flex flex-col gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-2 shadow-sm sm:flex-row">
                  <Field
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    aria-label="Email address"
                    className="min-w-0 flex-1 rounded-xl bg-transparent px-4 py-3 text-sm text-[var(--color-text-primary)] outline-none placeholder:text-[var(--color-text-secondary)]"
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    Subscribe
                    <ArrowRight size={17} />
                  </button>
                </div>

                <ErrorMessage
                  name="email"
                  component="p"
                  className="mt-2 text-left text-sm text-red-500"
                />

                {status?.success && (
                  <p
                    role="status"
                    className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400"
                  >
                    <CheckCircle2 size={17} />
                    {status.success}
                  </p>
                )}
              </Form>
            )}
          </Formik>

          <p className="mt-4 text-xs text-[var(--color-text-secondary)]">
            No spam. Just useful property updates.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
