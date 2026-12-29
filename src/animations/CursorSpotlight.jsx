import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

function CursorSpotlight() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const spotlightRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const pointerMedia = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine)"
    );

    if (!pointerMedia.matches) return undefined;

    const root = document.documentElement;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const spotlight = spotlightRef.current;
    let targetX = 0;
    let targetY = 0;
    let ringX = 0;
    let ringY = 0;
    let glowX = 0;
    let glowY = 0;
    let frame = 0;
    let activeTarget = null;
    let hasPointerPosition = false;

    root.classList.add("custom-cursor-enabled");

    const animateRing = () => {
      const ringEase = reduceMotion ? 1 : 0.2;
      const glowEase = reduceMotion ? 1 : 0.1;

      ringX += (targetX - ringX) * ringEase;
      ringY += (targetY - ringY) * ringEase;
      glowX += (targetX - glowX) * glowEase;
      glowY += (targetY - glowY) * glowEase;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      spotlight.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;

      if (
        Math.abs(targetX - ringX) +
          Math.abs(targetY - ringY) +
          Math.abs(targetX - glowX) +
          Math.abs(targetY - glowY) >
        0.2
      ) {
        frame = window.requestAnimationFrame(animateRing);
      } else {
        frame = 0;
      }
    };

    const movePointer = (event) => {
      if (event.pointerType !== "mouse") return;

      targetX = event.clientX;
      targetY = event.clientY;
      if (!hasPointerPosition) {
        ringX = targetX;
        ringY = targetY;
        glowX = targetX;
        glowY = targetY;
        hasPointerPosition = true;
      }

      dot.classList.add("is-visible");
      ring.classList.add("is-visible");
      spotlight.classList.add("is-visible");
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;

      const target = event.target instanceof Element
        ? event.target.closest("a, button, [role='button'], [data-cursor='interactive']")
        : null;

      if (target !== activeTarget) {
        activeTarget = target;
        ring.classList.toggle("is-hovering", Boolean(target));
      }

      if (reduceMotion) {
        ringX = targetX;
        ringY = targetY;
        glowX = targetX;
        glowY = targetY;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
        spotlight.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;
      } else if (!frame) {
        frame = window.requestAnimationFrame(animateRing);
      }
    };

    const showPointer = (event) => {
      if (event.pointerType !== "mouse") return;

      dot.classList.add("is-visible");
      ring.classList.add("is-visible");
      spotlight.classList.add("is-visible");
    };

    const hidePointer = (event) => {
      if (event.pointerType && event.pointerType !== "mouse") return;

      dot.classList.remove("is-visible");
      ring.classList.remove("is-visible", "is-hovering", "is-pressed");
      spotlight.classList.remove("is-visible");
      activeTarget = null;
    };

    const pressPointer = (event) => {
      if (event.pointerType === "mouse") ring.classList.add("is-pressed");
    };
    const releasePointer = (event) => {
      if (event.pointerType === "mouse") ring.classList.remove("is-pressed");
    };

    window.addEventListener("pointermove", movePointer, { passive: true });
    window.addEventListener("pointerenter", showPointer);
    window.addEventListener("pointerleave", hidePointer);
    window.addEventListener("pointerdown", pressPointer);
    window.addEventListener("pointerup", releasePointer);

    return () => {
      window.removeEventListener("pointermove", movePointer);
      window.removeEventListener("pointerenter", showPointer);
      window.removeEventListener("pointerleave", hidePointer);
      window.removeEventListener("pointerdown", pressPointer);
      window.removeEventListener("pointerup", releasePointer);
      if (frame) window.cancelAnimationFrame(frame);
      root.classList.remove("custom-cursor-enabled");
    };
  }, [reduceMotion]);

  return (
    <>
      <div ref={spotlightRef} className="cursor-spotlight" aria-hidden="true" />
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
    </>
  );
}

export default CursorSpotlight;