import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Reusable Horizontal Slider Component
export default function HorizontalSlider({ children, className = "", width }) {
  const containerRef = useRef(null);

  const scroll = (direction) => {
    if (!containerRef.current) return;
    const amount = containerRef.current.clientWidth * 0.4; // scroll 60% of width
    containerRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <div className={`relative ${width} flex items-center ${className}`}>
      {/* Left Button */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-gray-800/50 hover:bg-black/70 rounded-full backdrop-blur text-white
"
      >
        <ChevronLeft />
      </button>

      {/* Scrollable Content */}
      <div
        ref={containerRef}
        className="flex overflow-x-scroll scrollbar-hide px-0"
        style={{ scrollBehavior: "smooth" }}
      >
        {children}
      </div>

      {/* Right Button */}
      <button
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-gray-800/50 hover:bg-black/70 rounded-full backdrop-blur text-white"
      >
        <ChevronRight />
      </button>
    </div>
  );
}