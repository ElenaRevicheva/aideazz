
import { useState } from "react";
import { Menu, X, Brain, Sparkles, ChevronDown, Home, Layers, Heart, Boxes, Fingerprint, Compass, Users, Code2, Briefcase, Activity, Search, CalendarClock, BookOpen, MessageCircle, FileText, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import { motion } from "framer-motion";
import { scrollToInquiryForm } from "@/lib/scrollToInquiryForm";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<null | "page" | "tools">(null);
  const { t } = useTranslation();

  const navItems = [
    { name: t("nav.home"), href: "#home" },
    // AI Lab first — matches the page order, where the sellable section now leads.
    { name: t("nav.aiLab"), href: "#ai-lab" },
    { name: t("nav.espaluz"), href: "#espaluz" },
    { name: t("nav.platform"), href: "#platform" },
    { name: t("nav.agents"), href: "#agents" },
    { name: t("nav.vision"), href: "#vision" },
    { name: t("nav.team"), href: "#team" },
    { name: t("nav.vibeCoding"), href: "#vibe-coding" },
    // { name: t("nav.invest"), href: "#invest" }, // 30 Dec 2026 (Elena): hidden, not deleted — set true to show
  ];
  // 1 Jan 2027 (Elena): waterfall menu like the SOP page — same sections, each with a one-line promise.
  const pageIcons: Record<string, typeof Home> = { "#home": Home, "#ai-lab": Layers, "#espaluz": Heart, "#platform": Boxes, "#agents": Fingerprint, "#vision": Compass, "#team": Users, "#vibe-coding": Code2 };
  const pageDesc: Record<string, string> = { "#home": "nav.dHome", "#ai-lab": "nav.dAiLab", "#espaluz": "nav.dEspaluz", "#platform": "nav.dPlatform", "#agents": "nav.dAgents", "#vision": "nav.dVision", "#team": "nav.dTeam", "#vibe-coding": "nav.dVibe" };
  const toolGroups = [
    { head: "nav.toolsBusiness", items: [
      { href: "https://aideazz.xyz/api", label: "cta.proofApi", desc: "nav.dApi", Icon: Search },
      { href: "https://aideazz.xyz/AIdeazz_AI_Growth_Operator_2026.pdf", label: "cta.proofGrowth", desc: "nav.dGrowth", Icon: TrendingUp },
      { href: "https://aideazz.xyz/atlas", label: "cta.proofAtlas", desc: "nav.dAtlas", Icon: CalendarClock },
      { href: "https://aideazz.xyz/portfolio", label: "cta.proofPortfolio", desc: "nav.dPortfolio", Icon: Briefcase },
    ] },
    { head: "nav.toolsProof", items: [
      { href: "https://aideazz.xyz/sop-ai-ops.html", label: "cta.proofFleet", desc: "nav.dFleet", Icon: Activity },
      { href: "https://aideazz.xyz/ai-ops-wiki.html", label: "cta.proofWiki", desc: "nav.dWiki", Icon: BookOpen },
      { href: "https://app.espaluz.lat/", label: "cta.proofEspaluz", desc: "nav.dEspaluzApp", Icon: MessageCircle },
      { href: "https://aideazz.xyz/Elena_Revicheva_Professional_Outlook_2026.pdf", label: "cta.proofOutlook", desc: "nav.dOutlook", Icon: FileText },
    ] },
  ];
  const Row = ({ href, label, desc, Icon, external, onClick }: { href: string; label: string; desc: string; Icon: typeof Home; external?: boolean; onClick?: () => void }) => (
    <a href={href} onClick={onClick} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group/row flex items-start gap-3 rounded-lg px-3 py-2.5 hover:bg-white/[0.04] transition-colors cursor-pointer" style={{ pointerEvents: "auto" }}>
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#f3ead3]/10 bg-white/[0.03]"><Icon className="h-4 w-4 text-[#e9d9a6]" strokeWidth={1.4} /></span>
      <span className="min-w-0"><span className="block text-[14.5px] text-[#f6efdc] group-hover/row:text-white">{label}{external ? " ↗" : ""}</span><span className="block text-[12.5px] leading-snug text-[#bdb6a2]">{desc}</span></span>
    </a>
  );
  const PagePanel = ({ onPick }: { onPick?: () => void }) => (
    <div>
      <p className="px-3 pb-2 text-[10.5px] tracking-[0.2em] uppercase text-[#e9d9a6]/70">{t("nav.thisPage")}</p>
      <div className="grid sm:grid-cols-2 gap-x-2">{navItems.map((it) => <Row key={it.href} href={it.href} label={it.name} desc={t(pageDesc[it.href])} Icon={pageIcons[it.href] || Home} onClick={onPick} />)}</div>
    </div>
  );
  const ToolsPanel = ({ onPick }: { onPick?: () => void }) => (
    <div className="grid sm:grid-cols-2 gap-x-2">
      {toolGroups.map((g) => (
        <div key={g.head}>
          <p className="px-3 pb-2 pt-1 text-[10.5px] tracking-[0.2em] uppercase text-[#e9d9a6]/70">{t(g.head)}</p>
          {g.items.map((it) => <Row key={it.href} href={it.href} label={t(it.label)} desc={t(it.desc)} Icon={it.Icon} external onClick={onPick} />)}
        </div>
      ))}
    </div>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] py-4 pointer-events-none">
      <div className="container mx-auto px-6">
        <div className="rounded-xl border border-white/[0.06] bg-[#0d1526]/90 backdrop-blur-md px-5 py-3 pointer-events-auto">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div 
              className="flex items-center gap-2.5"
              transition={{ duration: 0.2 }}
            >
              {/* 31 Dec 2026 (Elena, design step 1: Granola-style first screen, navy + cream): the AZ mark (very soft cream to lavender) replaces the brain block; brain kept below, switched off */}
              <img src="/media/az-mark-line.png" alt="" aria-hidden className="h-12 w-auto" />
              {false && <motion.div 
                className="p-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg animate-breathe"
              >
                <Brain className="w-6 h-6 text-white" />
              </motion.div>}
              <span className="flex flex-col leading-none"><span className="text-[28px] font-normal font-['Newsreader',Georgia,serif] tracking-[0.005em] text-[#f6efdc]">
                <span className="text-[#cbbede]">AI</span>deazz{/* 31 Dec 2026 (Elena): .xyz hidden, not deleted */}{false && <span className="text-[#e9d9a6]">.xyz</span>}
              </span><span className="mt-1.5 flex items-center gap-2 text-[11px] tracking-[0.42em] text-[#d8cfb6]"><span className="h-px w-4 bg-[#cbbede]/60"></span>AI LAB<span className="h-px w-4 bg-[#e9d9a6]/70"></span></span></span>
            </motion.div>

            {/* Desktop Navigation */}
            {/* 1 Jan 2027 (Elena): two waterfall menus; the old flat links are kept below, switched off */}
            <div className="hidden md:flex items-center gap-2 pointer-events-auto relative" onMouseLeave={() => setOpenMenu(null)}>
              {(["page", "tools"] as const).map((m) => (
                <div key={m} className="relative" onMouseEnter={() => setOpenMenu(m)}>
                  <button type="button" onClick={() => setOpenMenu(openMenu === m ? null : m)} aria-expanded={openMenu === m} className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[15.5px] transition-colors cursor-pointer bg-transparent border-0 ${openMenu === m ? "text-[#f6efdc] bg-white/[0.05]" : "text-[#d3ccb8] hover:text-[#f6efdc]"}`}>
                    {t(m === "page" ? "nav.thisPage" : "nav.tools")}<ChevronDown className={`h-4 w-4 transition-transform ${openMenu === m ? "rotate-180" : ""}`} strokeWidth={1.5} />
                  </button>
                </div>
              ))}
              <div className={`absolute right-0 top-full pt-3 ${openMenu ? "" : "hidden"}`}>
                <div className="w-[640px] rounded-2xl border border-[#f3ead3]/[0.14] bg-[#0d1526] backdrop-blur-xl p-4 shadow-2xl shadow-black/40">
                  <div className={openMenu === "page" ? "" : "hidden"}><PagePanel onPick={() => setOpenMenu(null)} /></div>
                  <div className={openMenu === "tools" ? "" : "hidden"}><ToolsPanel onPick={() => setOpenMenu(null)} /></div>
                </div>
              </div>
            </div>
            <div className="hidden">
              {false && navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-[15.5px] tracking-[0.005em] text-[#d3ccb8] hover:text-[#f6efdc] transition-colors duration-200 font-normal cursor-pointer relative z-[110]"
                  style={{ pointerEvents: 'auto' }}
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Desktop CTA & Language Switcher */}
            <div className="hidden md:flex items-center gap-4">
              <LanguageSwitcher />
              <Button
                type="button"
                className="text-[14px] text-[#e9d9a6] hover:text-[#f6efdc] bg-transparent hover:bg-transparent border-0 shadow-none px-0 py-2 rounded-none font-normal"
                onClick={() => scrollToInquiryForm()}
              >
                {t("nav.cta")} →
              </Button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-[#f3ead3] hover:text-[#e9d9a6] transition-colors relative z-[120] pointer-events-auto cursor-pointer bg-transparent rounded-lg"
              onClick={() => setIsOpen(!isOpen)}
              style={{ pointerEvents: 'auto' }}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="md:hidden mt-4 pt-4 border-t border-white/10 pointer-events-auto relative z-[110]">
              <div className="flex flex-col gap-4 max-h-[70vh] overflow-y-auto">
                {/* 1 Jan 2027 (Elena): the same waterfall on the phone; old flat list kept below, switched off */}
                <PagePanel onPick={() => setIsOpen(false)} />
                <div className="h-px bg-[linear-gradient(to_right,transparent,rgba(233,217,166,0.22),transparent)]" />
                <ToolsPanel onPick={() => setIsOpen(false)} />
                {false && navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 font-medium py-2 cursor-pointer relative z-[110]"
                    onClick={() => setIsOpen(false)}
                    style={{ pointerEvents: 'auto' }}
                  >
                    {item.name}
                  </a>
                ))}
                <div className="flex items-center justify-center py-2">
                  <LanguageSwitcher />
                </div>
                <Button
                  type="button"
                  className="text-[#e9d9a6] hover:text-[#f6efdc] bg-transparent hover:bg-transparent border-0 shadow-none px-0 py-2 rounded-none font-medium mt-4"
                  onClick={() => {
                    setIsOpen(false);
                    scrollToInquiryForm();
                  }}
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  {t("nav.cta")}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
