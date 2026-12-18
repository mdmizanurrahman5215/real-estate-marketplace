
import { useState } from "react";
import { ArrowRight, Mail } from "lucide-react";

const NewsNewsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email.trim()) return;

    // Newsletter API integration will be added later.
    console.log("Newsletter subscription:", email);

    setEmail("");
  };

  return (
    <section className="bg-slate-950 px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-5xl rounded-3xl border border-white/10 bg-white/5 px-6 py-12 text-center sm:px-12">

        {/* Icon */}
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/10 text-amber-400">
          <Mail size={26} />
        </div>

        {/* Heading */}
        <span className="mt-6 block text-sm font-bold uppercase tracking-[3px] text-amber-400">
          Stay Connected
        </span>

        <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
          Get the Latest Updates
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
          Stay informed about our latest news, project developments
          and upcoming events from Asmi Garden City.
        </p>

        {/* Newsletter Form */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email address"
            aria-label="Email address"
            className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/10 px-5 py-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-amber-400"
          />

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-4 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
          >
            Subscribe
            <ArrowRight size={17} />
          </button>
        </form>

        <p className="mt-4 text-xs text-slate-500">
          Stay updated with the latest news and announcements.
        </p>

      </div>
    </section>
  );
};

export default NewsNewsletter;
