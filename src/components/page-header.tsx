/**
 * Shared header for the Projects, Experience and Hobbies pages
 */
function PageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <header className="mb-14 border-b border-white/10 pb-8">
      <h1 className="display-font text-4xl text-white sm:text-5xl">{title}</h1>
      <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
        {description}
      </p>
    </header>
  );
}

export default PageHeader;
