import { TrendingUp, Target, Zap, Globe, Users, DollarSign, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useState } from "react";
import { useCountUp } from "@/hooks/useCountUp";

const InvestorPitchSection = () => {
  const { t } = useTranslation();
  const [startCount, setStartCount] = useState(false);
  
  const scrollToContact = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="invest" className="py-10 md:py-20 relative">
      <div className="container mx-auto px-6">
        {/* Old investor header (Web3): 30 Dec 2026 (Elena): hidden, not deleted — set true to show */}
        {false && (<>
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto mb-8 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
            <TrendingUp className="w-4 h-4 text-[#a8d5b9]" />
            <span className="text-sm font-medium text-[#a8d5b9]">{t("investor.badge")}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            <span className="bg-gradient-to-r from-[#f6efdc] via-[#e9d9a6] to-[#cbbede] bg-clip-text text-transparent">{t("investor.title")}</span>
            <br />
            <span className="text-white">{t("investor.titleSub")}</span>
          </h2>
          <p className="text-xl text-gray-300 leading-relaxed">
            {t("investor.subtitle")}
          </p>
        </motion.div>

        </>)}

        {/* Main pitch (Web3): 30 Dec 2026 (Elena): hidden, not deleted — set true to show */}
        {false && (<>
        {/* Main Pitch */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="glass-card p-12 mb-8 md:mb-12 max-w-5xl mx-auto"
        >
          <h3 className="text-3xl font-bold text-white mb-8 text-center font-poppins">
            {t("investor.boldVisionTitle")}
          </h3>
          <div className="text-lg text-gray-300 leading-relaxed space-y-6">
            <p>
              <strong className="text-white">{t("investor.vision1")}</strong> {t("investor.vision1Highlight")} <em>{t("investor.vision1Emphasis")}</em>.
            </p>
            <p>
              <strong className="text-[#cbbede]">{t("investor.vision2")}</strong> {t("investor.vision2Description")}
            </p>
            <p>
              <strong className="text-[#cbbede]">{t("investor.vision3")}</strong> {t("investor.vision3Description")}
            </p>
            <p className="text-center text-xl font-semibold text-white">
              {t("investor.vision4")} <em>{t("investor.vision4Emphasis")}</em>.
            </p>
          </div>
        </motion.div>

        </>)}

        {/* 30 Dec 2026 (Elena): verified market numbers, each with its source */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-bold font-poppins text-white mb-3">{t("investor.marketTitle")}</h2>
        </div>

        {/* Opportunity Metrics */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 md:mb-12"
          onViewportEnter={() => setStartCount(true)}
          viewport={{ once: true, margin: "-100px" }}
        >
          <MetricCard
            icon={Users}
            value={t("investor.metric1Value")}
            description={t("investor.metric1Description")}
            delay={0}
            startCount={startCount}
            iconColor="text-[#a8d5b9]"
          />
          <MetricCard
            icon={Target}
            value={t("investor.metric2Value")}
            description={t("investor.metric2Description")}
            delay={0.1}
            startCount={startCount}
            iconColor="text-[#cbbede]"
          />
          <MetricCard
            icon={Globe}
            value={t("investor.metric3Value")}
            description={t("investor.metric3Description")}
            delay={0.2}
            startCount={startCount}
            iconColor="text-[#cbbede]"
          />
        </motion.div>

        {/* Why now, identity, token MVP: 30 Dec 2026 (Elena): hidden, not deleted — set true to show */}
        {false && (<>
        {/* Why Now */}
        <div className="glass-card p-8 mb-8 md:mb-12">
          <h3 className="text-2xl font-bold text-white mb-6 font-poppins flex items-center gap-3">
            <Zap className="w-8 h-8 text-[#e9d9a6]" />
            {t("investor.whyNowTitle")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-[#cbbede] mb-3">🧠 {t("investor.technical")}</h4>
              <ul className="space-y-2 text-gray-300">
                <li>{t("investor.technicalPoint1")}</li>
                <li>{t("investor.technicalPoint2")}</li>
                <li>{t("investor.technicalPoint3")}</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-[#cbbede] mb-3">🌍 {t("investor.market")}</h4>
              <ul className="space-y-2 text-gray-300">
                <li>{t("investor.marketPoint1")}</li>
                <li>{t("investor.marketPoint2")}</li>
                <li>{t("investor.marketPoint3")}</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Decentralized Identity */}
        <div className="glass-card p-8 mb-8 md:mb-12">
          <h3 className="text-2xl font-bold text-white mb-6 font-poppins">
            <strong>{t("investor.decentralizedTitle")}</strong>
          </h3>
          <div className="space-y-4">
            <div>
              <span className="text-[#cbbede] font-semibold">{t("investor.ensLabel")}</span>{" "}
              <code className="bg-gray-800/50 px-2 py-1 rounded text-[#a8d5b9]">aideazz.eth</code>
            </div>
            <div>
              <span className="text-[#cbbede] font-semibold">{t("investor.walletLabel")}</span>{" "}
              <code className="bg-gray-800/50 px-2 py-1 rounded text-[#a8d5b9] text-sm break-all">
                0x116bB2352c3Bc5a671fe09f0CBfd9957Cb467dA5
              </code>
            </div>
          </div>
        </div>

        {/* MVP Basics Highlights */}
        <div className="glass-card p-8 mb-8 md:mb-12">
          <h3 className="text-2xl font-bold text-white mb-6 font-poppins">
            <strong>{t("investor.mvpTitle")}</strong>
          </h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <span className="text-[#a8d5b9] font-semibold">✅</span>
              <div>
                <span className="text-[#cbbede] font-semibold">{t("investor.mvpToken")}</span>{" "}
                <span className="text-gray-300">{t("investor.mvpTokenDescription")}</span>{" "}
                <code className="bg-gray-800/50 px-2 py-1 rounded text-[#a8d5b9] text-sm break-all">
                  0x5F9cdccA7cE46198fad277A5914E7D545cb3afc5
                </code>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-[#a8d5b9] font-semibold">✅</span>
              <div>
                <span className="text-gray-300">{t("investor.mvpTrading")}</span>{" "}
                <a 
                  href="https://dapp.quickswap.exchange/swap/v3/ETH/0x5F9cdccA7cE46198fad277A5914E7D545cb3afc5" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#cbbede] hover:text-[#cbbede] underline cursor-pointer relative z-40"
                  style={{ pointerEvents: 'auto' }}
                >
                  QuickSwap
                </a>{" "}
                <span className="text-gray-300">{t("investor.mvpTradingDescription")}</span>
              </div>
            </div>
          </div>
        </div>

        </>)}

        {/* CTA (Pitch Deck + Podcast): hidden here 1 Jan 2027 (Elena), the two links now sit in the contacts section; kept in the code */}
        {false && (
        <div className="text-center">
          <div className="glass-card inline-block p-8 max-w-2xl">
            {/* CTA title + text: 30 Dec 2026 (Elena): hidden, not deleted — set true to show */}
            {false && (<>
            <h3 className="text-2xl font-semibold text-white mb-4 font-poppins">
              {t("investor.ctaTitle")}
            </h3>
            <p className="text-gray-300 mb-6">
              {t("investor.ctaDescription")}
            </p>
            </>)}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* Invest button: 30 Dec 2026 (Elena): hidden, not deleted — set true to show */}
              {false && (
              <Button 
                className="bg-transparent border border-[#e9d9a6]/60 text-[#f6efdc] hover:bg-[#e9d9a6]/10 text-white px-8 py-3 rounded-full font-semibold hover:shadow-green-500/25 transition-all duration-300 transform hover:scale-105 cursor-pointer relative z-40"
                onClick={() => window.open("https://t.me/ElenaRevicheva", '_blank')}
                style={{ pointerEvents: 'auto' }}
              >
                <DollarSign className="mr-2 w-5 h-5" />
                {t("investor.investButton")}
              </Button>
              )}
              <Button 
                variant="outline" 
                className="border-[#f3ead3]/15 hover:border-purple-400 text-[#cbbede] hover:text-[#cbbede] px-8 py-3 rounded-full font-semibold backdrop-blur-sm hover:bg-purple-500/10 transition-all duration-300"
                asChild
              >
                <a href="https://aideazz.xyz/pitch.html" target="_blank" rel="noopener noreferrer">
                  {t("investor.pitchDeckButton")}
                </a>
              </Button>
              <Button
                variant="outline"
                className="border-[#f3ead3]/15 hover:border-purple-400 text-[#cbbede] hover:text-[#cbbede] px-8 py-3 rounded-full font-semibold backdrop-blur-sm hover:bg-purple-500/10 transition-all duration-300"
                asChild
              >
                <a href="https://podcast.aideazz.xyz" target="_blank" rel="noopener noreferrer">
                  <Headphones className="mr-2 w-5 h-5" />
                  Podcast
                </a>
              </Button>
            </div>
          </div>
        </div>
        )}
      </div>
    </section>
  );
};

// Metric Card Component with Counter
const MetricCard = ({ 
  icon: Icon, 
  value, 
  description, 
  delay, 
  startCount,
  iconColor 
}: { 
  icon: any; 
  value: string; 
  description: string; 
  delay: number;
  startCount: boolean;
  iconColor: string;
}) => {
  // Extract number from value string
  const numMatch = value.match(/^(\D*)(\d+)(.*)$/);
  const prefix = numMatch ? numMatch[1] : '';
  const numericValue = numMatch ? parseInt(numMatch[2]) : 0;
  const suffix = numMatch ? numMatch[3] : value;
  const count = useCountUp(numericValue, 2000, startCount);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="glass-card p-6 text-center card-morph"
    >
      <motion.div
        className="inline-block"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
      >
        <Icon className={`w-12 h-12 ${iconColor} mx-auto mb-4`} />
      </motion.div>
      <h4 className="text-2xl font-bold text-white mb-2">
        {prefix}{count}{suffix}
      </h4>
      <p className="text-gray-300">{description}</p>
    </motion.div>
  );
};

export default InvestorPitchSection;