export function revealObserver(reveals: NodeListOf<Element>, reduce: boolean) {
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach((element) => element.classList.add("is-visible"));
    return null;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -5% 0px" },
  );
  reveals.forEach((element) => observer.observe(element));
  return observer;
}

export function pageScrollProgress(scrollY: number, scrollHeight: number, innerHeight: number): string {
  const max = scrollHeight - innerHeight;
  if (max <= 0) return "0";
  return String(Math.min(1, scrollY / max));
}

export function heroParallax(
  clientX: number,
  clientY: number,
  box: { left: number; top: number; width: number; height: number },
): { x: string; y: string } {
  const x = ((clientX - box.left) / box.width - 0.5) * 18;
  const y = ((clientY - box.top) / Math.max(box.height, 1) - 0.5) * 14;
  return { x: `${x.toFixed(2)}px`, y: `${y.toFixed(2)}px` };
}

export function createHeroPointer(hero: HTMLElement | null, depth: HTMLElement | null) {
  let box: DOMRect | null = null;
  const measure = () => {
    box = hero?.getBoundingClientRect() ?? null;
  };
  const move = (event: PointerEvent) => {
    if (!hero || !depth) return;
    if (!box) measure();
    if (!box) return;
    const offset = heroParallax(event.clientX, event.clientY, box);
    depth.style.setProperty("--hero-x", offset.x);
    depth.style.setProperty("--hero-y", offset.y);
  };
  const leave = () => {
    depth?.style.setProperty("--hero-x", "0px");
    depth?.style.setProperty("--hero-y", "0px");
  };
  return { measure, move, leave };
}

function applyWaterfallStage(visual: HTMLElement, steps: HTMLElement[], next: number) {
  visual.dataset.stage = String(next);
  steps.forEach((step, index) => step.classList.toggle("is-active", index === next));
  visual.querySelectorAll(".wf-stage").forEach((stage, index) => {
    stage.classList.toggle("is-active", index === next);
  });
}

/** Track the lifecycle step in view. No layout reads on scroll. */
export function watchWaterfall(reduce: boolean) {
  const visual = document.querySelector<HTMLElement>("[data-waterfall-visual]");
  const steps = [...document.querySelectorAll<HTMLElement>("[data-wf-step]")];
  if (!visual || steps.length === 0) return null;
  if (reduce || !("IntersectionObserver" in window)) {
    applyWaterfallStage(visual, steps, 0);
    return null;
  }

  const ratios = new Map<Element, number>();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) ratios.set(entry.target, entry.intersectionRatio);
        else ratios.delete(entry.target);
      });
      let next = 0;
      let best = -1;
      steps.forEach((step, index) => {
        const ratio = ratios.get(step) ?? -1;
        if (ratio > best) {
          best = ratio;
          next = index;
        }
      });
      if (best >= 0) applyWaterfallStage(visual, steps, next);
    },
    { rootMargin: "-42% 0px -48% 0px", threshold: [0, 0.5, 1] },
  );
  steps.forEach((step) => observer.observe(step));
  return observer;
}
