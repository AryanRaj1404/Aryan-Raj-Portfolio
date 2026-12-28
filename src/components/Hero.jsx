import { portfolio } from "../data/portfolio";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] items-center overflow-hidden py-20"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.10),transparent_30%)]" />
      
      <div className="grid w-full items-center gap-12 lg:grid-cols-2">
        <div className="max-w-2xl">
          <p className="mb-4 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
            {portfolio.role}
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Hi, I&apos;m <span className="text-cyan-400">{portfolio.name}</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
            {portfolio.headline}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-cyan-400 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-300"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/15 px-6 py-3 font-medium text-white transition hover:bg-white/5"
            >
              Contact Me
            </a>
            <a
              href="/Aryan_Raj_Resume.pdf" download
              className="rounded-full border border-white/15 px-6 py-3 font-medium text-white transition hover:bg-white/5"
            >
              Resume
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 max-w-xl">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
              <p className="text-2xl font-bold text-cyan-400">160+</p>
              <p className="mt-1 text-sm text-slate-300">LeetCode</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
              <p className="text-2xl font-bold text-cyan-400">6+</p>
              <p className="mt-1 text-sm text-slate-300">Projects</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
              <p className="text-2xl font-bold text-cyan-400">1</p>
              <p className="mt-1 text-sm text-slate-300">Internship</p>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="absolute -left-8 top-10 h-24 w-24 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="absolute -right-8 bottom-10 h-28 w-28 rounded-full bg-blue-500/20 blur-3xl" />

          <div className="relative rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-cyan-500/10">
            <div className="overflow-hidden rounded-[1.5rem]">
              <img
                src={portfolio.profileImage}
                alt={portfolio.name}
                className="h-[420px] w-[320px] object-cover sm:h-[500px] sm:w-[380px]"
              />
            </div>

            <div className="absolute -bottom-6 left-1/2 w-[85%] -translate-x-1/2 rounded-2xl border border-white/10 bg-slate-950/90 px-5 py-4 backdrop-blur">
              <p className="text-sm text-slate-400">Currently building</p>
              <p className="mt-1 font-semibold text-white">
                Full-Stack Java & React Projects
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;