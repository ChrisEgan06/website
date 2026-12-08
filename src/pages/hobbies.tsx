import { useEffect, useRef } from "react";
import PageHeader from "../components/page-header";

/**
 * Hobbies page
 * Photo and video gallery from public/hobbies
 */
const media = [
  { file: "squeezesummit.jpg", alt: "View over a forested valley from a summit" },
  { file: "squeeze.jpg", alt: "Sandstone cliff face with pine trees" },
  { file: "approach.jpg", alt: "Hiking along a rocky creek in the woods" },
  { file: "peanut.jpg", alt: "Small curly-haired dog standing in a kitchen" },
  { file: "moon.jpg", alt: "Full moon against a black sky" },
  { file: "tryod_send.mp4", alt: "Bouldering video" },
  { file: "waterfall.jpg", alt: "Tall waterfall over layered rock" },
  { file: "pad.jpg", alt: "Carrying a crash pad down a forest trail" },
  { file: "evilblubs.jpg", alt: "Wet curly-haired dog mid bath" },
  { file: "del.jpg", alt: "River winding through a green gorge" },
  { file: "beach.jpg", alt: "Footprints in the sand at sunset" },
  { file: "bb.mp4", alt: "Bouldering video" },
  { file: "tanamy.jpg", alt: "Clouds rolling over a mountain valley" },
  { file: "billsblubs.jpg", alt: "Curly-haired dog in a blue sweater" },
  { file: "back.jpg", alt: "Sitting on a rock ledge overlooking a forest" },
  { file: "beach2.jpg", alt: "Sun setting over ocean waves" },
];

const isVideo = (filename: string) => /\.(mp4|webm)$/i.test(filename);

/**
 * Muted looping video that only downloads and plays while on screen
 */
function LazyVideo({ src, label }: { src: string; label: string }) {
  const poster = src.replace(/\.\w+$/, "-poster.jpg");
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.src) video.src = src;
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      aria-label={label}
      poster={poster}
      className="aspect-square w-full object-cover"
      muted
      loop
      playsInline
      preload="none"
    />
  );
}

function Hobbies() {
  return (
    <main className="page-main page-fade">
      <title>Hobbies · chris-egan</title>
      <div className="site-container">
        <PageHeader
          title="Hobbies"
          description="Things I enjoy outside of engineering."
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {media.map(({ file, alt }) => (
            <div
              key={file}
              className="overflow-hidden rounded border border-white/10 bg-white/[0.025] transition-transform duration-300 hover:scale-[1.02]"
            >
              {isVideo(file) ? (
                <LazyVideo src={`/hobbies/${file}`} label={alt} />
              ) : (
                <img
                  src={`/hobbies/${file}`}
                  alt={alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full object-cover"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Hobbies;
