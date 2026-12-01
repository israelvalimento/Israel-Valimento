import { useEffect, useState } from "preact/hooks";

export default function useIntersectionReveal(targetRef, threshold) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.unobserve(target);
      },
      { threshold },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [targetRef, threshold]);

  return visible;
}
