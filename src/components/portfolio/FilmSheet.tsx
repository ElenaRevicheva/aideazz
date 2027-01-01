import { useEffect, useRef, type ReactNode } from "react";
import { FILM_MEDIA } from "./filmMedia";
import { toSpanishFilm } from "./filmTextEs";
import { useTranslation } from "react-i18next";
import "./film-sheet.css";

/**
 * 25 Dec 2026 (Elena): one card of the APPROVED v2 portfolio design. A film loop on top (place caption,
 * thin tech lines, a Claude Academy quote typed in), the card's own content below. The video loads only
 * when the card scrolls into view, so the page still opens fast.
 */
export function FilmSheet({ film, tall, children, className = "", id }: { film: keyof typeof FILM_MEDIA | string; tall?: boolean; children: ReactNode; className?: string; id?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith("es") ? "es" : "en";
  const html = lang === "es" ? toSpanishFilm(FILM_MEDIA[film] || "") : (FILM_MEDIA[film] || "");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bq = el.querySelector(".q blockquote") as HTMLElement | null;
    if (bq && !reduce && !bq.dataset.typed) {
      const text = bq.textContent || "";
      bq.dataset.typed = "1";
      bq.setAttribute("aria-label", text);
      bq.textContent = "";
      [...text].forEach((c, i) => {
        const sp = document.createElement("span");
        sp.className = i === 0 && c === "“" ? "ch oq" : "ch";
        sp.setAttribute("aria-hidden", "true");
        sp.textContent = c;
        sp.style.transitionDelay = (1.5 + i * 0.034).toFixed(3) + "s";
        bq.appendChild(sp);
      });
      const fc = el.querySelector(".q figcaption") as HTMLElement | null;
      if (fc) fc.style.transitionDelay = (1.7 + text.length * 0.034).toFixed(2) + "s";
    }
    const video = el.querySelector("video") as HTMLVideoElement | null;
    // 26 Dec 2026 (Elena): play only when in view AND on the visible side of the flip card.
    let inView = false;
    let wait = 0;
    let started = false;
    const sync = () => {
      const face = el.closest("[data-face]")?.getAttribute("data-face");
      const flipped = document.documentElement.dataset.pfFlipped === "1";
      const faceOk = !face || (face === "back") === flipped;
      // 27 Dec 2026 (Elena): back-side films stuttered right after the flip, because they started while the
      // card was still turning. Wait until the back lies flat (pf-flat-back), then start them one by one.
      const settled = face !== "back" || !!el.closest(".pf-flat-back");
      if (inView && faceOk && !settled) {
        window.clearTimeout(wait);
        wait = window.setTimeout(sync, 200);
        return;
      }
      if (inView && faceOk && face === "back" && !started) {
        started = true;
        const all = [...document.querySelectorAll('[data-face="back"] .fs-sheet')];
        const order = Math.max(0, all.indexOf(el));
        window.clearTimeout(wait);
        wait = window.setTimeout(sync, 120 + order * 220);
        return;
      }
      if (inView && faceOk) {
        el.classList.add("on");
        if (video) {
          if (!video.src && video.dataset.src) video.src = video.dataset.src;
          if (!reduce) video.play().catch(() => {});
        }
      } else if (video && !video.paused) {
        video.pause();
      }
    };
    const io = new IntersectionObserver(
      (entries) => { for (const e of entries) { inView = e.isIntersecting; sync(); } },
      { threshold: 0.2 }
    );
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-pf-flipped"] });
    io.observe(el);
    return () => { io.disconnect(); mo.disconnect(); window.clearTimeout(wait); };
  }, [film, lang]);

  return (
    <div ref={ref} id={id} className={`fs-sheet${tall ? " fs-tall" : ""} ${className}`}>
      <div className="media" dangerouslySetInnerHTML={{ __html: html }} />
      <div className="fs-body">{children}</div>
    </div>
  );
}
