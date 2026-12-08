import { Link } from "react-router-dom";
import { useState } from "react";
import headshot from "../assets/headshot.jpg";
import ContactLinks from "../components/contact-links";
import {
  SITE_CONFIG,
  PASTEL_COLORS,
  ANIMATION_TIMINGS,
} from "../config/constants";

type LetterState = "idle" | "fallen" | "returning";

/**
 * Home page component
 * Displays profile header with animated name, introduction, and contact information
 */
function Home() {
  const [isAvatarHovered, setIsAvatarHovered] = useState(false);
  const [hoveredLetterIndex, setHoveredLetterIndex] = useState<number | null>(
    null,
  );
  const [letterStates, setLetterStates] = useState<LetterState[]>(() =>
    Array(SITE_CONFIG.name.length).fill("idle"),
  );

  // Split into words so the name only wraps between words, never mid-word.
  // `start` keeps each letter's index into the full name (for colors/state).
  const nameWords = SITE_CONFIG.name.split(" ").map((word, i, words) => ({
    word,
    start: words.slice(0, i).reduce((sum, w) => sum + w.length + 1, 0),
  }));

  const getFlingOffset = (index: number) => {
    const angle = (index % 11) * 0.62 + (index % 3) * 0.35 + 0.15;
    const distance = 220 + ((index * 53) % 140);
    return {
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance - 40,
    };
  };

  const setLetterState = (index: number, state: LetterState) => {
    setLetterStates((previous) => {
      const next = [...previous];
      next[index] = state;
      return next;
    });
  };

  const handleLetterClick = (index: number) => {
    if (letterStates[index] === "idle") setLetterState(index, "fallen");
  };

  // Flung letters drift back into place after a short pause
  const handleLetterAnimationEnd = (index: number) => {
    if (letterStates[index] === "fallen") {
      window.setTimeout(
        () => setLetterState(index, "returning"),
        ANIMATION_TIMINGS.LETTER_RETURN_DELAY,
      );
    } else if (letterStates[index] === "returning") {
      setLetterState(index, "idle");
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-6 pb-12 pt-[calc(var(--nav-height)+3rem)] text-slate-100 page-fade sm:px-8 lg:px-10">
      <title>chris-egan</title>

      <div className="w-full max-w-3xl">
        {/* Profile Section */}
        <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
          {/* Profile Image */}
          <div
            className="shrink-0"
            onMouseEnter={() => setIsAvatarHovered(true)}
            onMouseLeave={() => setIsAvatarHovered(false)}
          >
            <img
              src={headshot}
              alt={SITE_CONFIG.name}
              className="h-24 w-24 rounded-full object-cover ring-1 ring-white/8 sm:h-28 sm:w-28"
              style={{
                transition: `transform ${ANIMATION_TIMINGS.AVATAR_HOVER}ms ease, box-shadow ${ANIMATION_TIMINGS.AVATAR_HOVER}ms ease`,
                transform: isAvatarHovered ? "translateY(-3px)" : undefined,
                boxShadow: isAvatarHovered
                  ? "0 12px 36px rgba(7,10,14,0.65)"
                  : undefined,
                display: "block",
              }}
            />
          </div>

          {/* Name and Subtitle */}
          <div className="text-center sm:text-left">
            <h1 className="display-font text-[2.1rem] font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              {nameWords.map(({ word, start }, wordIndex) => (
                <span key={start}>
                  {wordIndex > 0 && " "}
                  <span className="whitespace-nowrap">
                    {word.split("").map((letter, offset) => {
                      const index = start + offset;
                      const letterState = letterStates[index];
                      const isFallen = letterState === "fallen";
                      const isHovered = hoveredLetterIndex === index;
                      const flingOffset = getFlingOffset(index);
                      const color = PASTEL_COLORS[index % PASTEL_COLORS.length];

                      return (
                        <span
                          key={`${letter}-${index}`}
                          onClick={() => handleLetterClick(index)}
                          onMouseEnter={() => setHoveredLetterIndex(index)}
                          onMouseLeave={() => setHoveredLetterIndex(null)}
                          onAnimationEnd={() => handleLetterAnimationEnd(index)}
                          className={`mr-[0.04em] inline-block cursor-pointer select-none ${
                            isFallen ? "name-letter-fling" : ""
                          } ${letterState === "returning" ? "name-letter-return" : ""}`}
                          style={{
                            transition: `transform ${ANIMATION_TIMINGS.LETTER_HOVER}ms ease`,
                            animationDelay: isFallen
                              ? `${index * ANIMATION_TIMINGS.STAGGER_LETTER}ms`
                              : undefined,
                            transform:
                              letterState !== "idle"
                                ? undefined
                                : isHovered
                                  ? "translateY(-2px)"
                                  : "translateY(0)",
                            color,
                            willChange: "transform, opacity",
                            ["--x" as string]: `${flingOffset.x}px`,
                            ["--y" as string]: `${flingOffset.y}px`,
                          }}
                        >
                          {letter}
                        </span>
                      );
                    })}
                  </span>
                </span>
              ))}
            </h1>

            <p className="pixel-font mt-3 text-[0.9rem] font-medium tracking-wide text-slate-400">
              {SITE_CONFIG.subtitle}
            </p>
          </div>
        </div>

        {/* Introduction Section */}
        <div className="mx-auto mt-10 max-w-[65ch] text-center">
          <p className="text-[1.05rem] font-light leading-8 text-slate-300 sm:text-lg">
            {
              "Hi! I'm a junior at WPI studying Robotics Engineering & Computer Science. "
            }

            {"Take a look at some of my "}

            <Link to="/projects" className="animated-link">
              projects
            </Link>

            {", learn more about my "}

            <Link to="/experience" className="animated-link">
              experience
            </Link>

            {", or browse a few of my "}

            <Link to="/hobbies" className="animated-link">
              hobbies
            </Link>

            {" outside of engineering. "}

            {"If you'd like to know more, feel free to view my "}

            <a href="/resume.pdf" className="animated-link">
              resume
            </a>

            {" or "}

            <a
              href="mailto:eganchristopher06@gmail.com"
              className="animated-link"
            >
              contact
            </a>

            {" me."}
          </p>

          {/* Contact Links */}
          <ContactLinks />
        </div>
      </div>
    </main>
  );
}

export default Home;
