const wheelGestureGap = 210;
const swipeThreshold = 22;
export const bannerStepDuration = 0.58;

export function stepThroughBanner(
  section: HTMLElement,
  bounds: () => { start: number; end: number },
  distance: number,
  walkingRanges: () => { start: number; end: number }[],
  onWalk: (position: number, duration: number) => void,
) {
  let lastWheel = -Infinity;
  let wheelHandled = false;
  let settleUntil = 0;
  let swipe: { x: number; y: number; handled: boolean } | undefined;

  function nextStop(direction: number) {
    const { start, end } = bounds();
    const position = window.scrollY;
    if (position < start - 1 || position > end + 1) return;
    if (direction < 0 && position <= start + 1) return;
    // Advance into the page on the gesture after the final pose. This also
    // releases touch sequences whose native scroll was already canceled.
    if (direction > 0 && position >= end - 1) {
      return { position: end + distance, walking: false };
    }
    const beat = (position - start) / distance;
    const walking = walkingRanges().find((range) =>
      direction > 0
        ? beat >= range.start - 0.01 && beat < range.end - 0.01
        : beat > range.start + 0.01 && beat <= range.end + 0.01,
    );
    if (walking) {
      const destination = direction > 0 ? walking.end : walking.start;
      return { position: start + destination * distance, walking: true };
    }
    const next = direction > 0 ? Math.floor(beat + 0.01) + 1 : Math.ceil(beat - 0.01) - 1;
    return { position: Math.max(start, Math.min(end, start + next * distance)), walking: false };
  }

  function moveTo(stop: { position: number; walking: boolean }) {
    const duration = stop.walking
      ? (Math.abs(stop.position - window.scrollY) / distance) * bannerStepDuration
      : bannerStepDuration;
    settleUntil = performance.now() + duration * 1000;
    if (stop.walking) onWalk(stop.position, duration);
    window.scrollTo({ top: stop.position, behavior: "instant" });
  }

  function onWheel(event: WheelEvent) {
    if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    if (document.querySelector("dialog[open]")) return;
    if (event.timeStamp - lastWheel >= wheelGestureGap) wheelHandled = false;
    lastWheel = event.timeStamp;
    if (!event.cancelable) return;
    if (wheelHandled) {
      event.preventDefault();
      return;
    }
    const stop = nextStop(Math.sign(event.deltaY));
    if (stop === undefined) return;
    event.preventDefault();
    wheelHandled = true;
    if (performance.now() >= settleUntil) moveTo(stop);
  }

  function onTouchStart(event: TouchEvent) {
    const point = event.touches.length === 1 ? event.touches[0] : undefined;
    swipe = point ? { x: point.clientX, y: point.clientY, handled: false } : undefined;
  }

  function onTouchMove(event: TouchEvent) {
    const point = event.touches.length === 1 ? event.touches[0] : undefined;
    if (!point || !swipe || !event.cancelable) return;
    const dy = swipe.y - point.clientY;
    if (!swipe.handled && Math.abs(dy) <= Math.abs(swipe.x - point.clientX)) return;
    const stop = nextStop(Math.sign(dy));
    if (!swipe.handled && stop === undefined) return;
    event.preventDefault();
    if (!swipe.handled && stop !== undefined && Math.abs(dy) >= swipeThreshold) {
      swipe.handled = true;
      if (performance.now() >= settleUntil) moveTo(stop);
    }
  }

  function endSwipe() {
    swipe = undefined;
  }

  window.addEventListener("wheel", onWheel, { passive: false });
  section.addEventListener("touchstart", onTouchStart, { passive: true });
  section.addEventListener("touchmove", onTouchMove, { passive: false });
  section.addEventListener("touchend", endSwipe);
  section.addEventListener("touchcancel", endSwipe);
  return () => {
    window.removeEventListener("wheel", onWheel);
    section.removeEventListener("touchstart", onTouchStart);
    section.removeEventListener("touchmove", onTouchMove);
    section.removeEventListener("touchend", endSwipe);
    section.removeEventListener("touchcancel", endSwipe);
  };
}
