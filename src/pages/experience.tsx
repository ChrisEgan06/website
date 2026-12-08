import PageHeader from "../components/page-header";
import { experiences } from "../data/experience";

/**
 * Experience page
 * Chronological list of current roles
 */
function Experience() {
  return (
    <main className="page-main page-fade">
      <title>Experience · chris-egan</title>
      <div className="site-container">
        <PageHeader
          title="Experience"
          description="Things I'm currently working on."
        />

        <section>
          {experiences.map((experience, index) => (
            <article
              key={`${experience.organization}-${experience.role}`}
              className={`grid gap-3 py-9 sm:grid-cols-[180px_1fr] sm:gap-6 ${
                index !== experiences.length - 1
                  ? "border-b border-white/8"
                  : ""
              }`}
            >
              <p className="font-mono text-xs tracking-wide text-slate-500">
                {experience.date}
              </p>

              <div>
                <h2 className="text-xl font-medium text-white">
                  {experience.role}
                </h2>
                <p className="mt-1 text-sm text-cyan-300/80">
                  {experience.organization}
                </p>
                {experience.subtitle && (
                  <p className="mt-1 font-mono text-xs tracking-wide text-slate-500">
                    {experience.subtitle}
                  </p>
                )}
                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
                  {experience.description}
                </p>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

export default Experience;
