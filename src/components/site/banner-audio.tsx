import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState, type RefObject } from "react";
import bannerAudio from "@/assets/banner-audio.mp3";

export function BannerAudio({ story }: { story: RefObject<HTMLElement | null> }) {
  const media = useRef<HTMLAudioElement>(null);
  const preference = useRef<"auto" | "on" | "off">("auto");
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const section = story.current;
    const audio = media.current;
    if (!section || !audio) return;

    let attempted = false;
    const sync = (interaction = false) => {
      const bounds = section.getBoundingClientRect();
      const scrollStory = section.hasAttribute("data-scroll-story");
      const bannerHeight = scrollStory ? window.innerHeight - 2 : window.innerHeight / 2;
      const insideBanner = bounds.top <= 1 && bounds.bottom >= bannerHeight;
      if (document.hidden || !insideBanner) {
        audio.pause();
        return;
      }
      if (!audio.paused || audio.ended || preference.current === "off") return;
      if (preference.current === "on" || !attempted || interaction) {
        attempted = true;
        void audio.play().catch(() => {});
      }
    };

    const onVisibility = () => sync();
    const onInteraction = (event: MouseEvent) => {
      if (!event.isTrusted || !(event.target instanceof Element)) return;
      if (event.target.closest(".hero-audio, a")) return;
      sync(true);
    };

    window.addEventListener("scroll", onVisibility, { passive: true });
    window.addEventListener("resize", onVisibility);
    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("click", onInteraction, true);
    sync();
    return () => {
      window.removeEventListener("scroll", onVisibility);
      window.removeEventListener("resize", onVisibility);
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("click", onInteraction, true);
      audio.pause();
    };
  }, [story]);

  const toggle = () => {
    const audio = media.current;
    if (!audio) return;
    if (!audio.paused) {
      preference.current = "off";
      audio.pause();
      return;
    }
    preference.current = "on";
    if (audio.ended) audio.currentTime = 0;
    void audio.play().catch(() => {});
  };

  return (
    <>
      <audio
        ref={media}
        src={bannerAudio}
        preload="none"
        onPlay={() => {
          preference.current = "on";
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => {
          preference.current = "off";
          setPlaying(false);
          setUnavailable(true);
        }}
      />
      <button className="hero-audio" type="button" onClick={toggle} disabled={unavailable}>
        {playing ? (
          <Volume2 size={16} aria-hidden="true" />
        ) : (
          <VolumeX size={16} aria-hidden="true" />
        )}
        <span>{unavailable ? "Audio unavailable" : playing ? "Pause audio" : "Play audio"}</span>
      </button>
    </>
  );
}
