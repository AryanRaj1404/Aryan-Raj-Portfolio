import SectionTitle from "./SectionTitle";
import { portfolio } from "../data/portfolio";

const skillGroups = [
  {
    title: "Backend",
    items: ["Java", "Spring Boot", "REST APIs", "JPA / Hibernate", "JWT"],
  },
  {
    title: "Frontend",
    items: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Database & Tools",
    items: ["SQL", "PostgreSQL", "Git"],
  },
];

function Skills() {
  return (
    <section id="skills" className="py-20">
      <SectionTitle title="Skills" subtitle="What I Use" />

      <div className="grid gap-6 md:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-cyan-500/5"
          >
            <h3 className="text-xl font-semibold text-white">{group.title}</h3>

            <div className="mt-5 flex flex-wrap gap-3">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/10 bg-slate-900/70 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;