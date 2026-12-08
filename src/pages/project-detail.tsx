import { useState } from "react";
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

        {project.interactive && (
          <InteractiveEmbed key={project.slug} {...project.interactive} />
        )}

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

/**
 * Interactive embed that only downloads when the visitor asks for it,
 * since standalone Plotly exports are several MB.
 */
function InteractiveEmbed({
  src,
  title,
  description,
}: {
  src: string;
  title: string;
  description: string;
}) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <section className="mt-16 border-t border-white/10 pt-12">
      <h2 className="text-xl font-medium text-white">Interactive 3D</h2>
      <p className="mt-4 max-w-2xl leading-7 text-slate-400">{description}</p>
      <div className="mt-8 aspect-[4/3] w-full overflow-hidden border border-white/10 bg-[#0b0d10] sm:aspect-video">
        {isLoaded ? (
          <iframe src={src} title={title} className="h-full w-full bg-white" />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setIsLoaded(true)}
              className="pixel-font border border-cyan-300/40 px-5 py-2.5 text-sm text-cyan-300 transition-colors hover:border-cyan-300 hover:bg-cyan-300/10"
            >
              Load interactive 3D view
            </button>
            <p className="font-mono text-[11px] text-slate-500">~5 MB</p>
          </div>
        )}
      </div>
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className="animated-link mt-4 text-sm"
      >
        Open full screen ↗
      </a>
    </section>
  );
}

export default ProjectDetail;
