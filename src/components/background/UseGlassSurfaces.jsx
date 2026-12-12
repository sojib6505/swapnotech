import { useEffect, useRef } from 'react';

/**
 * useGlassSurfaces - Sets up glass surface effects for sections as they enter/leave view.
 * Elements tagged with data-swp-glass (defined in HomeGlass.css) will get the glass treatment.
 * The hook observes child sections and adds/updates the data-swp-glass attribute based on visibility.
 *
 * Usage:
 *   const pageRef = useRef(null);
 *   <IntroExperience />
 *   <HomePage />
 *   useGlassSurfaces(pageRef);
 *
 * @param ref - Ref to the parent container observing child sections
 * @param options - Optional configuration
 *   - lightSelector: CSS selector for light-themed sections (default: '.reveal-section[data-swp-tier="section"]')
 *   - darkSelector: CSS selector for dark-themed sections (default: '.reveal-section[data-swp-tier="dark"]')
 */
export function useGlassSurfaces(ref, options = {}) {
  const {
    lightSelector = '.reveal-section[data-swp-tier="section"]',
    darkSelector = '.reveal-section[data-swp-tier="dark"]',
  } = options;

  if (!ref) return;

  const observerRef = useRef();

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const lightElements = root.querySelectorAll(lightSelector);
    const darkElements = root.querySelectorAll(darkSelector);

    // Initialize light sections
    lightElements.forEach((el) => {
      el.setAttribute('data-swp-glass', 'light');
    });

    // Initialize dark sections
    darkElements.forEach((el) => {
      el.setAttribute('data-swp-glass', 'dark');
    });

    // Observe light sections for scroll-based updates
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Get the closest light section and ensure it has the glass attribute
            const lightSection = entry.target.closest(lightSelector);
            if (lightSection) {
              lightSection.setAttribute('data-swp-glass', 'light');
            }
          }
        });
      },
      {
        root: root,
        rootMargin: '0px 0px -20% 0px', // Trigger a bit before element hits bottom
      }
    );

    // Observe dark sections for scroll-based updates
    const darkObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const darkSection = entry.target.closest(darkSelector);
            if (darkSection) {
              darkSection.setAttribute('data-swp-glass', 'dark');
            }
          }
        });
      },
      {
        root: root,
        rootMargin: '0px 0px -20% 0px',
      }
    );

    lightElements.forEach((el) => observerRef.current.observe(el));
    darkElements.forEach((el) => darkObserver.observe(el));

    return () => {
      observerRef.current?.disconnect();
      darkObserver.disconnect();
    };
  }, [ref, lightSelector, darkSelector]);
}

export default function UseGlassSurfaces({ ref, children }) {
  useGlassSurfaces(ref);
  return children !== undefined ? <>{children}</> : null;
}