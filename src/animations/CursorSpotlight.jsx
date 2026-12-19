import { useEffect, useRef } from "react";

function CursorSpotlight() {
  const spotlightRef = useRef(null);

  useEffect(() => {
    const moveSpotlight = (event) => {
      const element = spotlightRef.current;

      if (!element) return;

      element.style.left = `${event.clientX}px`;
      element.style.top = `${event.clientY}px`;
    };

    window.addEventListener("pointermove", moveSpotlight);

    return () => {
      window.removeEventListener("pointermove", moveSpotlight);
    };
  }, []);

  return (
    <div
      ref={spotlightRef}
      className="cursor-spotlight"
      style={{
        top: "100px",
        left: "100px",
      }}
    />
  );
}

export default CursorSpotlight;