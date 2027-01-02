import { MessageCircle, Heart, Globe, Users, ExternalLink, Sparkles, Monitor, Mic, Image, Video, Brain } from "lucide-react";
import Fold from "@/components/Fold";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import RunningNumber from "@/components/RunningNumber";

// 1 Jan 2027 (Elena): running numbers now come from the shared RunningNumber component
const FactNumber = ({ value }: { value: string }) => <RunningNumber value={value} className="stat-juicy text-[48px] md:text-[64px] leading-none" style={{ fontFamily: "Newsreader, Georgia, serif" }} />;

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
    <section id="espaluz" className="py-12 md:py-20 relative overflow-hidden">
      {/* 1 Jan 2027 (Elena): EspaLuz section in the app.espaluz.lat palette (soft sky, deep indigo, violet). */}
      <div aria-hidden className="absolute inset-0 bg-[url('/media/espaluz-sky.jpg')] bg-cover bg-center opacity-[0.10] [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0d1526]/50 to-transparent" />
      <div className="container mx-auto px-6 relative">
        {/* 1 Jan 2027 (Elena): EspaLuz header redesign — portrait card with the app's own hero video, quiet serif eyebrow (no dot), facts row; old header kept below, hidden */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-9 lg:gap-16 items-center max-w-6xl mx-auto mb-10 md:mb-16"
        >
          <div className="relative w-full max-w-[300px] lg:max-w-[420px] justify-self-center lg:justify-self-end aspect-[3/4] rounded-[28px] overflow-hidden border border-[#f3ead3]/20 shadow-[0_0_0_10px_rgba(203,190,222,0.05),0_30px_80px_-20px_rgba(167,139,250,0.35)]">
            <video src="/media/espaluz-hero-web.mp4" poster="/media/espaluz-hero-web-poster.jpg" autoPlay muted loop playsInline aria-label={t("espaluz.altText")} className="w-full h-full object-cover block" />
            <div className="absolute left-3.5 right-3.5 bottom-3.5 px-3.5 py-2.5 rounded-[14px] bg-[#0b1222]/55 backdrop-blur-md border border-[#f3ead3]/15 text-[13px] tracking-[0.02em] text-[#e9e1cc] flex justify-between gap-3">
              <span><span className="font-medium text-[#e9d9a6]">{t("espaluz.capLive")}</span> · app.espaluz.lat</span>
              <span className="hidden sm:inline">{t("espaluz.capChannels")}</span>
            </div>
          </div>
          <div className="text-left">
            <div className="flex items-center gap-3.5 text-[18px] md:text-[20px] italic text-[#e9d9a6]" style={{ fontFamily: "Newsreader, Georgia, serif" }}>
              <span aria-hidden className="w-11 h-px bg-gradient-to-r from-transparent to-[#e9d9a6]" />
              {t("espaluz.badge")}
            </div>
            <h2 className="text-[46px] md:text-[72px] leading-[1.02] font-normal text-[#f6efdc] mt-4 mb-5" style={{ fontFamily: "Newsreader, Georgia, serif" }}>
              {t("espaluz.title")} <span className="italic pr-[0.14em] bg-clip-text text-transparent animate-name-flow" /* 1 Jan 2027 (Elena): colours run through the name, like the app */>{t("espaluz.titleHighlight")}</span>
            </h2>
            <p className="text-[17px] md:text-[20px] text-[#d3ccb8] leading-relaxed max-w-[560px]">{t("espaluz.subtitle")}</p>
            <div className="grid grid-cols-3 mt-8 md:mt-10 border-y border-[#f3ead3]/12">
              {[1, 2, 3].map((n) => (
                <div key={n} className={"py-5 pr-2 md:pr-4 " + (n > 1 ? "pl-3 md:pl-5 border-l border-[#f3ead3]/12" : "")}>
                  <FactNumber value={t(`espaluz.fact${n}N`)} />
                  <div className="mt-2 text-[12.5px] md:text-[14px] leading-snug text-[#cfc7b2]">{t(`espaluz.fact${n}L`)}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Old header (badge + small circle photo): hidden 1 Jan 2027 (Elena), kept in the code */}
        {false && (
        <>
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto mb-8 md:mb-16"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/[0.04] border border-[#e9d9a6]/25 mb-8">{/* 1 Jan 2027 (Elena): star removed, label larger */}
            <span className="relative flex w-2.5 h-2.5"><span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400/60 animate-ping" /><span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-emerald-400" /></span>
            <span className="text-[13px] md:text-[15px] font-medium uppercase tracking-[0.18em] text-[#e9d9a6]">{t("espaluz.badge")}</span>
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
                className="w-44 h-44 md:w-56 md:h-56 rounded-full object-cover object-top border-2 border-[#e9d9a6]/70 ring-8 ring-[#cbbede]/10 shadow-[0_0_60px_rgba(203,190,222,0.28)] animate-heartbeat" /* 1 Jan 2027 (Elena): bigger, thin ring */
              />
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.5 }}
                className="absolute bottom-3 right-3 md:bottom-4 md:right-4 w-6 h-6 bg-emerald-500 rounded-full border-[3px] border-[#0d1526]"
              >
              </motion.div>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-[40px] md:text-[56px] leading-tight font-normal text-[#f6efdc]" style={{ fontFamily: "Newsreader, Georgia, serif" }}
            >
              {t("espaluz.title")} <span className="italic bg-gradient-to-r from-[#e9c46a] via-[#c084fc] to-[#a78bfa] bg-clip-text text-transparent">{t("espaluz.titleHighlight")}</span>
            </motion.h2>
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-[18px] md:text-[20px] text-[#d3ccb8] leading-relaxed"
          >
            {t("espaluz.subtitle")}
          </motion.p>
        </motion.div>
        </>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Description & Features */}
          <div className="space-y-8">
            <div className="bg-white/[0.03] backdrop-blur-sm border border-[#f3ead3]/10 rounded-2xl p-8">
              <h3 className="text-2xl font-semibold text-[#f6efdc] mb-6 font-poppins flex items-center gap-3">
                <Heart className="w-8 h-8 text-[#c4b5fd]" />
                {t("espaluz.emotionalTitle")}
              </h3>
              <Fold height="6.5rem">{/* 1 Jan 2027 (Elena): folded, not removed */}
              <p className="text-[#d3ccb8] leading-relaxed mb-6">
                {t("espaluz.emotionalDescription")}
              </p>
              </Fold>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-[#c4b5fd]">
                  <Globe className="w-5 h-5" />
                  <span>{t("espaluz.bilingualSupport")}</span>
                </div>
                <div className="flex items-center gap-2 text-[#c4b5fd]">
                  <Users className="w-5 h-5" />
                  <span>{t("espaluz.familyFocused")}</span>
                </div>
                <div className="flex items-center gap-2 text-[#e9d9a6]">
                  <Heart className="w-5 h-5" />
                  <span>{t("espaluz.emotionallyAware")}</span>
                </div>
                <div className="flex items-center gap-2 text-[#c4b5fd]">
                  <MessageCircle className="w-5 h-5" />
                  <span>{t("espaluz.realTimeChat")}</span>
                </div>
              </div>
            </div>

            {/* Current Functionalities */}
            <div className="bg-white/[0.03] backdrop-blur-sm border border-[#f3ead3]/10 rounded-2xl p-8">
              <h3 className="text-2xl font-semibold text-[#f6efdc] mb-6 font-poppins">
                {t("espaluz.currentFunctionalities")}
              </h3>
              <Fold height="9rem">{/* 1 Jan 2027 (Elena): folded, not removed */}
              <div className="grid gap-4">
                <div className="flex items-start gap-3">
                  <Mic className="w-5 h-5 text-[#c4b5fd] mt-1 flex-shrink-0" />
                  <span className="text-[#d3ccb8]">{t("espaluz.functionality1")}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-[#c4b5fd] mt-1 flex-shrink-0" />
                  <span className="text-[#d3ccb8]">{t("espaluz.functionality2")}</span>
                </div>
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-[#c4b5fd] mt-1 flex-shrink-0" />
                  <span className="text-[#d3ccb8]">{t("espaluz.functionality3")}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Video className="w-5 h-5 text-[#c4b5fd] mt-1 flex-shrink-0" />
                  <span className="text-[#d3ccb8]">{t("espaluz.functionality4")}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Mic className="w-5 h-5 text-[#e9d9a6] mt-1 flex-shrink-0" />
                  <span className="text-[#d3ccb8]">{t("espaluz.functionality5")}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Image className="w-5 h-5 text-[#e9d9a6] mt-1 flex-shrink-0" />
                  <span className="text-[#d3ccb8]">{t("espaluz.functionality6")}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Brain className="w-5 h-5 text-[#c4b5fd] mt-1 flex-shrink-0" />
                  <span className="text-[#d3ccb8]">{t("espaluz.functionality7")}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Heart className="w-5 h-5 text-[#c4b5fd] mt-1 flex-shrink-0" />
                  <span className="text-[#d3ccb8]">{t("espaluz.functionality8")}</span>
                </div>
              </div>
              </Fold>
            </div>
          </div>

          {/* Right: Action Cards */}
          <div className="space-y-6">
            {/* EspaLuz Web App Card — 2 Jan 2027 (Elena): first in the right column, above WhatsApp and Telegram */}
            <div className="bg-white/[0.03] backdrop-blur-sm border border-[#f3ead3]/10 rounded-2xl p-8 relative overflow-hidden">
              {/* Beta Badge: 2 Jan 2027 (Elena): green LIVE badge hidden, kept in code */}
              <div className="hidden absolute top-4 right-4 bg-emerald-400/10 text-emerald-300 border border-emerald-400/25 text-xs font-semibold px-3 py-1 rounded-full">
                {t("espaluz.webAppBadge")}
              </div>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-[#a78bfa]/12 rounded-full">
                  <Monitor className="w-8 h-8 text-[#c4b5fd]" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[#f6efdc] font-poppins">{t("espaluz.webAppTitle")}</h3>
                  <p className="text-[#c4b5fd] font-medium">{t("espaluz.webAppSubtitle")}</p>
                </div>
              </div>
              <Fold height="6.5rem">{/* 1 Jan 2027 (Elena): folded, not removed */}
              <p className="text-[#d3ccb8] mb-6 leading-relaxed">
                {t("espaluz.webAppDescription")}
              </p>
              </Fold>
              <Button 
                onClick={openWebApp}
                className="w-full bg-transparent hover:bg-[#cbbede]/10 border border-[#cbbede]/45 hover:border-[#cbbede]/80 text-[#f3ead3] font-medium py-3 rounded-full transition-colors duration-300 cursor-pointer relative z-40"
              >
                {t("espaluz.tryWebApp")}
                <ExternalLink className="ml-2 w-5 h-5" />
              </Button>
            </div>
            {/* Telegram Card */}
            <div className="bg-white/[0.03] backdrop-blur-sm border border-[#f3ead3]/10 rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-[#a78bfa]/12 rounded-full">
                  <MessageCircle className="w-8 h-8 text-[#c4b5fd]" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[#f6efdc] font-poppins">{t("espaluz.chatAppsTitle")}</h3>{/* 2 Jan 2027 (Elena): Telegram and WhatsApp in one card (was telegramTitle) */}
                  <p className="text-[#d3ccb8]">{t("espaluz.telegramSubtitle")}</p>
                </div>
              </div>
              <Fold height="6.5rem">{/* 1 Jan 2027 (Elena): folded, not removed */}
              <p className="text-[#d3ccb8] mb-6">
                {t("espaluz.telegramDescription")}
              </p>
              <p className="text-[#d3ccb8] mb-6">{t("espaluz.whatsappLiveDescription")}</p>
              </Fold>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Button 
                onClick={openTelegramChat}
                className="w-full bg-transparent hover:bg-[#cbbede]/10 border border-[#cbbede]/45 hover:border-[#cbbede]/80 text-[#f3ead3] font-medium py-3 rounded-full transition-colors duration-300 cursor-pointer relative z-40"
                style={{ pointerEvents: 'auto' }}
              >
                {t("espaluz.openTelegram")}
                <ExternalLink className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                onClick={openLiveWhatsApp}
                className="w-full bg-transparent hover:bg-[#cbbede]/10 border border-[#cbbede]/45 hover:border-[#cbbede]/80 text-[#f3ead3] font-medium py-3 rounded-full transition-colors duration-300 cursor-pointer relative z-40"
              >
                {t("espaluz.openWhatsapp")}
                <ExternalLink className="ml-2 w-5 h-5" />
              </Button>
              </div>
            </div>

            {/* Stats: hidden 1 Jan 2027 (Elena), kept in the code */}
            {false && (
            <div className="glass-card p-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-[#c4b5fd] mb-1">{t("espaluz.statsLive")}</div>
                  <div className="text-[#d3ccb8] text-sm">{t("espaluz.statsTelegram")}</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#c4b5fd] mb-1">{t("espaluz.statsLive")}</div>
                  <div className="text-[#d3ccb8] text-sm">{t("espaluz.statsWhatsapp")}</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#c4b5fd] mb-1">{t("espaluz.statsBeta")}</div>
                  <div className="text-[#d3ccb8] text-sm">{t("espaluz.statsWebApp")}</div>
                </div>
              </div>
            </div>
            )}
          </div>
            {/* 2 Jan 2027 (Elena): WhatsApp card full width under both columns, so the two columns end level */}
            {/* WhatsApp Live Card - PRIORITY: 2 Jan 2027 (Elena): joined into the Telegram card; hidden here, not deleted */}
            {false && (
            <div className="bg-white/[0.03] backdrop-blur-sm border border-[#f3ead3]/10 rounded-2xl p-8 relative overflow-hidden lg:col-span-2">
              {/* Premium Badge */}
              <div className="absolute top-4 right-4 bg-emerald-400/10 text-emerald-300 border border-emerald-400/25 text-xs font-semibold px-3 py-1 rounded-full">
                {t("espaluz.whatsappLiveBadge")}
              </div>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-[#a78bfa]/12 rounded-full">
                  <MessageCircle className="w-8 h-8 text-[#c4b5fd]" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[#f6efdc] font-poppins">
                    {t("espaluz.whatsappLiveTitle")}
                  </h3>
                  <p className="text-[#c4b5fd] font-medium">{t("espaluz.whatsappLiveSubtitle")}</p>
                </div>
              </div>
              <Fold height="6.5rem">{/* 1 Jan 2027 (Elena): folded, not removed */}
              <p className="text-[#d3ccb8] mb-6 leading-relaxed">
                {t("espaluz.whatsappLiveDescription")}
              </p>
              </Fold>
              <Button 
                onClick={openLiveWhatsApp}
                className="w-full bg-transparent hover:bg-[#cbbede]/10 border border-[#cbbede]/45 hover:border-[#cbbede]/80 text-[#f3ead3] font-medium py-3 rounded-full transition-colors duration-300 cursor-pointer relative z-40"
              >
                {t("espaluz.startChatting")}
                <ExternalLink className="ml-2 w-5 h-5" />
              </Button>
            </div>
            )}

        </div>
      </div>
    </section>
  );
};

export default EspaLuzSection;
