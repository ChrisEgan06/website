import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import PageHeader from "../components/page-header";

function Projects() {
  return (
    <main className="page-main page-fade">
      <title>Projects · chris-egan</title>
      <div className="site-container">
        <PageHeader
          title="Projects"
          description="Robotics, perception, and state estimation projects."
        />

        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
          {projects.map((project) => (
            // The whole card is a link so it can be clicked anywhere
            <Link
              key={project.slug}
              to={`/projects/${project.slug}`}
              className="group block"
            >
              <article className="overflow-hidden border border-white/10 bg-white/[0.025] transition-colors duration-200 group-hover:border-white/20">
                <div className="aspect-[16/9] overflow-hidden bg-[#0b0d10]">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className={`h-full w-full transition duration-500 group-hover:scale-[1.02] ${
                      project.imageFit === "contain"
                        ? "object-contain"
                        : "object-cover"
                    }`}
                  />
                </div>

                <div className="p-5">
                  <p className="pixel-font text-[10px] tracking-widest text-cyan-300/70">
                    {project.category}
                  </p>
                  <h2 className="mt-2 text-xl font-medium text-white">
                    {project.title}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {project.description}
                  </p>
                  <p className="mt-5 font-mono text-[11px] text-slate-500">
                    {project.tech}
                  </p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Projects;
