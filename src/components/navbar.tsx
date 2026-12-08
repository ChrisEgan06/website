import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { SITE_CONFIG, NAVIGATION_LINKS } from "../config/constants";

/**
 * Global navigation displayed at the top of every page.
 * Inline links on larger screens, a toggle menu on phones.
 */
function Navbar() {
  const location = useLocation();
  const [menuOpenOn, setMenuOpenOn] = useState<string | null>(null);

  // The menu closes itself whenever the route changes
  const isMenuOpen = menuOpenOn === location.pathname;

  // Project detail pages keep Projects highlighted
  const isActive = (path: string) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(path);

  const linkClass = (path: string) =>
    `transition-colors ${
      isActive(path) ? "text-white" : "text-slate-500 hover:text-slate-200"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-[100] border-b border-white/5 bg-[#121212]/80 backdrop-blur-md">
      <nav className="site-container flex h-[var(--nav-height)] items-center justify-between">
        <Link
          to="/"
          className="pixel-font text-sm tracking-wide text-slate-300 transition-colors hover:text-white"
        >
          {SITE_CONFIG.name}
        </Link>

        <div className="hidden items-center gap-6 text-sm sm:flex">
          {NAVIGATION_LINKS.map((link) => (
            <Link key={link.path} to={link.path} className={linkClass(link.path)}>
              {link.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          className="pixel-font text-sm text-slate-300 hover:text-white sm:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpenOn(isMenuOpen ? null : location.pathname)}
        >
          {isMenuOpen ? "close" : "menu"}
        </button>
      </nav>

      {isMenuOpen && (
        <div id="mobile-menu" className="border-t border-white/5 sm:hidden">
          <div className="site-container flex flex-col gap-4 py-5 text-base">
            {NAVIGATION_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={linkClass(link.path)}
                onClick={() => setMenuOpenOn(null)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
