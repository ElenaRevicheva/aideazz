import { Layers, ShoppingCart, Users, Zap, Coins, GitBranch, Heart, FileText, ArrowUpRight } from "lucide-react";
import Fold from "@/components/Fold";
import { useTranslation } from "react-i18next";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const AIdeazzPlatformSection = () => {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  
  return (
    <section ref={sectionRef} id="platform" className="py-12 md:py-20 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-8 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
            <Layers className="w-4 h-4 text-[#cbbede]" />
            <span className="text-sm font-medium text-[#cbbede]">{t("platform.badge")}</span>
          </div>
          <h2 className="text-[38px] md:text-[52px] font-normal mb-6" style={{ fontFamily: "Newsreader, Georgia, serif" }}>
            <span className="bg-gradient-to-r from-[#f6efdc] via-[#e9d9a6] to-[#cbbede] bg-clip-text text-transparent">{t("platform.title")}</span>
          </h2>
          <p className="text-xl text-gray-300 leading-relaxed">
            {t("platform.subtitle")}
          </p>
        </div>

        {/* Platform Description */}
        <div className="glass-card p-6 md:p-12 mb-8 md:mb-12 max-w-5xl mx-auto">
          <Fold height="9rem">{/* 1 Jan 2027 (Elena): folded, not removed */}
          <div className="text-lg text-gray-300 leading-relaxed space-y-6 text-justify hyphens-auto">
            <p>
              <strong className="text-white">{t("platform.description1")}</strong> {t("platform.description1Detail")}
            </p>
            <p>
              <strong className="text-[#cbbede]">{t("platform.description2")}</strong> {t("platform.description2Detail")}
            </p>
            {/* 31 Dec 2026 (Elena): hidden, not deleted — set true to show */}
            {false && (
            <p>
              <strong className="text-[#cbbede]">{t("platform.description3")}</strong> {t("platform.description3Detail")}
            </p>
            )}
            <p>
              <strong className="text-[#cbbede]">{t("platform.description4")}</strong> {t("platform.description4Detail")}
            </p>
          </div>
          </Fold>
        </div>

        {/* SOP proof-of-operations link: 2 Jan 2027 (Elena): moved next to See Live AI Agents; hidden here, not deleted */}
        {false && (
<div className="flex justify-center mb-8 md:mb-14">
          <a
            href="/sop-ai-ops.html"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-xl border border-[#f3ead3]/15 bg-white/[0.04] hover:bg-purple-500/10 hover:border-[#f3ead3]/15 transition-all duration-300 backdrop-blur-sm"
          >
            <FileText className="w-4 h-4 text-[#cbbede] flex-shrink-0" />
            <span className="text-sm font-semibold text-gray-200 group-hover:text-white transition-colors">
              AI Operations SOP — how the agents run in production
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#cbbede] group-hover:text-[#cbbede] transition-colors flex-shrink-0" />
          </a>
        </div>
        )}

        {/* Key Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 md:mb-16 max-w-5xl mx-auto">
          {/* marketplace card: 30 Dec 2026 (Elena): hidden, not deleted — set true to show */}
          {false && (
          <div className="glass-card p-8 hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-[#cbbede]/15 rounded-full">
                <ShoppingCart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white font-poppins">{t("platform.marketplaceTitle")}</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              {t("platform.marketplaceDescription")}
            </p>
          </div>
          )}

          {/* socialFi card: 30 Dec 2026 (Elena): hidden, not deleted — set true to show */}
          {false && (
          <div className="glass-card p-8 hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-[#cbbede]/15 rounded-full">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white font-poppins">{t("platform.socialFiTitle")}</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              {t("platform.socialFiDescription")}
            </p>
          </div>
          )}

          <div className="glass-card p-8 hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-[#a8d5b9]/15 rounded-full">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white font-poppins">{t("platform.evolutionTitle")}</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              {t("platform.evolutionDescription")}
            </p>
          </div>

          {/* web3 card: 30 Dec 2026 (Elena): hidden, not deleted — set true to show */}
          {false && (
          <div className="glass-card p-8 hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-[#e9d9a6]/15 rounded-full">
                <Coins className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white font-poppins">{t("platform.web3Title")}</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              {t("platform.web3Description")}
            </p>
          </div>
          )}

          <div className="glass-card p-8 hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-[#cbbede]/15 rounded-full">
                <GitBranch className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white font-poppins">{t("platform.modularTitle")}</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              {t("platform.modularDescription")}
            </p>
          </div>

          {/* 31 Dec 2026 (Elena): hidden, not deleted — set true to show */}
          {false && (
          <div className="glass-card p-8 hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-[#cbbede]/15 rounded-full">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white font-poppins">{t("platform.communityTitle")}</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              {t("platform.communityDescription")}
            </p>
          </div>
          )}
        </div>

        {/* Bottom Statement - Beautiful Story Section */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative mt-10 md:mt-20"
        >
          {/* Animated gradient background */}
          {/* 1 Jan 2027 (Elena): purple glow hidden, not deleted */}{false && <div className="absolute inset-0 bg-gradient-to-r from-purple-900/30 via-pink-900/30 to-blue-900/30 rounded-3xl blur-3xl animate-glow-pulse"></div>}
          
          <div className="relative glass-card p-12 max-w-5xl mx-auto border-2 border-[#f3ead3]/15 animate-emotional-reveal">
            {/* Emotional heart icon with pulse */}
            <div className="flex justify-center mb-6">
              <Heart className="w-12 h-12 text-[#cbbede] animate-heart-pulse" />
            </div>
            
            {/* Title with animated gradient */}
            {/* 1 Jan 2027 (Elena): the original flowing gradient is back (leaf + title move together), in soft brand colours */}
            <h3 className="text-3xl md:text-4xl font-bold mb-8 text-center font-poppins bg-gradient-to-r from-[#a8d5b9] via-[#f6efdc] to-[#e9d9a6] bg-clip-text text-transparent animate-gradient">
              {t("platform.bottomTitle")}
            </h3>
            
            {/* Story paragraphs with beautiful formatting */}
            <Fold height="12rem">{/* 1 Jan 2027 (Elena): folded, not removed */}
            <div className="space-y-6 text-lg leading-relaxed">
              <p className="text-gray-200 font-medium animate-fade-in">
                {t("platform.bottomParagraph1")}
              </p>
              
              <p className="text-gray-300 animate-fade-in" style={{animationDelay: '0.2s'}}>
                {t("platform.bottomParagraph2")}
              </p>
              
              <p className="text-gray-300 animate-fade-in" style={{animationDelay: '0.4s'}}>
                {t("platform.bottomParagraph3")}
              </p>
              
              <p className="text-gray-300 animate-fade-in bg-gradient-to-r from-[#cbbede]/[0.06] to-[#f3ead3]/[0.02] p-4 rounded-xl border border-[#f3ead3]/15" style={{animationDelay: '0.6s'}}>
                {t("platform.bottomParagraph4")}
              </p>
              
              {/* 31 Dec 2026 (Elena): hidden, not deleted — set true to show */}
              {false && (
              <p className="text-gray-200 font-medium animate-fade-in" style={{animationDelay: '0.8s'}}>
                {t("platform.bottomParagraph5")}
              </p>
              )}
              
              <p className="text-[#cbbede] italic font-semibold animate-fade-in text-center" style={{animationDelay: '1s'}}>
                {t("platform.bottomParagraph6")}
              </p>
              
              {/* Web3 iNFT promise: 30 Dec 2026 (Elena): hidden, not deleted — set true to show */}
              {false && (
              <p className="text-gray-300 animate-fade-in bg-gradient-to-r from-[#cbbede]/[0.06] to-[#f3ead3]/[0.02] p-4 rounded-xl border border-[#f3ead3]/15" style={{animationDelay: '1.2s'}}>
                {t("platform.bottomParagraph7")}
              </p>
              )}
            </div>
            </Fold>
            
            {/* Final taglines with special styling */}
            {/* 31 Dec 2026 (Elena): hidden, not deleted — set true to show */}
            {false && (
            <div className="mt-10 text-center space-y-3">
              <p className="text-2xl font-bold text-[#e9d9a6] animate-pulse">
                {t("platform.bottomHighlight1")}
              </p>
              <p className="text-2xl font-bold text-[#e9d9a6] animate-pulse" style={{animationDelay: '0.5s'}}>
                {t("platform.bottomHighlight2")}
              </p>
            </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AIdeazzPlatformSection;