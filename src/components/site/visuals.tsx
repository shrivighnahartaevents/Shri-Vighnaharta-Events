import { ArrowLeft, ArrowRight, Expand } from "lucide-react";
import { useRef, useState, type CSSProperties } from "react";
import { LazyMotion, domAnimation, useReducedMotion } from "framer-motion";
import * as m from "framer-motion/m";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { galleryPhotos, imagery, type GalleryPhoto } from "@/data/imagery";
import { Photo, WhatsApp } from "./primitives";

export function VenueComparison() {
  const [position, setPosition] = useState(50);
  return (
    <figure className="comparison">
      <div className="comparison-view" style={{ "--comparison": `${position}%` } as CSSProperties}>
        <Photo image={imagery.empty} sizes="(min-width: 800px) 75vw, 100vw" />
        <Photo
          image={imagery.transformed}
          className="comparison-reveal"
          sizes="(min-width: 800px) 75vw, 100vw"
        />
        <span className="comparison-label before">Before</span>
        <span className="comparison-label after">After</span>
        <span className="comparison-divider" aria-hidden="true">
          <span>‹ ›</span>
        </span>
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          aria-label="Compare before and after venue styling"
          aria-valuetext={`${position}% after styling`}
          onChange={(event) => setPosition(Number(event.currentTarget.value))}
        />
      </div>
      <figcaption>
        Venue styling concept. Drag the divider or use the arrow keys to compare.
      </figcaption>
    </figure>
  );
}

export function GalleryGrid({
  photos = galleryPhotos,
  filters = [],
  catalogue = false,
  limit = 6,
}: {
  photos?: GalleryPhoto[];
  filters?: readonly string[];
  catalogue?: boolean;
  limit?: number;
}) {
  const [filter, setFilter] = useState("All");
  const [visible, setVisible] = useState(limit);
  const [selection, setSelection] = useState<number | null>(null);
  const [didFilter, setDidFilter] = useState(false);
  const reducedMotion = useReducedMotion();
  const trigger = useRef<HTMLButtonElement>(null);
  const swipe = useRef<number | null>(null);
  const filtered = photos.filter(
    (photo) => filter === "All" || photo.categories.some((category) => category === filter),
  );
  const current = selection === null ? undefined : filtered[selection];

  function move(change: number) {
    if (filtered.length > 1)
      setSelection((index) =>
        index === null ? index : (index + change + filtered.length) % filtered.length,
      );
  }

  return (
    <div className="gallery">
      {filters.length > 0 && (
        <div className="filter-row" aria-label="Filter designs">
          {["All", ...filters].map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => {
                setDidFilter(true);
                setFilter(category);
                setVisible(limit);
              }}
              data-track="gallery_filter"
            >
              {category}
            </button>
          ))}
        </div>
      )}
      <LazyMotion features={domAnimation} strict>
        <div className={catalogue ? "catalogue-grid" : "masonry"} key={filter}>
          {filtered.slice(0, visible).map((photo, index) => (
            <m.figure
              className="gallery-card"
              key={photo.id}
              initial={didFilter && !reducedMotion ? { opacity: 0, y: 8 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.28,
                delay: didFilter && !reducedMotion ? Math.min(index, 5) * 0.035 : 0,
              }}
            >
              <button
                type="button"
                className="gallery-image"
                aria-label={`View ${photo.title}`}
                onClick={(event) => {
                  trigger.current = event.currentTarget;
                  setSelection(index);
                }}
                data-track="gallery_open"
              >
                <Photo
                  image={photo.image}
                  sizes="(min-width: 1000px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
                <span className="gallery-expand">
                  <Expand size={17} aria-hidden="true" />
                </span>
              </button>
              <figcaption>
                <h3>{photo.title}</h3>
                {catalogue && (
                  <>
                    <p>{photo.description}</p>
                    <div className="button-row">
                      <button
                        className="text-link"
                        type="button"
                        onClick={(event) => {
                          trigger.current = event.currentTarget;
                          setSelection(index);
                        }}
                      >
                        View Details
                      </button>
                      <WhatsApp subject={photo.title} className="text-link">
                        Enquire on WhatsApp
                      </WhatsApp>
                    </div>
                  </>
                )}
              </figcaption>
            </m.figure>
          ))}
        </div>
      </LazyMotion>
      {visible < filtered.length && (
        <button
          className="button button-outline load-more"
          type="button"
          onClick={() => setVisible((count) => count + limit)}
        >
          Load More
        </button>
      )}
      <Dialog
        open={Boolean(current)}
        onOpenChange={(open) => {
          if (!open) setSelection(null);
        }}
      >
        {current && (
          <DialogContent
            className="lightbox"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              trigger.current?.focus();
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                move(event.key === "ArrowLeft" ? -1 : 1);
              }
            }}
          >
            <div
              className="lightbox-image"
              onTouchStart={(event) => {
                swipe.current = event.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(event) => {
                const end = event.changedTouches[0]?.clientX;
                if (
                  swipe.current !== null &&
                  end !== undefined &&
                  Math.abs(end - swipe.current) > 45
                )
                  move(end < swipe.current ? 1 : -1);
                swipe.current = null;
              }}
            >
              <Photo image={current.image} sizes="90vw" />
              {filtered.length > 1 && (
                <div className="lightbox-controls">
                  <button type="button" aria-label="Previous image" onClick={() => move(-1)}>
                    <ArrowLeft />
                  </button>
                  <button type="button" aria-label="Next image" onClick={() => move(1)}>
                    <ArrowRight />
                  </button>
                </div>
              )}
            </div>
            <div className="lightbox-caption" aria-live="polite">
              <DialogTitle>{current.title}</DialogTitle>
              <DialogDescription>{current.description}</DialogDescription>
              {catalogue && (
                <WhatsApp subject={current.title} className="button button-gold">
                  Enquire on WhatsApp
                </WhatsApp>
              )}
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
