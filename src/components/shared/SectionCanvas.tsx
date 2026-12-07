"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";

export function SectionCanvas({
  src,
  className = "section-canvas",
  type = "video/mp4",
  ...rest
}: {
  src: string;
  className?: string;
  type?: string;
} & HTMLAttributes<HTMLVideoElement>) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (video.preload === "none") video.preload = "metadata";
          video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { rootMargin: "160px" },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      loop
      muted
      playsInline
      preload="none"
      aria-hidden="true"
      {...rest}
    >
      <source src={src} type={type} />
    </video>
  );
}
