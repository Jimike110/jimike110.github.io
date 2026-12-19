import { useCallback, useEffect, useRef, useState } from "react";
import { scrollToY } from "../../lib/scroll";

export const STRIPS = 12;

function smooth(value: number) {
  const t = Math.max(0, Math.min(value, 1));
  return t * t * (3 - 2 * t);
}

// Keep frame-by-frame transforms outside React. The visible page content only
// changes when a turn starts, crosses the spine, or settles on the other side.
export function useBookMotion(last: number) {
  const root = useRef<HTMLElement>(null);
  const position = useRef(0);
  const [frame, setFrame] = useState(0);
  const jump = useCallback((index: number) => {
    const section = root.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const distance = section.offsetHeight - section.firstElementChild!.clientHeight;
    scrollToY(top + distance * Math.min(last, Math.max(0, index)) / last);
  }, [last]);

  useEffect(() => {
    const section = root.current!;
    const sticky = section.firstElementChild!;
    const rail = section.querySelector<HTMLElement>(".book-rail")!;
    const book = section.querySelector<HTMLElement>(".book")!;
    let request = 0;
    let previous = 0;
    let target = 0;
    let rendered = 0;

    const animate = (time: number) => {
      request = 0;
      // Equivalent to 8.5% smoothing at 60Hz, independent of refresh rate.
      const frames = Math.min(4, (time - previous) * 0.06);
      previous = time;
      let pos = target + (position.current - target) * Math.pow(0.915, frames);
      if (Math.abs(pos - target) < 0.0004) pos = target;
      else request = requestAnimationFrame(animate);
      position.current = pos;

      const index = Math.min(last - 1, Math.floor(pos));
      const turn = smooth((pos - index - 0.14) / 0.72);
      const open = smooth(pos / 0.85);
      const curl = Math.sin(Math.PI * turn);
      const style = book.style;
      style.setProperty("--open", String(open));
      style.setProperty("--angle", `${-180 * turn}deg`);
      style.setProperty("--bend", `${46 * curl / STRIPS}deg`);
      style.setProperty("--curl", String(curl));
      style.setProperty("--cast", String(Math.min(1, 1.8 * curl * (1 - turn))));
      section.toggleAttribute("data-start", pos < 0.08);
      section.toggleAttribute("data-pinned", pos < last);

      // Four phases per spread: resting, front visible, back visible, next rest.
      const next = index * 4 + (turn === 0 ? 0 : turn === 1 ? 4 : turn < 0.5 ? 1 : 2);
      if (next !== rendered) {
        rendered = next;
        setFrame(next);
      }
    };
    const scroll = () => {
      const distance = section.offsetHeight - sticky.clientHeight;
      const progress = -section.getBoundingClientRect().top / distance;
      target = Math.min(1, Math.max(0, progress)) * last;
      if (!request) request = requestAnimationFrame(animate);
    };
    const resize = () => {
      const width = section.clientWidth;
      const height = sticky.clientHeight;
      const margin = width > 900 ? rail.offsetWidth + 70 : 32;
      const pageHeight = width < 760
        ? Math.min(height * 0.6, width)
        : Math.min(height * 0.74, (width / 2 - margin) / 0.78, width * 0.44 / 0.78, 740);
      section.style.setProperty("--ph", `${pageHeight}px`);
      scroll();
    };
    const key = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if ((event.target as HTMLElement)?.closest("input,textarea,select,[contenteditable]")) return;
      const bounds = section.getBoundingClientRect();
      if (bounds.top > 1 || bounds.bottom < sticky.clientHeight - 1) return;
      const forward = ["ArrowRight", "ArrowDown", "PageDown"].includes(event.key);
      const back = ["ArrowLeft", "ArrowUp", "PageUp"].includes(event.key);
      if (!forward && !back) return;
      const next = forward ? Math.floor(target + 0.01) + 1 : Math.ceil(target - 0.01) - 1;
      if (next < 0 || next > last) return;
      event.preventDefault();
      jump(next);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(sticky);
    observer.observe(rail);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("keydown", key);
    resize();
    return () => {
      cancelAnimationFrame(request);
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("keydown", key);
    };
  }, [last, jump]);

  return { root, jump, index: Math.floor(frame / 4), active: Math.round(frame / 4), turning: frame % 4 !== 0 };
}
