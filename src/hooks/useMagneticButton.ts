"use client";

import { useRef, useState } from "react";

export function useMagneticButton(strength = 0.3) {
  const ref = useRef<HTMLElement>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const x = (e.clientX - centerX) * strength;
    const y = (e.clientY - centerY) * strength;
    setTransform({ x, y });
  };

  const handleMouseLeave = () => setTransform({ x: 0, y: 0 });

  return { ref, transform, handleMouseMove, handleMouseLeave };
}
