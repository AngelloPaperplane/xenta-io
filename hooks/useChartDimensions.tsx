import { useEffect, useState } from "react";

export function useChartDimensions() {
  const [dimensions, setDimensions] = useState({ size: 115, stroke: 14 });

  useEffect(() => {
    const updateDimensions = () => {
      const width = window.innerWidth;

      if (width >= 1280) {
        // Desktop Full
        setDimensions({ size: 140, stroke: 16 });
      } else if (width >= 1024) {
        // Laptop
        setDimensions({ size: 130, stroke: 15 });
      } else if (width >= 768) {
        // Tablet
        setDimensions({ size: 150, stroke: 14 });
      } else if (width >= 520) {
        // Phablet / Large Mobile
        setDimensions({ size: 170, stroke: 14 });
      } else {
        // Small Mobile (< 520px)
        setDimensions({ size: 170, stroke: 12 });
      }
    };

    // Initial check
    updateDimensions();

    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  return dimensions;
}
