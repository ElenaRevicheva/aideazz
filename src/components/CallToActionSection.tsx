import { Heart, MessageCircle, DollarSign, Users, Mail, ExternalLink } from "lucide-react";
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
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Main CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            <span className="gradient-text">{t("cta.title")}</span>
          </h2>
          <p className="text-xl text-gray-300 leading-relaxed mb-8">
            {t("cta.subtitle")}
          </p>
        </motion.div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {/* Try EspaLuz */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="glass-card p-6"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3 font-poppins">{t("cta.experienceTitle")}</h3>
              <p className="text-gray-300 text-sm mb-4">{t("cta.experienceDescription")}</p>
              <Button 
                size="sm" 
                className="w-full bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-semibold cursor-pointer relative z-40"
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
            className="glass-card p-6"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3 font-poppins">{t("cta.investTitle")}</h3>
              <p className="text-gray-300 text-sm mb-4">{t("cta.investDescription")}</p>
              <Button 
                size="sm" 
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold cursor-pointer relative z-40"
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
            className="glass-card p-6"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3 font-poppins">{t("cta.communityTitle")}</h3>
              <p className="text-gray-300 text-sm mb-4">{t("cta.communityDescription")}</p>
              <Button 
                size="sm" 
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold cursor-pointer relative z-40"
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
            className="glass-card p-6"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3 font-poppins">{t("cta.contactTitle")}</h3>
              <div className="space-y-2">
                <Button 
                  size="sm" 
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold cursor-pointer relative z-40"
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
          className="relative mb-16 scroll-mt-28"
        >
          <div
            className="absolute -inset-px rounded-2xl bg-gradient-to-r from-purple-500/50 via-pink-500/40 to-emerald-500/40 opacity-80 blur-[1px] pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative glass-card p-8 md:p-10 border border-purple-400/40 bg-black/40 shadow-[0_0_40px_rgba(168,85,247,0.18)]">
            <InquiryForm />
          </div>
        </motion.div>

        {/* Questions Link */}
        <div className="text-center mb-12">
          <p className="text-gray-400">
            {t("cta.questions")} <a href="mailto:aipa@aideazz.xyz" className="text-purple-400 hover:text-purple-300 underline transition-colors cursor-pointer relative z-40" style={{ pointerEvents: 'auto' }}>aipa@aideazz.xyz</a>
          </p>
        </div>

        {/* Footer Message */}
        <div className="text-center">
          <div className="glass-card inline-block p-8 max-w-3xl">
            <h3 className="text-2xl font-semibold text-white mb-4 font-poppins">
              {t("cta.footerTitle")}
            </h3>
            <p className="text-gray-300 leading-relaxed">
              {t("cta.footerDescription")}
              {/* 31 Dec 2026 (Elena): hidden, not deleted — set true to show */}{false && <span className="text-purple-300 font-semibold"> {t("cta.footerHighlight")}</span>}
            </p>
            <div className="mt-6 text-sm text-gray-400">
              <p>{t("cta.footerTagline")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;