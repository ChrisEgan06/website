/**
 * Single source of truth for project data.
 * Used by both the Projects grid and the Project detail page.
 */
export type Project = {
  slug: string;
  category: string;
  title: string;
  description: string;
  tech: string;
  image: string;
  /** `contain` for diagrams so nothing is cropped; `cover` for photos */
  imageFit: "contain" | "cover";
  overview: string;
  video?: string;
  presentation?: string;
  /** Standalone interactive HTML (e.g. a Plotly export) loaded on demand */
  interactive?: {
    src: string;
    title: string;
    description: string;
  };
};

export const projects: Project[] = [
  {
    slug: "endoscopic-3d-reconstruction",
    category: "PERCEPTION",
    title: "Endoscopic 3D Stomach Reconstruction",
    description:
      "Metric structure-from-motion for endoscopy, combining structured-light depth with feature matching to reconstruct the stomach in 3D and estimate its volume.",
    tech: "Python · OpenCV · NumPy · Plotly · Raspberry Pi",
    image: "/projects/endoscopy.jpg",
    imageFit: "contain",
    overview:
      "Working with FuTURE and Boston Scientific, I'm building software that combines structured-light depth estimation with feature matching to produce metric structure-from-motion during endoscopic procedures, reconstructing the stomach in 3D and estimating its volume. I tested it on a Raspberry Pi and light-array prototype that simulates an endoscopic procedure, reconstructing and estimating volumes to within 4% error despite complex surface geometry on reflective material.",
    interactive: {
      src: "/projects/endoscopy-cloud-3d.html",
      title: "Stitched laser point cloud",
      description:
        "Laser points from 10 camera frames stitched into one metric cloud from a bowl test. Drag to rotate, scroll to zoom, and use the sliders to step through the frames and camera path.",
    },
  },
  {
    slug: "gaussian-splat-esdf",
    category: "PERCEPTION",
    title: "Gaussian Splat to ESDF Pipeline",
    description:
      "An end-to-end pipeline for converting metric Gaussian splats into Euclidean Signed Distance Fields for robotic applications.",
    tech: "Python · Nerfstudio · Open3D · Pandas · NumPy",
    image: "/projects/pipeline.jpg",
    imageFit: "contain",
    overview:
      "I built a pipeline that converts metrically scaled Gaussian-splats into ESDFs that can be used by robotic systems for path planning, collision checking in reinforcement learning, and obstacle-clearance queries. The resulting ESDF was also integrated into an RRT path-planning system.",
    presentation:
      "https://docs.google.com/presentation/d/e/2PACX-1vRIY92SAq4L5dgpn6jMRcZwwAhFbtvGkFAtDRQiqjmv4pOoUdlUUW_OTfB74QTf0Q7CDPBJrvkR-LAp/pubembed?start=false&loop=false&delayms=3000",
  },
  {
    slug: "esdf-collision-checking",
    category: "ROBOTICS",
    title: "ESDF Implementation",
    description:
      "Collision checking using Euclidean Signed Distance Fields to evaluate obstacle clearance in reconstructed environments.",
    tech: "Python · Open3D · NumPy",
    image: "/projects/collision.jpg",
    imageFit: "cover",
    overview:
      "Applied collision-checking methods using an ESDF to determine obstacle proximity and clearance for robotic systems.",
    presentation:
      "https://docs.google.com/presentation/d/e/2PACX-1vRy-PILR0y6zbEfe7uRxogX8M9GhWSd8Cl5EkrvbHmKKiXlpXVP21mfI2vTsB2444AMTCANvOFbGpsL/pubembed?start=false&loop=false&delayms=3000",
  },
  {
    slug: "pose-estimation-simulation",
    category: "STATE ESTIMATION",
    title: "Pose Estimation — Simulation",
    description:
      "Quaternion-based multiplicative extended Kalman filter fusing multiple sensors for 6-DoF state estimation in autonomous rocket guidance simulation.",
    tech: "MATLAB · Simulink · MEKF · Quaternions",
    image: "/projects/sim.jpg",
    imageFit: "cover",
    overview:
      "Developed and tested a quaternion-based multiplicative extended Kalman filter that fused dual IMUs, GPS, barometer, and magnetometer measurements to estimate full 6-DoF state for autonomous rocket guidance in MATLAB/Simulink flight simulation.",
  },
  {
    slug: "pose-estimation-embedded",
    category: "EMBEDDED SYSTEMS",
    title: "Pose Estimation — Embedded",
    description:
      "Quaternion-based multiplicative extended Kalman filter implementation on STM32H7 for real-time 6-DoF attitude estimation and autonomous rocket guidance.",
    tech: "C++ · STM32H7 · IMU · Magnetometer · Barometer",
    image: "/projects/embedded.jpg",
    imageFit: "cover",
    overview:
      "Ported the MEKF to C++ on an STM32H7 microcontroller for a planned supersonic flight with an anticipated apogee of 10,000 feet. Implemented real-time sensor fusion and state estimation for autonomous rocket guidance using canards for stabilization.",
    video: "/projects/embedded-demo.mp4",
  },
  {
    slug: "allan-variance",
    category: "SENSOR CHARACTERIZATION",
    title: "Allan Variance Analysis",
    description:
      "C++ and Python tools for dual-IMU data acquisition and Allan variance analysis to characterize sensor noise for state estimation systems.",
    tech: "C++ · Python · NumPy · Matplotlib · STM32H7",
    image: "/projects/allan.png",
    imageFit: "cover",
    overview:
      "Developed software to interface with two IMUs on an STM32H7 microcontroller and collect 7 hours of synchronized sensor data. Implemented Allan variance analysis to characterize IMU noise and estimate parameters for the MEKF noise matrix.",
  },
];

export const getProject = (slug: string | undefined) =>
  projects.find((project) => project.slug === slug);
