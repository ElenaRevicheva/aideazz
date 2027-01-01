import { Eye, Sparkles, Users, Zap, MapPin, Briefcase, Video, Award, Code, Compass, BadgeCheck } from "lucide-react";
import Fold from "@/components/Fold";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import RunningNumber from "@/components/RunningNumber";

const VisionSection = () => {
  const { t } = useTranslation();
  
  return (
    <section id="vision" className="pt-6 pb-10 md:pt-8 md:pb-16 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-8 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
            <Eye className="w-4 h-4 text-[#e9d9a6]" />
            <span className="text-sm font-medium text-[#e9d9a6]">{t("vision.badge")}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            <span className="bg-gradient-to-r from-[#f6efdc] via-[#e9d9a6] to-[#cbbede] bg-clip-text text-transparent">{t("vision.title")}</span>
          </h2>
          <p className="text-xl text-gray-300 leading-relaxed">
            {t("vision.subtitle")}
          </p>
        </div>

        {/* Vision Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8 md:mb-16">
          {/* Mission */}
          <div className="glass-card p-8 hover:bg-white/10 transition-all duration-300">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-[#cbbede]/15 rounded-full">
                <Compass className="w-8 h-8 text-[#f6efdc]" strokeWidth={1.25} />
              </div>
              <h3 className="text-2xl font-semibold text-white font-poppins">{t("vision.missionTitle")}</h3>
            </div>
            <Fold height="6.5rem">{/* 1 Jan 2027 (Elena): folded, not removed */}
            <p className="text-gray-300 leading-relaxed">
              {t("vision.missionDescription")}
            </p>
            </Fold>
          </div>

          {/* Impact */}
          <div className="glass-card p-8 hover:bg-white/10 transition-all duration-300">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-[#e9d9a6]/15 rounded-full">
                <Users className="w-8 h-8 text-[#f6efdc]" strokeWidth={1.25} />
              </div>
              <h3 className="text-2xl font-semibold text-white font-poppins">{t("vision.impactTitle")}</h3>
            </div>
            <Fold height="6.5rem">{/* 1 Jan 2027 (Elena): folded, not removed */}
            <p className="text-gray-300 leading-relaxed">
              {t("vision.impactDescription")}
            </p>
            </Fold>
          </div>
        </div>

        {/* Core Principles */}
        <div className="glass-card p-12 mb-8 md:mb-12">
          <h3 className="text-3xl font-bold text-white mb-8 text-center font-poppins">
            {t("vision.corePrinciples")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#cbbede]/15 rounded-full flex items-center justify-center mx-auto mb-4">
                <BadgeCheck className="w-8 h-8 text-[#f6efdc]" strokeWidth={1.25} />
              </div>
              <h4 className="text-xl font-semibold text-white mb-3 font-poppins">{t("vision.principle1Title")}</h4>
              <p className="text-gray-300">
                {t("vision.principle1Description")}
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#e9d9a6]/15 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-[#f6efdc]" strokeWidth={1.25} />
              </div>
              <h4 className="text-xl font-semibold text-white mb-3 font-poppins">{t("vision.principle2Title")}</h4>
              <p className="text-gray-300">
                {t("vision.principle2Description")}
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#a8d5b9]/15 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-[#f6efdc]" strokeWidth={1.25} />
              </div>
              <h4 className="text-xl font-semibold text-white mb-3 font-poppins">{t("vision.principle3Title")}</h4>
              <p className="text-gray-300">
                {t("vision.principle3Description")}
              </p>
            </div>
          </div>
        </div>

        {/* Transformation Statement */}
        {/* 31 Dec 2026 (Elena): hidden, not deleted — set true to show */}
        {false && (
        <div className="text-center">
          <div className="glass-card inline-block p-8 max-w-3xl">
            <h3 className="text-2xl font-semibold text-white mb-4 font-poppins">
              {t("vision.transformationTitle")}
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              {t("vision.transformationDescription")}
              <span className="text-[#cbbede] font-semibold"> {t("vision.transformationHighlight")}</span>
            </p>
          </div>
        </div>
        )}

        {/* 1 Jan 2027 (Elena): the two future-direction cards side by side on laptop, stacked on phone */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mt-10 max-w-6xl mx-auto items-start">
        {/* 30 Dec 2026 (Elena approved): personal AI that belongs to the person (replaces the hidden NFT/marketplace wording) */}
        <div>
          <div className="glass-card h-full p-8 text-left">
            <h3 className="text-2xl font-semibold text-white mb-4 font-poppins text-center">
              {t("vision.ownedAiTitle")}
            </h3>
            <Fold height="7rem">{/* 1 Jan 2027 (Elena): folded, not removed */}
            <p className="text-gray-300 text-lg leading-relaxed">{t("vision.ownedAiText")}</p>
              {/* 1 Jan 2027 (Elena): the ERC-7857 link moved inside the fold, for technical readers */}
            <p className="mt-4 text-center">
              <a href="https://eips.ethereum.org/EIPS/eip-7857" target="_blank" rel="noopener noreferrer"
                className="text-sm font-semibold text-[#cbbede] underline underline-offset-2 hover:text-[#cbbede]">
                {t("vision.ownedAiLink")}
              </a>
            </p>
            </Fold>
          </div>
        </div>

        {/* 31 Dec 2026 (Elena approved): future direction, not a live feature */}
        <div>
          <div className="glass-card h-full p-8 text-left">
            <h3 className="text-2xl font-semibold text-white mb-4 font-poppins text-center">
              {t("vision.communitiesTitle")}
            </h3>
            <Fold height="7rem">{/* 1 Jan 2027 (Elena): folded, not removed */}
            <p className="text-gray-300 text-lg leading-relaxed">{t("vision.communitiesText")}</p>
            </Fold>
          </div>
        </div>
        </div>

        {/* Founder Section - Enhanced with Visual Timeline */}
        <motion.div
          id="team"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mt-8 md:mt-16"
        >
          <div className="rounded-2xl border border-[#f3ead3]/10 bg-white/[0.02] p-8 md:p-12 max-w-5xl mx-auto">
            {/* 1 Jan 2027 (Elena): founder block in the 2027 style; same words, links, timeline and motion */}
            <h3 className="text-[28px] md:text-[38px] leading-tight font-normal mb-10 text-center text-[#f6efdc]" style={{ fontFamily: "Newsreader, Georgia, serif" }}>
              {t("vision.founderTitle")}
            </h3>
            
            {/* 1 Jan 2027 (Elena): compact flow replaces the long timeline + phase cards (both hidden below, kept in code) */}
            <div className="relative mb-10">
              <div aria-hidden className="hidden md:block absolute top-[5px] left-[16.6%] right-[16.6%] h-px bg-gradient-to-r from-[#e9d9a6]/60 via-[#cbbede]/40 to-[#e9d9a6]/60" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-5">
                {[1, 2, 3].map((n, idx) => ( /* 1 Jan 2027 (Elena): step 4 "Watch my story" hidden, kept in code */
                  <motion.div key={n} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.15 }}
                    className="relative pl-7 md:pl-0 md:pt-8 md:text-center border-l border-[#e9d9a6]/25 md:border-0">
                    <span className="absolute -left-[6px] md:left-1/2 md:-translate-x-1/2 top-1 md:top-0 w-[11px] h-[11px] rounded-full border border-[#e9d9a6] bg-[#0d1526]"><span className="absolute inset-0 rounded-full bg-[#e9d9a6]/40 animate-ping [animation-duration:3s]" /></span>
                    <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#e9d9a6]/80 mb-1.5">{t(`vision.flow${n}Year`)}</div>
                    <div className="text-[17px] text-[#f6efdc] mb-1.5" style={{ fontFamily: "Newsreader, Georgia, serif" }}>{t(`vision.flow${n}Title`)}</div>
                    {n < 4 ? (
                      <p className="text-[14px] text-[#d3ccb8]/80 leading-relaxed">{t(`vision.flow${n}Text`)}</p>
                    ) : (
                      <a href="https://www.capcut.com/s/CU4u6UjQIC9QydoB/" target="_blank" rel="noopener noreferrer" className="text-[14px] text-[#e9d9a6] underline decoration-[#e9d9a6]/40 underline-offset-4 hover:decoration-[#e9d9a6] relative z-40">{t("vision.videoButtonText")} →</a>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {false && (<>
            {/* Founder Timeline */}
            <div className="relative max-w-3xl mx-auto mb-8">
              {/* Vertical timeline line */}
              <div className="absolute left-[27px] top-3 bottom-3 w-px bg-gradient-to-b from-[#e9d9a6]/50 via-[#cbbede]/30 to-transparent"></div>
              
              <div className="space-y-8">
                {/* Timeline Item 1: Background */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative pl-20 animate-slide-in-right"
                >
                  <div className="absolute left-[22px] top-[22px] w-[11px] h-[11px] rounded-full border border-[#e9d9a6] bg-[#0d1526]"><span className="absolute inset-0 rounded-full bg-[#e9d9a6]/40 animate-ping [animation-duration:3s]" /></div>
                  <div className="rounded-xl border border-[#f3ead3]/10 bg-white/[0.02] px-5 py-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Briefcase className="w-[18px] h-[18px] text-[#e9d9a6]" strokeWidth={1.5} />
                      <h4 className="font-medium text-[#f6efdc] tracking-[0.01em]">IT Executive & CLO</h4>
                    </div>
                    <p className="text-[#d3ccb8]/85 text-[15px] leading-relaxed">
                      {t("vision.founderBio1")}
                    </p>
                  </div>
                </motion.div>

                {/* Timeline Item 2: Location */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative pl-20 animate-slide-in-right"
                  style={{ animationDelay: '0.2s' }}
                >
                  <div className="absolute left-[22px] top-[22px] w-[11px] h-[11px] rounded-full border border-[#e9d9a6] bg-[#0d1526]"><span className="absolute inset-0 rounded-full bg-[#e9d9a6]/40 animate-ping [animation-duration:3s]" /></div>
                  <div className="rounded-xl border border-[#f3ead3]/10 bg-white/[0.02] px-5 py-4">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-[18px] h-[18px] text-[#e9d9a6]" strokeWidth={1.5} />
                      <h4 className="font-medium text-[#f6efdc] tracking-[0.01em]">Panama City 🇵🇦</h4>
                    </div>
                  <p className="text-[#d3ccb8]/85 text-[15px] leading-relaxed">
                    {t("vision.panamaDevSince")}
                  </p>
                  </div>
                </motion.div>

                {/* Timeline Item 3: Video Story */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="relative pl-20 animate-slide-in-right"
                  style={{ animationDelay: '0.4s' }}
                >
                  <div className="absolute left-[22px] top-[22px] w-[11px] h-[11px] rounded-full border border-[#e9d9a6] bg-[#0d1526]"><span className="absolute inset-0 rounded-full bg-[#e9d9a6]/40 animate-ping [animation-duration:3s]" /></div>
                  <div className="rounded-xl border border-[#f3ead3]/10 bg-white/[0.02] px-5 py-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Video className="w-[18px] h-[18px] text-[#e9d9a6]" strokeWidth={1.5} />
                      <h4 className="font-medium text-[#f6efdc] tracking-[0.01em]">The Story</h4>
                    </div>
                    <a 
                      href="https://www.capcut.com/s/CU4u6UjQIC9QydoB/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[15px] text-[#e9d9a6] underline decoration-[#e9d9a6]/40 underline-offset-4 hover:decoration-[#e9d9a6] transition-colors duration-300 cursor-pointer relative z-40 text-sm"
                      style={{ pointerEvents: 'auto' }}
                    >
                      {t("vision.videoButtonText")} →
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
            
            {/* Career Phases */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="rounded-xl border border-[#f3ead3]/10 bg-white/[0.02] p-5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Award className="w-[18px] h-[18px] text-[#e9d9a6]" strokeWidth={1.5} />
                  <h4 className="font-medium text-[#f6efdc] tracking-[0.01em]">{t("vision.founderPhase1Title")}</h4>
                </div>
                <p className="text-[#d3ccb8]/85 text-[15px] leading-relaxed leading-relaxed">
                  {t("vision.founderPhase1Desc")}
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="rounded-xl border border-[#f3ead3]/10 bg-white/[0.02] p-5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Code className="w-[18px] h-[18px] text-[#e9d9a6]" strokeWidth={1.5} />
                  <h4 className="font-medium text-[#f6efdc] tracking-[0.01em]">{t("vision.founderPhase2Title")}</h4>
                </div>
                <p className="text-[#d3ccb8]/85 text-[15px] leading-relaxed leading-relaxed">
                  {t("vision.founderPhase2Desc")}
                </p>
              </motion.div>
            </div>

            </>)}

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-y-6 mb-8 border-y border-[#f3ead3]/10 py-6"
            >
              {[
                [t("vision.founderStat1"), t("vision.founderStat1Label")],
                [t("vision.founderStat2"), t("vision.founderStat2Label")],
                [t("vision.founderStat3"), t("vision.founderStat3Label")],
                [t("vision.founderStat4"), t("vision.founderStat4Label")],
              ].map(([stat, label]) => (
                <div key={stat} className="px-3 text-center md:border-l md:first:border-l-0 border-[#f3ead3]/10">
                  <RunningNumber value={stat} className="stat-juicy text-[42px] md:text-[54px] leading-none font-normal mb-3" style={{ fontFamily: "Newsreader, Georgia, serif" }} />
                  <div className="text-[13px] text-[#d3ccb8]/70 leading-snug">{label}</div>
                </div>
              ))}
            </motion.div>

            {/* Portfolio Link */}
            <div className="text-center mt-8">
              <a
                href="https://aideazz.xyz/portfolio"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3 border border-[#e9d9a6]/50 hover:border-[#e9d9a6] hover:bg-[#e9d9a6]/[0.06] text-[#f6efdc] text-[15px] font-normal tracking-[0.01em] rounded-full transition-all duration-300 cursor-pointer relative z-40 transform hover:scale-105"
                style={{ pointerEvents: 'auto' }}
              >
                {t("vision.founderLink")} <span className="text-[#e9d9a6]">→</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VisionSection;