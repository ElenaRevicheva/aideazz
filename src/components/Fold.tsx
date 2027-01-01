import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";

/**
 * 1 Jan 2027 (Elena): long text stays on the page, only folded.
 * Shows the first lines with a soft fade and a "+ More" toggle (same look as the
 * AI Lab cards' "+ MORE"). If the text is already short, no toggle appears.
 * Nothing is removed: the full text is always in the page for readers and search engines.
 */
const Fold = ({ children, height = "7.5rem", className = "" }: { children: ReactNode; height?: string; className?: string }) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [needed, setNeeded] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => {
      if (open) return;
      setNeeded(el.scrollHeight > el.clientHeight + 12);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [open]);

  const collapsed = needed && !open;
  return (
    <div className={className}>
      <div
        ref={ref}
        style={{ maxHeight: open ? "none" : height }}
        className={`overflow-hidden ${collapsed ? "[mask-image:linear-gradient(to_bottom,black_55%,transparent)]" : ""}`}
      >
        {children}
      </div>
      {needed && (
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="mt-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#bdb6a2] hover:text-[#e9d9a6] transition-colors cursor-pointer bg-transparent border-0 p-0"
        >
          {open ? `− ${t("fold.less")}` : `+ ${t("fold.more")}`}
        </button>
      )}
    </div>
  );
};

export default Fold;
