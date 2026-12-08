import { useParams } from "react-router-dom";
import { getProject } from "../data/projects";
import NotFound from "./not-found";

/**
 * Project detail page
 * Displays full project information, including demo video and presentation if available
 */
function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);

  if (!project) {
    return <NotFound />;
  }

  return (
    <main className="page-main page-fade">
      <title>{`${project.title} · chris-egan`}</title>
      <div className="site-container">
        <header className="border-b border-white/10 pb-10">
          <p className="pixel-font text-xs tracking-widest text-cyan-300/70">
            {project.category}
          </p>
          <h1 className="display-font mt-3 text-4xl text-white sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            {project.description}
          </p>
          <p className="mt-6 font-mono text-xs text-slate-500">
            {project.tech}
          </p>
        </header>

        <section className="mt-12 max-w-3xl">
          <h2 className="text-xl font-medium text-white">Overview</h2>
          <p className="mt-4 leading-8 text-slate-400">{project.overview}</p>
        </section>

        {project.video && (
          <section className="mt-16 border-t border-white/10 pt-12">
            <h2 className="text-xl font-medium text-white">Demo</h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-400">
              Live demonstration of the system in action.
            </p>
            <div className="mt-8 aspect-video w-full overflow-hidden border border-white/10 bg-[#0b0d10]">
              <video
                src={project.video}
                title={`${project.title} demo`}
                className="h-full w-full"
                controls
                autoPlay
                muted
                loop
                playsInline
              />
            </div>
          </section>
        )}

        {project.presentation && (
          <section className="mt-16 border-t border-white/10 pt-12">
            <h2 className="text-xl font-medium text-white">Presentation</h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-400">
              A detailed walkthrough of the project, implementation, and
              results.
            </p>
            <div className="mt-8 aspect-video w-full overflow-hidden border border-white/10 bg-[#0b0d10]">
              <iframe
                src={project.presentation}
                title={`${project.title} presentation`}
                className="h-full w-full"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default ProjectDetail;
