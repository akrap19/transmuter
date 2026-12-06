import { describe, expect, it } from "vitest";
import { heroParallax, pageScrollProgress } from "@/components/brand/brand-motion-effects";

describe("page scroll progress", () => {
  it("is a 0-1 ratio of scrollY to the overflow, without reading the DOM", () => {
    expect(pageScrollProgress(0, 2000, 800)).toBe("0");
    expect(pageScrollProgress(600, 2000, 800)).toBe("0.5");
    expect(pageScrollProgress(2400, 2000, 800)).toBe("1");
    expect(pageScrollProgress(10, 800, 800)).toBe("0");
  });
});

describe("hero parallax", () => {
  it("maps pointer position against a cached box, not a live layout read", () => {
    const box = { left: 100, top: 50, width: 200, height: 100 };
    expect(heroParallax(200, 100, box)).toEqual({ x: "0.00px", y: "0.00px" });
    expect(heroParallax(100, 50, box)).toEqual({ x: "-9.00px", y: "-7.00px" });
  });
});
