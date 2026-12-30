import { ArrowRight, Sparkles, Cable } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import GradientMesh from "./GradientMesh";
import { scrollToInquiryForm } from "@/lib/scrollToInquiryForm";

const HeroSection = () => {
  const { t } = useTranslation();

  const renderSublineWithGradientZ = (text: string) => {
    const zIndex = text.indexOf("Z");
    if (zIndex === -1) {
      return text;
    }

    return (
      <>
        {text.slice(0, zIndex)}
        <span className="gradient-text">Z</span>
        {text.slice(zIndex + 1)}
      </>
    );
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

  return (
    <section id="home" className="pt-32 pb-20 relative overflow-hidden">
      {/* Gradient Mesh Background */}
      <GradientMesh />
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
          >
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium text-purple-300">{t("hero.badge")}</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-7xl font-bold font-poppins mb-8 leading-tight"
          >
            {t("hero.title")}
            <br />
            {/* 30 Dec 2026 (Elena): "From Struggle to Success" hidden, not deleted — set true to show */}
            {false && <span className="gradient-text">{t("hero.titleHighlight")}</span>}
            <span className="text-white/95 text-3xl md:text-5xl">
              {renderSublineWithGradientZ(t("hero.titleSubHighlight"))}
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed max-w-3xl mx-auto"
          >
            {t("hero.description")}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center items-center"
          >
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
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
