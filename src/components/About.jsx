import SectionTitle from "./SectionTitle";
import { portfolio } from "../data/portfolio";

function About() {
  return (
    <section id="about" className="py-20">
      <SectionTitle title="About Me" subtitle="Introduction" />

      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-lg shadow-cyan-500/5">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">
            Who I Am
          </p>
          <h3 className="mt-3 text-3xl font-bold">Builder first, learner always.</h3>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            {portfolio.about}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-cyan-400">Focus</p>
            <p className="mt-2 text-lg font-semibold">Full-stack development</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              Building web apps with Java, Spring Boot, React, and databases.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-cyan-400">Strength</p>
            <p className="mt-2 text-lg font-semibold">Real projects</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              I learn best by building useful apps and improving them step by step.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-cyan-400">Interest</p>
            <p className="mt-2 text-lg font-semibold">Backend systems</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              I enjoy APIs, business logic, validation, and clean data flow.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-cyan-400">Goal</p>
            <p className="mt-2 text-lg font-semibold">Software role</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              I want to grow as a developer and contribute to meaningful products.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;