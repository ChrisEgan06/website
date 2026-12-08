import PageHeader from "../components/page-header";

/**
 * Experience page
 * Chronological list of current roles (keep in sync with public/resume.pdf)
 */
const experiences: {
  date: string;
  role: string;
  organization: string;
  /** Optional detail line, e.g. a leadership stint within the role */
  subtitle?: string;
  description: string;
}[] = [
  {
    date: "AUG 2026 — PRESENT",
    role: "Research Engineer",
    organization: "FuTURE with Boston Scientific",
    description:
      "Building software that combines structured-light depth estimation with feature matching for metric structure-from-motion in endoscopic procedures, reconstructing the stomach in 3D and estimating its volume. On a Raspberry Pi and light-array prototype, volume estimates land within 4% error despite complex, reflective surfaces.",
  },
  {
    date: "FEB 2026 — PRESENT",
    role: "Perception & Machine Learning Engineer",
    organization: "PeAR — Perception and Autonomous Robotics Lab",
    description:
      "Designed a pipeline that fuses IMU, Vicon, RGB and depth data into a metric Gaussian splat and a Euclidean Signed Distance Field with 32 mm precision for collision detection and path planning. Integrated both into a reinforcement learning platform to generate photorealistic RGB, depth and event-camera observations for drone obstacle avoidance, and generated ESDF paths a quadcopter flew without collisions using a dual-quaternion NMPC controller — part of a Best MQP finalist capstone.",
  },
  {
    date: "AUG 2025 — PRESENT",
    role: "Guidance, Navigation & Control",
    organization: "WPI High Powered Rocketry Club",
    subtitle: "GNC Lead, Mar 2026 — Aug 2026",
    description:
      "Led the 12-person GNC team (Mar–Aug 2026). Developed a quaternion-based multiplicative extended Kalman filter fusing dual IMUs, GPS, barometer and magnetometer for full 6-DoF state estimation, then ported it to C++ on an STM32H7 running at 40 Hz for a planned supersonic, 10,000 ft flight with canard stabilization. Characterized sensor noise with Allan variance analysis on 7 hours of recorded data.",
  },
];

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
