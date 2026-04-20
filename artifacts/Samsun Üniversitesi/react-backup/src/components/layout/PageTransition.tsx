import { ReactNode, useEffect, useState } from "react";
import { useLocation } from "wouter";

export default function PageTransition({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    if (location !== displayLocation) {
      setTransitioning(true);
      const timer = setTimeout(() => {
        setDisplayLocation(location);
        setTransitioning(false);
      }, 180);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [location, displayLocation]);

  return (
    <div
      className="transition-all duration-[180ms]"
      style={{
        opacity: transitioning ? 0 : 1,
        transform: transitioning ? "translateY(10px)" : "translateY(0px)",
      }}
    >
      {children}
    </div>
  );
}
