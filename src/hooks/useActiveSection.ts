import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: readonly string[]) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? '');

  useEffect(() => {
    const sections = sectionIds
      .map(sectionId => document.getElementById(sectionId))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) {
      return undefined;
    }

    const visibleRatios = new Map<string, number>();

    const syncActiveSection = () => {
      const nextSection = [...visibleRatios.entries()].sort(
        (left, right) => right[1] - left[1]
      )[0]?.[0];

      if (nextSection) {
        setActiveSection(nextSection);
      }
    };

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          const sectionId = (entry.target as HTMLElement).id;

          if (entry.isIntersecting) {
            visibleRatios.set(sectionId, entry.intersectionRatio);
          } else {
            visibleRatios.delete(sectionId);
          }
        });

        syncActiveSection();
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.15, 0.3, 0.45, 0.6, 0.75],
      }
    );

    sections.forEach(section => observer.observe(section));

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeSection;
}
