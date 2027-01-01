import { ArrowRight, Sparkles, Cable } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import GradientMesh from "./GradientMesh";
import { scrollToInquiryForm } from "@/lib/scrollToInquiryForm";

const HeroSection = () => {
  const { t } = useTranslation();

  const renderSublineWithGradientZ = (text: string) => {
    // 31 Dec 2026 (Elena, design step 1: Granola-style first screen, navy + cream): plain cream line, the gradient Z is switched off
    return text;
  };
  
  const scrollToEspaLuz = () => {
    const espaluzSection = document.getElementById('espaluz');
    if (espaluzSection) {
      espaluzSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPlatform = () => {
    const platformSection = document.getElementById('platform');
    if (platformSection) {
      platformSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    scrollToInquiryForm();
  };

  // 31 Dec 2026 (Elena, design step 1: Granola-style first screen, navy + cream): arrow is drawn at the right of each row, so a trailing arrow in the label is not repeated
  const noArrow = (s: string) => s.replace(/\s*→\s*$/, "");

  return (
    <section id="home" className="pt-32 pb-6 md:pb-14 relative overflow-hidden bg-[linear-gradient(to_bottom,#0d1526_88%,transparent)]">
      {/* 31 Dec 2026 (Elena, design step 1: Granola-style first screen, navy + cream): purple/rose mesh switched off, not deleted — set true to show */}
      {false && <GradientMesh />}
      <div className="container mx-auto px-6 text-left relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* 31 Dec 2026 (Elena): badge hidden, not deleted — the headline already says it */}
          {false && <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center mb-4"
          >
            <span className="text-sm font-medium text-[#bfb8a5]">{t("hero.badge")}</span>
          </motion.div>}
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[38px] md:text-[56px] font-normal font-['Newsreader',Georgia,serif] mb-6 leading-[1.02] tracking-[-0.02em] text-[#f6efdc]"
          >
            {t("hero.title")}
            <br />
            {/* 30 Dec 2026 (Elena): "From Struggle to Success" hidden, not deleted — set true to show */}
            {false && <span className="gradient-text">{t("hero.titleHighlight")}</span>}
            <span className="block mt-4 text-[20px] md:text-[28px] leading-tight tracking-normal text-[#e9d9a6]">
              {renderSublineWithGradientZ(t("hero.titleSubHighlight"))}
            </span>
          </motion.h1>
          
          <div className="md:grid md:grid-cols-[1.35fr_1fr] md:gap-16 md:items-start">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[17px] md:text-[19px] text-gray-300 mb-10 md:mb-0 leading-relaxed text-justify hyphens-auto"
          >
            {t("hero.description")}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col w-full max-w-xl border-b border-[#f3ead3]/15"
          >
            {/* 31 Dec 2026 (Elena, design step 1: Granola-style first screen, navy + cream): the three buttons became link rows; same actions, same labels. Old buttons kept below, switched off */}
            <button type="button" onClick={scrollToEspaLuz} className="group w-full flex items-center justify-between gap-4 border-t border-[#f3ead3]/15 py-4 text-left transition-colors hover:bg-white/[0.03]">
              <span className="font-['Newsreader',Georgia,serif] text-[21px] md:text-2xl text-[#e9d9a6]">{t("hero.tryEspaLuz")}</span>
              <ArrowRight className="w-6 h-6 text-[#e9d9a6] transition-transform group-hover:translate-x-1" strokeWidth={1.25} aria-hidden />
            </button>
            <button type="button" onClick={scrollToPlatform} className="group w-full flex items-center justify-between gap-4 border-t border-[#f3ead3]/15 py-4 text-left transition-colors hover:bg-white/[0.03]">
              <span className="text-[15px] md:text-base text-[#f3ead3]">{t("hero.learnMore")}</span>
              <ArrowRight className="w-4 h-4 text-[#f3ead3] transition-transform group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
            </button>
            <button type="button" onClick={scrollToContact} className="group w-full flex items-center justify-between gap-4 border-t border-[#f3ead3]/15 py-4 text-left transition-colors hover:bg-white/[0.03]">
              <span className="text-[15px] md:text-base text-[#f3ead3]">{noArrow(t("hero.inquiryCta"))}</span>
              <ArrowRight className="w-4 h-4 text-[#f3ead3] transition-transform group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
            </button>
            {false && (<>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                onClick={scrollToEspaLuz}
                className="ripple-effect neon-glow bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg transition-all duration-300"
              >
                {t("hero.tryEspaLuz")}
                <motion.div
                  animate={{ x: [0, 3, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="inline-block ml-2"
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.div>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                onClick={scrollToPlatform}
                variant="outline" 
                className="ripple-effect border-white/20 text-white hover:bg-white/10 px-8 py-4 rounded-full font-semibold text-lg"
              >
                {t("hero.learnMore")}
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                type="button"
                onClick={scrollToContact}
                variant="outline"
                className="ripple-effect border-purple-400/40 text-purple-100 hover:bg-purple-500/15 px-8 py-4 rounded-full font-semibold text-lg"
              >
                <Cable className="w-5 h-5 mr-2 inline-block" aria-hidden />
                {t("hero.inquiryCta")}
              </Button>
            </motion.div>
            </>)}
          </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
