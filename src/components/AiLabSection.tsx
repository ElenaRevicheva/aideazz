import {
  MessageCircle,
  Zap,
  Search,
  Film,
  ShieldCheck,
  Gem,
  FlaskConical,
  BookOpen,
  TrendingUp,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { scrollToInquiryForm } from "@/lib/scrollToInquiryForm";
import { Button } from "@/components/ui/button";

/**
 * Commercial AI Lab services on the vision homepage — mirrors portfolio whatIBuild
 * copy (shared i18n keys). CTAs deep-link to /portfolio inquiry; does not alter
 * Platform / Agents / Vision sections.
 */
const SERVICES = [
  {
    icon: Zap,
    titleKey: "whatIBuild.item2Title",
    descKey: "whatIBuild.item2Desc",
    homeDescKey: "whatIBuild.homeNeutral.item2Desc", // 1 Jan 2027 (Elena): neutral wording on the home page only; the portfolio keeps descKey
    iconColor: "text-blue-300",
    iconBg: "bg-blue-500/15 border-blue-500/30",
    cardBg: "bg-blue-600/10 border-blue-500/25",
  },
  {
    link: { href: "https://aideazz.xyz/api", labelKey: "whatIBuild.auditLink" },
    icon: Search,
    titleKey: "whatIBuild.item3Title",
    descKey: "whatIBuild.item3Desc",
    homeDescKey: "whatIBuild.homeNeutral.item3Desc", // 1 Jan 2027 (Elena): neutral wording on the home page only; the portfolio keeps descKey
    iconColor: "text-emerald-300",
    iconBg: "bg-emerald-500/15 border-emerald-500/30",
    cardBg: "bg-emerald-600/10 border-emerald-500/25",
  },
  {
    icon: MessageCircle,
    titleKey: "whatIBuild.item1Title",
    descKey: "whatIBuild.item1Desc",
    iconColor: "text-purple-300",
    iconBg: "bg-purple-500/15 border-purple-500/30",
    cardBg: "bg-purple-600/10 border-purple-500/25",
  },
  // 30 Dec 2026 (Elena): same list as the portfolio — AI Research & Due Diligence card added.
  {
    icon: BookOpen,
    titleKey: "whatIBuild.researchTitle",
    descKey: "whatIBuild.researchDesc",
    homeDescKey: "whatIBuild.homeNeutral.researchDesc", // 1 Jan 2027 (Elena): neutral wording on the home page only; the portfolio keeps descKey
    iconColor: "text-sky-300",
    iconBg: "bg-sky-500/15 border-sky-500/30",
    cardBg: "bg-sky-600/10 border-sky-500/25",
  },
  // 30 Dec 2026 (Elena): video ads hidden here as on the portfolio (27 Dec); kept, set hidden false to show.
  {
    hidden: true,
    icon: Film,
    titleKey: "whatIBuild.item4Title",
    descKey: "whatIBuild.item4Desc",
    iconColor: "text-pink-300",
    iconBg: "bg-pink-500/15 border-pink-500/30",
    cardBg: "bg-pink-600/10 border-pink-500/25",
  },
  {
    icon: ShieldCheck,
    titleKey: "whatIBuild.item5Title",
    descKey: "whatIBuild.item5Desc",
    homeDescKey: "whatIBuild.homeNeutral.item5Desc", // 1 Jan 2027 (Elena): neutral wording on the home page only; the portfolio keeps descKey
    iconColor: "text-amber-300",
    iconBg: "bg-amber-500/15 border-amber-500/30",
    cardBg: "bg-amber-600/10 border-amber-500/25",
  },
  // 30 Dec 2026 (Elena): AI Growth Operator card, as on the portfolio.
  {
    link: { hrefKey: "whatIBuild.growthHref", labelKey: "whatIBuild.growthLink" },
    icon: TrendingUp,
    titleKey: "whatIBuild.growthTitle",
    descKey: "whatIBuild.growthDesc",
    homeDescKey: "whatIBuild.homeNeutral.growthDesc", // 1 Jan 2027 (Elena): neutral wording on the home page only; the portfolio keeps descKey
    iconColor: "text-violet-300",
    iconBg: "bg-violet-500/15 border-violet-500/30",
    cardBg: "bg-violet-600/10 border-violet-500/25",
  },
] as const;

const PROJECT_HREF = "/portfolio#portfolio-inquiry-form";

// 1 Jan 2027 (Elena): split an approved text into its first sentence (shown) and the rest (behind + more)
const firstSentence = (txt: string): [string, string] => {
  const m = txt.match(/^(.+?[.?!])\s+([\s\S]+)$/);
  return m ? [m[1], m[2]] : [txt, ""];
};
// 2 Jan 2027 (Elena): cards smaller and equal: at most ~80 characters shown, the rest (word for word) behind + more
const shortLead = (txt: string, max = 100): [string, string] => {
  // 2 Jan 2027 (Elena): a short first sentence takes the next one too, so no card looks empty
  let [shown, rest] = firstSentence(txt);
  while (shown.length < 85 && rest) {
    const [next, after] = firstSentence(rest);
    shown = shown + " " + next;
    rest = after;
  }
  if (shown.length <= max) return [shown, rest];
  const cut = shown.lastIndexOf(" ", max);
  const head = shown.slice(0, cut > 40 ? cut : max).replace(/[,;:\s]+$/, "");
  const tail = shown.slice(shown.slice(0, cut > 40 ? cut : max).length).trim();
  return [head + "…", "…" + tail + (rest ? " " + rest : "")];
};

const AiLabSection = () => {
  const { t } = useTranslation();

  return (
    <section id="ai-lab" className="pt-6 pb-12 md:pt-14 md:pb-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto mb-12"
        >
          {/* 1 Jan 2027 (Elena, design step: 2027 navy + cream): AI Lab pill hidden, not deleted */}
          {false && <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
            <FlaskConical className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-medium text-emerald-300">{t("nav.aiLab")}</span>
          </div>}
          <h2 className="text-[34px] md:text-[48px] font-normal font-['Newsreader',Georgia,serif] leading-[1.05] tracking-[-0.02em] text-[#f6efdc] mb-4">
            <span><span className="text-[#cbbede]">AI</span>{t("aiLab.title").replace(/^AI/, "")}</span>
          </h2>
          <p className="text-[19px] md:text-[24px] font-['Newsreader',Georgia,serif] text-[#e9d9a6] mb-2">
            {t("whatIBuild.tagline")}
          </p>
          <p className="text-sm md:text-[15px] text-[#c9c2ad] tracking-wide mb-7">
            {t("whatIBuild.lanes")}
          </p>
          {/* 1 Jan 2027 (Elena): Open portfolio + Free AI Visibility Audit hidden here, not deleted — duplicates of the card links; set true to show */}
          {false && (
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-2">
            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-2 border-b border-[#f3ead3]/25 hover:border-[#e9d9a6] py-1.5 text-[15px] text-[#f3ead3] hover:text-[#f6efdc] transition-colors"
            >
              {t("aiLab.portfolioCta")}
              <ArrowUpRight className="w-4 h-4 text-[#e9d9a6]" strokeWidth={1.5} />
            </Link>
            <a
              href="https://aideazz.xyz/api"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 border-b border-[#f3ead3]/25 hover:border-[#e9d9a6] py-1.5 text-[15px] text-[#f3ead3] hover:text-[#f6efdc] transition-colors"
            >
              {t("aiLab.auditCta")}
              <ArrowUpRight className="w-4 h-4 text-[#e9d9a6]" strokeWidth={1.5} />
            </a>
          </div>
          )}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-stretch lg:auto-rows-fr gap-3 sm:gap-4 max-w-6xl mx-auto mb-14">
          {SERVICES.filter((s) => !("hidden" in s && s.hidden)).map((s, i) => (
            <motion.div
              key={s.titleKey}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="p-4 sm:p-[18px] rounded-xl border border-[#f3ead3]/12 bg-white/[0.025] hover:border-[#f3ead3]/25 transition-colors flex gap-3.5 h-full"
            >
              <div
                className="w-9 h-9 shrink-0 rounded-lg border border-[#f3ead3]/15 flex items-center justify-center"
              >
                <s.icon className="w-4 h-4 text-[#e9d9a6]" strokeWidth={1.5} />
              </div>
              <div className="min-w-0 flex-1 flex flex-col">{/* 2 Jan 2027 (Elena): equal cards, + MORE lined up at the bottom */}
                <h3 className="text-[16px] sm:text-[17px] font-['Newsreader',Georgia,serif] text-[#f6efdc] mb-1.5 leading-snug">
                  {t(s.titleKey)}
                </h3>
                {/* 1 Jan 2027 (Elena): like the portfolio: title visible, the text one "+ more" away */}
                {/* 1 Jan 2027 (Elena): first sentence of the approved text always visible, the rest one "+ more" away (was: details open) */}
                <p className="text-sm text-[#d8d1bc] leading-relaxed mb-1">{shortLead(t(("homeDescKey" in s && s.homeDescKey) ? s.homeDescKey : s.descKey))[0]}</p>
                <details className="group/more mt-auto">
                  <summary className="list-none cursor-pointer inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#bdb6a2] hover:text-[#e9d9a6] py-1 [&::-webkit-details-marker]:hidden"><span className="group-open/more:hidden">+</span><span className="hidden group-open/more:inline">−</span> {t("portfolioFilm.more")}</summary>
                  {shortLead(t(("homeDescKey" in s && s.homeDescKey) ? s.homeDescKey : s.descKey))[1] && <p className="mt-1.5 text-sm text-[#c9c2ad] leading-relaxed">{shortLead(t(("homeDescKey" in s && s.homeDescKey) ? s.homeDescKey : s.descKey))[1]}</p>}
                  <div className="mt-3">{/* 1 Jan 2027 (Elena): links inside + more, like the portfolio */}
                    {"link" in s && s.link && (
                      <a
                        href={"href" in s.link ? s.link.href : t(s.link.hrefKey)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block mb-2 text-sm text-[#e9d9a6] underline underline-offset-4 decoration-[#e9d9a6]/40 hover:text-[#f6efdc]"
                      >
                        {t(s.link.labelKey)}
                      </a>
                    )}
                    <Link
                      to={PROJECT_HREF}
                      className="inline-flex items-center gap-1.5 text-sm text-[#f3ead3] hover:text-[#e9d9a6] transition-colors"
                    >
                      {t("whatIBuild.ctaHint")}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </details>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-sm text-[#bdb6a2] uppercase tracking-[0.2em] mb-3">
            {t("whatIBuild.diffLabel")}
          </p>
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {/* 31 Dec 2026 (Elena): diff1 (repos/products/agents) hidden here, not deleted; the numbers live in the founder block */}
            {(["whatIBuild.diff2", "whatIBuild.diff3"] as const).map((k) => (
              <span
                key={k}
                className="text-[11px] sm:text-xs px-3 py-1.5 rounded-full border border-[#f3ead3]/15 text-[#d8cfb6]"
              >
                {t(k)}
              </span>
            ))}
          </div>
          <p className="text-[21px] sm:text-2xl md:text-[28px] font-['Newsreader',Georgia,serif] text-[#f6efdc] mb-5">
            {t("whatIBuild.punch")}
          </p>
          <Button
            type="button"
            size="lg"
            onClick={() => scrollToInquiryForm()}
            className="bg-transparent hover:bg-white/[0.04] border border-[#e9d9a6]/50 hover:border-[#e9d9a6] text-[#e9d9a6] hover:text-[#f6efdc] px-7 py-5 text-base rounded-lg shadow-none font-normal"
          >
            {t("whatIBuild.punchCta")}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default AiLabSection;
