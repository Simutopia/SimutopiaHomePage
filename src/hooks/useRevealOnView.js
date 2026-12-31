import { useEffect, useRef, useState } from "react";
import { keyframes } from "@mui/system";

const DURATION_MS = 600;
const EASING = "cubic-bezier(0.25, 0.6, 0.3, 1)";
const MOTION_OK = "@media screen and (prefers-reduced-motion: no-preference)";

const rise = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideOutLeft = keyframes`
  from { opacity: 0; transform: translateX(48px); }
  to { opacity: 1; transform: translateX(0); }
`;

const slideOutRight = keyframes`
  from { opacity: 0; transform: translateX(-48px); }
  to { opacity: 1; transform: translateX(0); }
`;

/**
 * Slides an element outward from the center on mount, matching the
 * logo and mission statement motion in BrandStatement.
 * `direction` is "left" or "right".
 */
export const slideOutOnMountSx = (direction) => ({
  [MOTION_OK]: {
    animation: `${direction === "left" ? slideOutLeft : slideOutRight} 1400ms cubic-bezier(0.22, 1, 0.36, 1) backwards`,
  },
});

const riseAnimation = (delay) => `${rise} ${DURATION_MS}ms ${EASING} ${delay}ms backwards`;

/** Fade-and-rise entrance that plays as soon as the element mounts. */
export const revealOnMountSx = (delay = 0) => ({
  [MOTION_OK]: { animation: riseAnimation(delay) },
});

/**
 * Fade-and-rise entrance driven by `useRevealOnView`.
 * Pass `undefined` as `delay` to keep the element hidden until it is revealed.
 */
export const revealSx = (delay) => ({
  [MOTION_OK]: delay === undefined ? { opacity: 0 } : { animation: riseAnimation(delay) },
});

/**
 * Reveals each direct child of `ref` once, the first time it scrolls into view.
 * Children that enter together are staggered in DOM order.
 * `initialDelay` holds back children that are already on screen at mount.
 */
const useRevealOnView = ({ stagger = 120, initialDelay = 0 } = {}) => {
  const ref = useRef(null);
  const [delays, setDelays] = useState({});

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const items = Array.from(node.children);
    const pending = new Set(items);

    if (!("IntersectionObserver" in window)) {
      setDelays(Object.fromEntries(items.map((_, index) => [index, 0])));
      return undefined;
    }

    let nextStart = performance.now() + initialDelay;

    const observer = new IntersectionObserver(
      (entries) => {
        const now = performance.now();
        const entering = new Set(
          entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target)
        );
        const updates = {};

        items.forEach((item, index) => {
          if (!pending.has(item)) return;

          if (entering.has(item)) {
            const start = Math.max(now, nextStart);
            updates[index] = Math.round(start - now);
            nextStart = start + stagger;
          } else if (item.getBoundingClientRect().bottom <= 0) {
            // Already scrolled past: show it without waiting.
            updates[index] = 0;
          } else {
            return;
          }

          pending.delete(item);
          observer.unobserve(item);
        });

        if (Object.keys(updates).length > 0) {
          setDelays((prev) => ({ ...prev, ...updates }));
        }
      },
      { threshold: 0.25 }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [stagger, initialDelay]);

  return { ref, delays };
};

export default useRevealOnView;
