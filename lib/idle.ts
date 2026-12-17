/**
 * Resolves when the browser is next idle.
 *
 * Scroll-driven sections below the fold pull in GSAP and ScrollTrigger, and
 * importing them during hydration puts that parse and execute cost straight
 * into Total Blocking Time while the visitor is still reading the hero.
 * Nothing below the fold needs them until a scroll happens.
 *
 * `timeout` caps the wait, so a permanently busy main thread still gets
 * there. Safari before 16.4 has no requestIdleCallback; a short timer is
 * close enough for work this far from the critical path.
 */
export function whenIdle(timeout = 1500): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve();
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(() => resolve(), { timeout });
    } else {
      window.setTimeout(resolve, 200);
    }
  });
}
