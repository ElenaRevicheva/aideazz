import { Heart, MessageCircle, DollarSign, Users, Mail, ExternalLink, Headphones, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import InquiryForm from "@/components/InquiryForm";

const CallToActionSection = () => {
  const { t } = useTranslation();
  
  const handleContactClick = () => {
    window.location.href = "mailto:aipa@aideazz.xyz";
  };

  const openEspaLuzWhatsApp = () => {
    window.open('https://wa.me/50766623757', '_blank');
  };

  return (
    <section id="contact" className="py-8 md:py-16 relative">
      <div className="container mx-auto px-6">
        {/* Main CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto mb-10"
        >
          <h2 className="text-[36px] md:text-[48px] font-normal mb-4" style={{ fontFamily: "Newsreader, Georgia, serif" }}>
            <span className="bg-gradient-to-r from-[#f6efdc] via-[#e9d9a6] to-[#cbbede] bg-clip-text text-transparent">{t("cta.title")}</span>
          </h2>
          <p className="text-[17px] md:text-[19px] text-gray-300 leading-relaxed mb-2">
            {t("cta.subtitle")}
          </p>
        </motion.div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {/* Try EspaLuz */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="rounded-2xl border border-[#f3ead3]/10 bg-white/[0.02] p-5"
          >
            <div className="text-center">
              <div className="w-10 h-10 bg-[#cbbede]/15 rounded-full flex items-center justify-center mx-auto mb-3">
                <Heart className="w-5 h-5 text-[#f6efdc]" strokeWidth={1.5} />
              </div>
              <h3 className="text-[17px] font-medium text-[#f6efdc] mb-1.5">{t("cta.experienceTitle")}</h3>
              <p className="text-[#d3ccb8]/80 text-sm mb-4">{t("cta.experienceDescription")}</p>
              <Button 
                size="sm" 
                className="w-full bg-transparent border border-[#e9d9a6]/50 hover:bg-[#e9d9a6]/[0.06] hover:border-[#e9d9a6] text-[#f6efdc] font-normal rounded-full h-10 cursor-pointer relative z-40"
                onClick={openEspaLuzWhatsApp}
                style={{ pointerEvents: 'auto' }}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                {t("cta.chatNow")}
              </Button>
            </div>
          </motion.div>

          {/* Invest card: 30 Dec 2026 (Elena): hidden, not deleted — set true to show */}
          {false && (<>
          {/* Invest */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="rounded-2xl border border-[#f3ead3]/10 bg-white/[0.02] p-5"
          >
            <div className="text-center">
              <div className="w-10 h-10 bg-[#a8d5b9]/15 rounded-full flex items-center justify-center mx-auto mb-3">
                <DollarSign className="w-5 h-5 text-[#f6efdc]" strokeWidth={1.5} />
              </div>
              <h3 className="text-[17px] font-medium text-[#f6efdc] mb-1.5">{t("cta.investTitle")}</h3>
              <p className="text-[#d3ccb8]/80 text-sm mb-4">{t("cta.investDescription")}</p>
              <Button 
                size="sm" 
                className="w-full bg-transparent border border-[#e9d9a6]/50 hover:bg-[#e9d9a6]/[0.06] hover:border-[#e9d9a6] text-[#f6efdc] font-normal rounded-full h-10 cursor-pointer relative z-40"
                onClick={() => window.open('https://aideazz.xyz/pitch.html', '_blank')}
                style={{ pointerEvents: 'auto' }}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                {t("cta.learnMore")}
              </Button>
            </div>
          </motion.div>

          </>)}

          {/* Community */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="rounded-2xl border border-[#f3ead3]/10 bg-white/[0.02] p-5"
          >
            <div className="text-center">
              <div className="w-10 h-10 bg-[#e9d9a6]/15 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-5 h-5 text-[#f6efdc]" strokeWidth={1.5} />
              </div>
              <h3 className="text-[17px] font-medium text-[#f6efdc] mb-1.5">{t("cta.communityTitle")}</h3>
              <p className="text-[#d3ccb8]/80 text-sm mb-4">{t("cta.communityDescription")}</p>
              <Button 
                size="sm" 
                className="w-full bg-transparent border border-[#e9d9a6]/50 hover:bg-[#e9d9a6]/[0.06] hover:border-[#e9d9a6] text-[#f6efdc] font-normal rounded-full h-10 cursor-pointer relative z-40"
                onClick={() => window.open('https://chat.whatsapp.com/Hb0oCy3P7F658DoCI7Jv4N', '_blank')}
                style={{ pointerEvents: 'auto' }}
              >
                <Users className="w-4 h-4 mr-2" />
                {t("cta.joinUs")}
              </Button>
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="rounded-2xl border border-[#f3ead3]/10 bg-white/[0.02] p-5"
          >
            <div className="text-center">
              <div className="w-10 h-10 bg-[#cbbede]/15 rounded-full flex items-center justify-center mx-auto mb-3">
                <Mail className="w-5 h-5 text-[#f6efdc]" strokeWidth={1.5} />
              </div>
              <h3 className="text-[17px] font-medium text-[#f6efdc] mb-1.5">{t("cta.contactTitle")}</h3>
              <div className="space-y-2">
                <Button 
                  size="sm" 
                  className="w-full bg-transparent border border-[#e9d9a6]/50 hover:bg-[#e9d9a6]/[0.06] hover:border-[#e9d9a6] text-[#f6efdc] font-normal rounded-full h-10 cursor-pointer relative z-40"
                  onClick={() => window.open('https://wa.me/50761666716', '_blank')}
                  style={{ pointerEvents: 'auto' }}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  {t("cta.callChatButton")}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Phase 3: real inquiry → Oracle (UTM from URL) — deep-link target #inquiry-form */}
        <motion.div
          id="inquiry-form-anchor"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative mb-10 scroll-mt-28"
        >
          <div
            className="absolute -inset-px rounded-2xl bg-gradient-to-r from-[#e9d9a6]/25 via-[#cbbede]/20 to-[#e9d9a6]/25 opacity-80 blur-[1px] pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative glass-card p-6 md:p-10 border border-[#f3ead3]/15 !bg-[#0d1526]/70">
            <InquiryForm />
          </div>
        </motion.div>

        {/* Questions Link */}
        <div className="text-center mb-8 md:mb-12">
          <p className="text-gray-400">
            {t("cta.questions")} <a href="mailto:aipa@aideazz.xyz" className="text-[#cbbede] hover:text-[#cbbede] underline transition-colors cursor-pointer relative z-40" style={{ pointerEvents: 'auto' }}>aipa@aideazz.xyz</a>
          </p>
          {/* 1 Jan 2027 (Elena): Pitch Deck + Podcast moved here from the market section */}
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-5 text-[15px]">
            <a href="https://aideazz.xyz/pitch.html" target="_blank" rel="noopener noreferrer" className="text-[#e9d9a6] underline decoration-[#e9d9a6]/40 underline-offset-4 hover:decoration-[#e9d9a6] relative z-40">{t("investor.pitchDeckButton")} →</a>
            <a href="https://podcast.aideazz.xyz" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[#e9d9a6] underline decoration-[#e9d9a6]/40 underline-offset-4 hover:decoration-[#e9d9a6] relative z-40"><Headphones className="w-4 h-4" strokeWidth={1.5} />Podcast →</a>
            <a href="https://www.youtube.com/@AIdeazz" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[#e9d9a6] underline decoration-[#e9d9a6]/40 underline-offset-4 hover:decoration-[#e9d9a6] relative z-40"><Youtube className="w-4 h-4" strokeWidth={1.5} />YouTube →</a>
          </div>
          {/* 1 Jan 2027 (Elena): public proof links, all live */}
          <p className="mt-8 mb-3 text-[11px] tracking-[0.2em] uppercase text-[#e9d9a6]/70">{t("cta.proofTitle")}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-2.5 max-w-3xl mx-auto text-[14px]">
            <a href="https://aideazz.xyz/Elena_Revicheva_Professional_Outlook_2026.pdf" target="_blank" rel="noopener noreferrer" className="text-[#d3ccb8] hover:text-[#f6efdc] underline decoration-[#e9d9a6]/25 underline-offset-4 hover:decoration-[#e9d9a6]/70 transition-colors">{t("cta.proofOutlook")}</a>
            <a href="https://aideazz.xyz/AIdeazz_AI_Growth_Operator_2026.pdf" target="_blank" rel="noopener noreferrer" className="text-[#d3ccb8] hover:text-[#f6efdc] underline decoration-[#e9d9a6]/25 underline-offset-4 hover:decoration-[#e9d9a6]/70 transition-colors">{t("cta.proofGrowth")}</a>
            <a href="https://aideazz.xyz/portfolio" target="_blank" rel="noopener noreferrer" className="text-[#d3ccb8] hover:text-[#f6efdc] underline decoration-[#e9d9a6]/25 underline-offset-4 hover:decoration-[#e9d9a6]/70 transition-colors">{t("cta.proofPortfolio")}</a>
            <a href="https://aideazz.xyz/sop-ai-ops.html" target="_blank" rel="noopener noreferrer" className="text-[#d3ccb8] hover:text-[#f6efdc] underline decoration-[#e9d9a6]/25 underline-offset-4 hover:decoration-[#e9d9a6]/70 transition-colors">{t("cta.proofFleet")}</a>
            <a href="https://app.espaluz.lat/" target="_blank" rel="noopener noreferrer" className="text-[#d3ccb8] hover:text-[#f6efdc] underline decoration-[#e9d9a6]/25 underline-offset-4 hover:decoration-[#e9d9a6]/70 transition-colors">{t("cta.proofEspaluz")}</a>
            <a href="https://aideazz.xyz/api" target="_blank" rel="noopener noreferrer" className="text-[#d3ccb8] hover:text-[#f6efdc] underline decoration-[#e9d9a6]/25 underline-offset-4 hover:decoration-[#e9d9a6]/70 transition-colors">{t("cta.proofApi")}</a>
            <a href="https://aideazz.xyz/atlas" target="_blank" rel="noopener noreferrer" className="text-[#d3ccb8] hover:text-[#f6efdc] underline decoration-[#e9d9a6]/25 underline-offset-4 hover:decoration-[#e9d9a6]/70 transition-colors">{t("cta.proofAtlas")}</a>
            <a href="https://aideazz.xyz/ai-ops-wiki.html" target="_blank" rel="noopener noreferrer" className="text-[#d3ccb8] hover:text-[#f6efdc] underline decoration-[#e9d9a6]/25 underline-offset-4 hover:decoration-[#e9d9a6]/70 transition-colors">{t("cta.proofWiki")}</a>
          </div>
        </div>

        {/* Footer Message */}
        <div className="text-center">
          <div className="inline-block px-6 py-8 max-w-3xl bg-[linear-gradient(to_right,transparent,rgba(233,217,166,0.22),transparent)] bg-no-repeat bg-[length:100%_1px] bg-top">
            <h3 className="text-[26px] md:text-[32px] font-normal text-[#f6efdc] mb-4" style={{ fontFamily: "Newsreader, Georgia, serif" }}>
              {t("cta.footerTitle")}
            </h3>
            <p className="text-gray-300 leading-relaxed">
              {t("cta.footerDescription")}
              {/* 31 Dec 2026 (Elena): hidden, not deleted — set true to show */}{false && <span className="text-[#cbbede] font-semibold"> {t("cta.footerHighlight")}</span>}
            </p>
            <div className="mt-6 text-sm tracking-[0.04em] text-[#e9d9a6]/80">
              <p>{t("cta.footerTagline")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;