import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import SectionTitle from "./SectionTitle";
import { portfolio } from "../data/portfolio";

function Contact() {
  const formRef = useRef();
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      await emailjs.sendForm(
        "service_hpzt3no",
        "template_4b6sofq",
        formRef.current,
        {
          publicKey: "3IJyUY1Mu-JtOYzaU",
        }
      );

      setStatus("Message sent successfully!");
      formRef.current.reset();
    } catch (error) {
      console.log("EmailJS error:", error);
      setStatus("Failed to send message. Try again.");
    }
  };

  return (
    <section id="contact" className="py-20">
      <SectionTitle title="Contact" subtitle="Let's Connect" />

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-lg shadow-cyan-500/5">
          <h3 className="text-2xl font-semibold">Let’s talk</h3>
          <p className="mt-4 max-w-md text-lg leading-8 text-slate-300">
            I’m open to internships, full-time roles, freelance work, and
            interesting project collaborations.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={`mailto:${portfolio.contact.email}`}
              className="rounded-full bg-cyan-400 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-300"
            >
              Email Me
            </a>

            <a
              href={portfolio.contact.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 px-5 py-3 font-medium text-white transition hover:bg-white/5"
            >
              GitHub
            </a>

            <a
              href={portfolio.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 px-5 py-3 font-medium text-white transition hover:bg-white/5"
            >
              LinkedIn
            </a>
          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-slate-900/50 p-4">
            <p className="text-sm text-slate-400">Direct email</p>
            <p className="mt-1 break-all text-slate-200">
              {portfolio.contact.email}
            </p>
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-lg shadow-cyan-500/5"
        >
          <h3 className="text-2xl font-semibold">Send a message</h3>

          <div className="mt-6 space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your name"
              required
              className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400"
            />

            <input
              type="email"
              name="email"
              placeholder="Your email"
              required
              className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400"
            />

            <textarea
              name="message"
              placeholder="Your message"
              rows="7"
              required
              className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400"
            />

            <button
              type="submit"
              className="w-full rounded-full bg-cyan-400 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-300"
            >
              Send Email
            </button>

            {status && <p className="text-sm text-slate-300">{status}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}

export default Contact;