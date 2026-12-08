import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="page-main page-fade">
      <title>Not found · chris-egan</title>
      <div className="site-container">
        <p className="pixel-font text-xs tracking-widest text-cyan-300/70">
          404
        </p>
        <h1 className="display-font mt-3 text-4xl text-white sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
          That page doesn't exist — it may have moved.
        </p>
        <Link to="/" className="animated-link mt-6 text-sm">
          ← back home
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
