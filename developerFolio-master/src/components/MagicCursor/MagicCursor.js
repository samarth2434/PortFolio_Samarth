import React, {useEffect, useRef, useState} from "react";
import "./MagicCursor.scss";

export default function MagicCursor() {
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);
  const [trails, setTrails] = useState([]);
  const [cursorType, setCursorType] = useState("default");

  useEffect(() => {
    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;
    let trailId = 0;

    const moveCursor = e => {
      const x = e.clientX;
      const y = e.clientY;

      cursor.style.transform = `translate3d(calc(${x}px - 50%), calc(${y}px - 50%), 0)`;
      cursorDot.style.transform = `translate3d(calc(${x}px - 50%), calc(${y}px - 50%), 0)`;

      // Create trail effect
      const newTrail = {
        id: trailId++,
        x: x,
        y: y,
        type: cursorType
      };

      setTrails(prev => [...prev, newTrail]);

      // Remove trail after animation
      setTimeout(() => {
        setTrails(prev => prev.filter(t => t.id !== newTrail.id));
      }, 500);
    };

    const handleMouseEnter = e => {
      const element = e.target;
      
      if (element.tagName === "A" || element.tagName === "BUTTON") {
        setCursorType("link");
        cursor.classList.add("cursor-link");
        cursorDot.classList.add("cursor-dot-link");
      } else if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
        setCursorType("text");
        cursor.classList.add("cursor-text");
        cursorDot.classList.add("cursor-dot-text");
      }
    };

    const handleMouseLeave = () => {
      setCursorType("default");
      cursor.classList.remove("cursor-link", "cursor-text");
      cursorDot.classList.remove("cursor-dot-link", "cursor-dot-text");
    };

    window.addEventListener("mousemove", moveCursor);

    const interactiveElements = document.querySelectorAll(
      "a, button, input, textarea, .clickable"
    );
    interactiveElements.forEach(element => {
      element.addEventListener("mouseenter", handleMouseEnter);
      element.addEventListener("mouseleave", handleMouseLeave);
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      interactiveElements.forEach(element => {
        element.removeEventListener("mouseenter", handleMouseEnter);
        element.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, [cursorType]);

  return (
    <>
      <div ref={cursorRef} className="magic-cursor"></div>
      <div ref={cursorDotRef} className="magic-cursor-dot"></div>
      {trails.map(trail => (
        <div
          key={trail.id}
          className={`cursor-trail ${trail.type === "link" ? "trail-link" : ""}`}
          style={{
            left: trail.x,
            top: trail.y
          }}
        />
      ))}
    </>
  );
}
