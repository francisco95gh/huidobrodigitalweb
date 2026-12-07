"use client";

import { useEffect, useRef, type PointerEvent } from "react";

const SPEED = 0.028;
const GAP = 32;

const CROPS = [
  { x: 0.175, y: 0.06, w: 0.64, h: 0.86 },
  { x: 0.09, y: 0.16, w: 0.81, h: 0.73 },
  { x: 0.175, y: 0.08, w: 0.64, h: 0.85 },
  { x: 0.08, y: 0.13, w: 0.82, h: 0.8 },
  { x: 0.175, y: 0.08, w: 0.64, h: 0.85 },
  { x: 0.08, y: 0.13, w: 0.82, h: 0.8 },
  { x: 0.175, y: 0.06, w: 0.64, h: 0.86 },
];

const FRAME = 0.74;

export function TrustReel({ sources, large = false }: { sources: string[]; large?: boolean }) {
  const reelRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const travel = useRef(0);
  const loop = useRef(0);
  const drag = useRef<number | null>(null);
  const hold = useRef(0);

  const paint = () => {
    const track = trackRef.current;
    const reel = reelRef.current;
    const span = loop.current;
    if (!track || !reel) return;
    if (span > 0) {
      travel.current = ((travel.current % span) + span) % span;
      track.style.transform = `translate3d(${-travel.current}px,0,0)`;
    }
    const box = reel.getBoundingClientRect();
    const mid = box.left + box.width / 2;
    track.querySelectorAll(".trust-card").forEach((card) => {
      const cardBox = card.getBoundingClientRect();
      const center = cardBox.left + cardBox.width / 2;
      const full = (cardBox.width + GAP) * 2;
      const fade = cardBox.width * 0.32;
      const past = Math.abs(center - mid) - full;
      const distance = past <= 0 ? 0 : Math.min(1, past / fade);
      const brightness = 1 - distance * 0.84;
      (card as HTMLElement).style.filter = `brightness(${brightness})`;
    });
  };

  useEffect(() => {
    const reel = reelRef.current;
    const track = trackRef.current;
    if (!reel || !track) return;

    const cards = [...track.querySelectorAll(".trust-card")] as HTMLElement[];
    const count = sources.length;

    const layout = () => {
      const availW = reel.clientWidth;
      const measured = reel.clientHeight;
      const availH = measured > 80 ? measured : large ? 680 : 440;
      const height = large
        ? Math.min(availH * 0.96, availW * 0.64)
        : Math.min(availH * 0.94, availW * 0.9);
      const width = height * FRAME;
      cards.forEach((card, index) => {
        const source = sources[index % count];
        const client = Number(source.match(/cliente%20(\d+)/)?.[1] ?? 1);
        const crop = CROPS[(client - 1) % CROPS.length];
        const video = card.querySelector("video");
        if (!video) return;
        card.style.width = `${width}px`;
        card.style.height = `${height}px`;
        const scale = Math.max(width / crop.w, height / crop.h);
        video.style.width = `${scale}px`;
        video.style.height = `${scale}px`;
        video.style.left = `${width / 2 - (crop.x + crop.w / 2) * scale}px`;
        video.style.top = `${height / 2 - (crop.y + crop.h / 2) * scale}px`;
      });
      const clone = cards[count];
      loop.current = clone ? clone.offsetLeft - cards[0].offsetLeft : 0;
    };

    layout();
    const resize = new ResizeObserver(layout);
    resize.observe(reel);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let onScreen = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        cards.forEach((card) => {
          const video = card.querySelector("video");
          if (!video) return;
          if (onScreen) {
            video.preload = "auto";
            video.play().catch(() => undefined);
          } else {
            video.pause();
          }
        });
      },
      { rootMargin: "160px" },
    );
    observer.observe(reel);

    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      if (onScreen && drag.current === null && !reduced && now > hold.current) {
        travel.current += SPEED * (now - last);
      }
      last = now;
      paint();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const onWheel = (event: WheelEvent) => {
      if (!large || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      hold.current = performance.now() + 700;
      travel.current += event.deltaX;
      paint();
    };
    reel.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      reel.removeEventListener("wheel", onWheel);
    };
  }, [large, sources]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    drag.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.classList.add("is-dragging");
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current === null) return;
    travel.current -= event.clientX - drag.current;
    drag.current = event.clientX;
    paint();
  };

  const end = (event: PointerEvent<HTMLDivElement>) => {
    drag.current = null;
    event.currentTarget.classList.remove("is-dragging");
  };

  const items = [...sources, ...sources];

  return (
    <div
      ref={reelRef}
      className="trust-reel"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={end}
      onPointerCancel={end}
    >
      <div ref={trackRef} className="trust-track">
        {items.map((src, index) => (
          <div className="trust-card" key={`${src}-${index}`}>
            <video
              muted
              loop
              playsInline
              preload="none"
              aria-hidden={index >= sources.length ? true : undefined}
              aria-label={index < sources.length ? `Cliente ${index + 1}` : undefined}
            >
              <source src={src} type="video/webm" />
            </video>
          </div>
        ))}
      </div>
    </div>
  );
}
