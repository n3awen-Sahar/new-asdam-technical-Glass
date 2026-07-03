"use client";

import { useEffect, useRef, useState } from "react";

export default function InView({
  children,
  className = "",
  rootMargin = "200px",
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  rootMargin?: string;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, once]);

  return (
    <div ref={ref} className={className}>
      {visible ? children : null}
    </div>
  );
}
