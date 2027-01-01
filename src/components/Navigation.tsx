
import { useState } from "react";
import { Menu, X, Brain, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import { motion } from "framer-motion";
import { scrollToInquiryForm } from "@/lib/scrollToInquiryForm";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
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
            <div className="hidden md:flex items-center gap-8 pointer-events-auto">
              {navItems.map((item) => (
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
              <div className="flex flex-col gap-4">
                {navItems.map((item) => (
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
