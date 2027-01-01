import { MessageCircle, Heart, Globe, Users, ExternalLink, Sparkles, Monitor, Mic, Image, Video, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const EspaLuzSection = () => {
  const { t } = useTranslation();
  
  const atlasConceptTerm = () => {
    if (typeof window === "undefined") return null;
    return new URLSearchParams(window.location.search).get("utm_term");
  };

  const atlasStartParam = () => {
    const term = atlasConceptTerm();
    return term ? `?start=${encodeURIComponent(term)}` : "";
  };

  const atlasWhatsAppUrl = () => {
    const term = atlasConceptTerm();
    const text = term ? `Hi EspaLuz! ${term}` : "Hi EspaLuz!";
    if (typeof window === "undefined") {
      return `https://wa.me/50766623757?text=${encodeURIComponent(text)}`;
    }
    const params = new URLSearchParams(window.location.search);
    const campaign = params.get("utm_campaign");
    if (campaign?.startsWith("atlas_")) {
      const q = new URLSearchParams({
        to: "50766623757",
        text,
        utm_campaign: campaign,
      });
      if (term) q.set("utm_term", term);
      const content = params.get("utm_content");
      if (content) q.set("utm_content", content);
      const source = params.get("utm_source");
      if (source) q.set("utm_source", source);
      const medium = params.get("utm_medium");
      if (medium) q.set("utm_medium", medium);
      return `https://webhook.aideazz.xyz/cto/go/wa?${q}`;
    }
    return `https://wa.me/50766623757?text=${encodeURIComponent(text)}`;
  };

  const openTelegramChat = () => {
    window.open(`https://t.me/EspaLuzFamily_bot${atlasStartParam()}`, '_blank');
  };

  const openWebApp = () => {
    window.open('https://espaluz-ai-language-tutor.lovable.app/', '_blank');
  };

  const openLiveWhatsApp = () => {
    window.open(atlasWhatsAppUrl(), '_blank');
  };

  return (
    <section id="espaluz" className="py-24 relative overflow-hidden bg-[#fff9ee]">
      {/* 1 Jan 2027 (Elena): EspaLuz section in the app.espaluz.lat palette (soft sky, deep indigo, violet). */}
      <div aria-hidden className="absolute inset-0 bg-[url('/media/espaluz-sky.jpg')] bg-cover bg-center opacity-[0.55]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#fff9ee]/70 via-[#fff9ee]/40 to-[#fff9ee]/85" />
      <div className="container mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 border border-[#6d28d9]/15 mb-6">
            <Sparkles className="w-4 h-4 text-[#c9a227]" />
            <span className="text-sm font-medium text-[#5b21b6]">{t("espaluz.badge")}</span>
          </div>
          
          {/* EspaLuz Photo and Title */}
          <div className="flex flex-col items-center gap-6 mb-6">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              <motion.img 
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
                src="/espaluz-avatar-2026-d-hq.jpg" /* 1 Jan 2027 (Elena): picture D at full native size; hq frame kept at /espaluz-avatar-2026-hq.jpg */ /* 1 Jan 2027 (Elena): sharp frame from the app hero video; 31 Dec picture kept at /espaluz-avatar-2026.jpg. 31 Dec 2026 (Elena): current EspaLuz; old image kept at /lovable-uploads/a9ca2d17-65b0-43f6-8da1-665c7f725d79.png */
                alt={t("espaluz.altText")}
                className="w-32 h-32 rounded-full object-cover shadow-xl shadow-[#6d28d9]/15 border-4 border-white animate-heartbeat"
              />
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.5 }}
                className="absolute bottom-1 right-1 w-5 h-5 bg-emerald-500 rounded-full border-[3px] border-white"
              >
              </motion.div>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-[40px] md:text-[56px] leading-tight font-normal text-[#211a40]" style={{ fontFamily: "Newsreader, Georgia, serif" }}
            >
              {t("espaluz.title")} <span className="italic bg-gradient-to-r from-[#c9a227] via-[#a855f7] to-[#6d28d9] bg-clip-text text-transparent">{t("espaluz.titleHighlight")}</span>
            </motion.h2>
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-[18px] md:text-[20px] text-[#4a4466] leading-relaxed"
          >
            {t("espaluz.subtitle")}
          </motion.p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Description & Features */}
          <div className="space-y-8">
            <div className="bg-white/75 backdrop-blur-sm border border-[#211a40]/10 rounded-2xl shadow-sm p-8">
              <h3 className="text-2xl font-semibold text-[#211a40] mb-6 font-poppins flex items-center gap-3">
                <Heart className="w-8 h-8 text-[#6d28d9]" />
                {t("espaluz.emotionalTitle")}
              </h3>
              <p className="text-[#4a4466] leading-relaxed mb-6">
                {t("espaluz.emotionalDescription")}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-[#6d28d9]">
                  <Globe className="w-5 h-5" />
                  <span>{t("espaluz.bilingualSupport")}</span>
                </div>
                <div className="flex items-center gap-2 text-[#6d28d9]">
                  <Users className="w-5 h-5" />
                  <span>{t("espaluz.familyFocused")}</span>
                </div>
                <div className="flex items-center gap-2 text-[#b8901c]">
                  <Heart className="w-5 h-5" />
                  <span>{t("espaluz.emotionallyAware")}</span>
                </div>
                <div className="flex items-center gap-2 text-[#6d28d9]">
                  <MessageCircle className="w-5 h-5" />
                  <span>{t("espaluz.realTimeChat")}</span>
                </div>
              </div>
            </div>

            {/* Current Functionalities */}
            <div className="bg-white/75 backdrop-blur-sm border border-[#211a40]/10 rounded-2xl shadow-sm p-8">
              <h3 className="text-2xl font-semibold text-[#211a40] mb-6 font-poppins">
                {t("espaluz.currentFunctionalities")}
              </h3>
              <div className="grid gap-4">
                <div className="flex items-start gap-3">
                  <Mic className="w-5 h-5 text-[#6d28d9] mt-1 flex-shrink-0" />
                  <span className="text-[#4a4466]">{t("espaluz.functionality1")}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-[#6d28d9] mt-1 flex-shrink-0" />
                  <span className="text-[#4a4466]">{t("espaluz.functionality2")}</span>
                </div>
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-[#6d28d9] mt-1 flex-shrink-0" />
                  <span className="text-[#4a4466]">{t("espaluz.functionality3")}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Video className="w-5 h-5 text-[#6d28d9] mt-1 flex-shrink-0" />
                  <span className="text-[#4a4466]">{t("espaluz.functionality4")}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Mic className="w-5 h-5 text-[#b8901c] mt-1 flex-shrink-0" />
                  <span className="text-[#4a4466]">{t("espaluz.functionality5")}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Image className="w-5 h-5 text-[#b8901c] mt-1 flex-shrink-0" />
                  <span className="text-[#4a4466]">{t("espaluz.functionality6")}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Brain className="w-5 h-5 text-[#6d28d9] mt-1 flex-shrink-0" />
                  <span className="text-[#4a4466]">{t("espaluz.functionality7")}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Heart className="w-5 h-5 text-[#6d28d9] mt-1 flex-shrink-0" />
                  <span className="text-[#4a4466]">{t("espaluz.functionality8")}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Action Cards */}
          <div className="space-y-6">
            {/* Telegram Card */}
            <div className="bg-white/75 backdrop-blur-sm border border-[#211a40]/10 rounded-2xl shadow-sm p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-[#6d28d9]/10 rounded-full">
                  <MessageCircle className="w-8 h-8 text-[#6d28d9]" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[#211a40] font-poppins">{t("espaluz.telegramTitle")}</h3>
                  <p className="text-[#4a4466]">{t("espaluz.telegramSubtitle")}</p>
                </div>
              </div>
              <p className="text-[#4a4466] mb-6">
                {t("espaluz.telegramDescription")}
              </p>
              <Button 
                onClick={openTelegramChat}
                className="w-full bg-[#6d28d9] hover:bg-[#5b21b6] text-white font-semibold py-3 rounded-full transition-colors duration-300 cursor-pointer relative z-40"
                style={{ pointerEvents: 'auto' }}
              >
                {t("espaluz.openTelegram")}
                <ExternalLink className="ml-2 w-5 h-5" />
              </Button>
            </div>

            {/* WhatsApp Live Card - PRIORITY */}
            <div className="bg-white/75 backdrop-blur-sm border border-[#211a40]/10 rounded-2xl shadow-sm p-8 relative overflow-hidden">
              {/* Premium Badge */}
              <div className="absolute top-4 right-4 bg-emerald-50 text-emerald-700 border border-emerald-600/20 text-xs font-semibold px-3 py-1 rounded-full">
                {t("espaluz.whatsappLiveBadge")}
              </div>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-[#6d28d9]/10 rounded-full">
                  <MessageCircle className="w-8 h-8 text-[#6d28d9]" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[#211a40] font-poppins">
                    {t("espaluz.whatsappLiveTitle")}
                  </h3>
                  <p className="text-[#6d28d9] font-medium">{t("espaluz.whatsappLiveSubtitle")}</p>
                </div>
              </div>
              <p className="text-[#4a4466] mb-6 leading-relaxed">
                {t("espaluz.whatsappLiveDescription")}
              </p>
              <Button 
                onClick={openLiveWhatsApp}
                className="w-full bg-[#6d28d9] hover:bg-[#5b21b6] text-white font-semibold py-3 rounded-full transition-colors duration-300 cursor-pointer relative z-40"
              >
                {t("espaluz.startChatting")}
                <ExternalLink className="ml-2 w-5 h-5" />
              </Button>
            </div>

            {/* EspaLuz Web App Card */}
            <div className="bg-white/75 backdrop-blur-sm border border-[#211a40]/10 rounded-2xl shadow-sm p-8 relative overflow-hidden">
              {/* Beta Badge */}
              <div className="absolute top-4 right-4 bg-emerald-50 text-emerald-700 border border-emerald-600/20 text-xs font-semibold px-3 py-1 rounded-full">
                {t("espaluz.webAppBadge")}
              </div>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-[#6d28d9]/10 rounded-full">
                  <Monitor className="w-8 h-8 text-[#6d28d9]" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[#211a40] font-poppins">{t("espaluz.webAppTitle")}</h3>
                  <p className="text-[#6d28d9] font-medium">{t("espaluz.webAppSubtitle")}</p>
                </div>
              </div>
              <p className="text-[#4a4466] mb-6 leading-relaxed">
                {t("espaluz.webAppDescription")}
              </p>
              <Button 
                onClick={openWebApp}
                className="w-full bg-[#6d28d9] hover:bg-[#5b21b6] text-white font-semibold py-3 rounded-full transition-colors duration-300 cursor-pointer relative z-40"
              >
                {t("espaluz.tryWebApp")}
                <ExternalLink className="ml-2 w-5 h-5" />
              </Button>
            </div>

            {/* Stats: hidden 1 Jan 2027 (Elena), kept in the code */}
            {false && (
            <div className="glass-card p-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-[#6d28d9] mb-1">{t("espaluz.statsLive")}</div>
                  <div className="text-[#4a4466] text-sm">{t("espaluz.statsTelegram")}</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#6d28d9] mb-1">{t("espaluz.statsLive")}</div>
                  <div className="text-[#4a4466] text-sm">{t("espaluz.statsWhatsapp")}</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#6d28d9] mb-1">{t("espaluz.statsBeta")}</div>
                  <div className="text-[#4a4466] text-sm">{t("espaluz.statsWebApp")}</div>
                </div>
              </div>
            </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EspaLuzSection;
