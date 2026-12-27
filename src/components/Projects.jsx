import SectionTitle from "./SectionTitle";
import { portfolio } from "../data/portfolio";

function Projects() {
  return (
    <section id="projects" className="py-20">
      <SectionTitle title="Projects" subtitle="Work I've Built" />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {portfolio.projects.map((project) => (
          <div
            key={project.title}
            className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-cyan-500/5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/10"
          >
            <div className="mb-4">
              <h3 className="text-2xl font-semibold text-white">
                {project.title}
              </h3>
            </div>

            <p className="text-sm leading-7 text-slate-300">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-slate-900/70 px-3 py-1 text-xs text-cyan-300"
                >
                  {item}
                </span>
              ))}
            </div>

            {project.highlights?.length > 0 && (
              <ul className="mt-5 space-y-2 text-sm text-slate-300">
                {project.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-auto flex gap-3 pt-6">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-300"
                >
                  GitHub
                </a>
              )}

              {project.demo && project.demo !== "#" && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/5"
                >
                  Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;