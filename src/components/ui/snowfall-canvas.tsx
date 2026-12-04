"use client";

import { useEffect, useRef } from "react";
import snowflakeSprite from "@/assets/snowflake-particle.webp";

interface SnowParticle {
  x: number;
  y: number;
  size: number;
  speed: number;
  drift: number;
  opacity: number;
  phase: number;
  rotation: number;
  rotationSpeed: number;
}

export function SnowfallCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvasElement = canvasRef.current;

    if (!canvasElement) {
      return;
    }

    const canvas = canvasElement;
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let prefersReducedMotion = motionPreference.matches;
    let context = prefersReducedMotion ? null : canvas.getContext("2d");
    let sprite: HTMLImageElement | null = null;
    let spriteLoaded = false;
    let isMounted = true;
    let isVisible = false;
    let animationFrame: number | null = null;
    let resizeTimeout: number | null = null;
    let particles: SnowParticle[] = [];

    function canAnimate() {
      return (
        isMounted &&
        context !== null &&
        spriteLoaded &&
        !prefersReducedMotion &&
        isVisible &&
        !document.hidden
      );
    }

    function cancelAnimation() {
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
    }

    function resizeCanvas() {
      const bounds = canvas.getBoundingClientRect();
      const width = bounds.width;
      const height = bounds.height;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context?.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const particleCount = window.innerWidth < 768 ? 30 : 60;
      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 18 + Math.random() * 20,
        speed: 0.55 + Math.random() * 1.25,
        drift: 0.2 + Math.random() * 0.9,
        opacity: 0.55 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.008,
      }));
    }

    function handleSpriteLoad() {
      spriteLoaded = true;
      resumeAnimation();
    }

    function handleSpriteError() {
      console.error("Unable to load the snowfall sprite.", snowflakeSprite.src);
    }

    function loadSprite() {
      if (sprite) {
        return;
      }

      sprite = new window.Image();
      sprite.addEventListener("load", handleSpriteLoad, { once: true });
      sprite.addEventListener("error", handleSpriteError, { once: true });
      sprite.src = snowflakeSprite.src;

      if (sprite.complete && sprite.naturalWidth > 0) {
        handleSpriteLoad();
      }
    }

    function drawFrame(timestamp: number) {
      animationFrame = null;

      if (!canAnimate() || !sprite) {
        return;
      }

      const drawingContext = context;
      const flakeImage = sprite;
      if (!drawingContext || !flakeImage) {
        return;
      }

      const bounds = canvas.getBoundingClientRect();
      drawingContext.clearRect(0, 0, bounds.width, bounds.height);

      for (const particle of particles) {
        particle.y += particle.speed;
        particle.x +=
          Math.sin(timestamp / 1100 + particle.phase) * particle.drift;
        particle.rotation += particle.rotationSpeed;

        if (particle.y > bounds.height + particle.size) {
          particle.y = -particle.size;
          particle.x = Math.random() * bounds.width;
        }

        if (particle.x > bounds.width + particle.size) {
          particle.x = -particle.size;
        } else if (particle.x < -particle.size) {
          particle.x = bounds.width + particle.size;
        }

        const width =
          particle.size * (flakeImage.naturalWidth / flakeImage.naturalHeight);
        drawingContext.save();
        drawingContext.globalAlpha = particle.opacity;
        drawingContext.translate(particle.x, particle.y);
        drawingContext.rotate(particle.rotation);
        drawingContext.drawImage(
          flakeImage,
          -width / 2,
          -particle.size / 2,
          width,
          particle.size,
        );
        drawingContext.restore();
      }

      animationFrame = window.requestAnimationFrame(drawFrame);
    }

    function resumeAnimation() {
      if (canAnimate() && animationFrame === null) {
        animationFrame = window.requestAnimationFrame(drawFrame);
      }
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        cancelAnimation();
      } else {
        resumeAnimation();
      }
    }

    function handleMotionPreferenceChange(event: MediaQueryListEvent) {
      prefersReducedMotion = event.matches;
      if (prefersReducedMotion) {
        cancelAnimation();
      } else {
        context = canvas.getContext("2d");
        resizeCanvas();
        loadSprite();
        resumeAnimation();
      }
    }

    function handleResize() {
      if (resizeTimeout !== null) {
        window.clearTimeout(resizeTimeout);
      }

      resizeTimeout = window.setTimeout(() => {
        resizeTimeout = null;
        resizeCanvas();
        if (!prefersReducedMotion) {
          loadSprite();
        }
      }, 120);
    }

    resizeCanvas();
    if (!prefersReducedMotion) {
      loadSprite();
    }

    const section = canvas.closest("section");
    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries) => {
              isVisible = entries.some((entry) => entry.isIntersecting);
              if (isVisible) {
                resumeAnimation();
              } else {
                cancelAnimation();
              }
            },
            { threshold: 0 },
          );
    if (observer && section) {
      observer.observe(section);
    } else {
      isVisible = true;
      resumeAnimation();
    }
    motionPreference.addEventListener("change", handleMotionPreferenceChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("resize", handleResize);

    return () => {
      isMounted = false;
      cancelAnimation();
      observer?.disconnect();
      sprite?.removeEventListener("load", handleSpriteLoad);
      sprite?.removeEventListener("error", handleSpriteError);
      motionPreference.removeEventListener(
        "change",
        handleMotionPreferenceChange,
      );
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", handleResize);

      if (resizeTimeout !== null) {
        window.clearTimeout(resizeTimeout);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
    />
  );
}
