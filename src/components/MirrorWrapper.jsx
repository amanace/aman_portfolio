import { useEffect, useState } from "react";

export default function MirrorWrapper({ children }) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY * 0.15);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative overflow-hidden">
      <div
        style={{ transform: `translateY(${offset}px)` }}
        className="transition-transform duration-300"
      >
        {children}
      </div>

      {/* Mirror Reflection */}
      <div
        className="absolute inset-0 opacity-10 scale-y-[-1] blur-sm pointer-events-none"
        style={{ transform: `translateY(${offset}px)` }}
      >
        {children}
      </div>
    </div>
  );
}