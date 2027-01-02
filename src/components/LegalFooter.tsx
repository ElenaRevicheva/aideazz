import React from "react";
import { useTranslation } from "react-i18next";
import { Headphones, Youtube } from "lucide-react";

// Updated legal footer with correct contact information format
const LegalFooter = () => {
  const { t } = useTranslation();
  
  return (
    <footer className="w-full bg-gradient-to-b from-transparent to-black/25 bg-[linear-gradient(to_right,transparent,rgba(233,217,166,0.22),transparent)] bg-no-repeat bg-[length:100%_1px] bg-top">
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Company Information */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-lg mb-4">{t("footer.companyTitle")}</h4>
            <div className="text-gray-300 text-sm space-y-2">
              <p>{t("footer.companyInfo1")}</p>
              <p>{t("footer.companyInfo2")}</p>
              {/* 31 Dec 2026 (Elena): hidden, not deleted — set true to show */}
              {false && <p>{t("footer.companyInfo3")}</p>}
            </div>
            {/* Questions + links: moved here from the CTA section 1 Jan 2027 (Elena) */}
            <div className="text-left">
              <p className="text-gray-400">
                {t("cta.questions")} <a href="mailto:aipa@aideazz.xyz" className="text-[#cbbede] hover:text-[#cbbede] underline transition-colors cursor-pointer relative z-40" style={{ pointerEvents: 'auto' }}>aipa@aideazz.xyz</a>
              </p>
              {/* 1 Jan 2027 (Elena): Pitch Deck + Podcast moved here from the market section */}
              <div className="flex flex-wrap gap-x-6 gap-y-3 mt-5 text-[15px]">
                <a href="https://aideazz.xyz/pitch.html" target="_blank" rel="noopener noreferrer" className="text-[#e9d9a6] underline decoration-[#e9d9a6]/40 underline-offset-4 hover:decoration-[#e9d9a6] relative z-40">{t("section3.deckButton")} →</a>
                <a href="https://podcast.aideazz.xyz" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[#e9d9a6] underline decoration-[#e9d9a6]/40 underline-offset-4 hover:decoration-[#e9d9a6] relative z-40"><Headphones className="w-4 h-4" strokeWidth={1.5} />Podcast →</a>
                <a href="https://www.youtube.com/@AIdeazz" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[#e9d9a6] underline decoration-[#e9d9a6]/40 underline-offset-4 hover:decoration-[#e9d9a6] relative z-40"><Youtube className="w-4 h-4" strokeWidth={1.5} />YouTube →</a>
              </div>
              {/* 1 Jan 2027 (Elena): public proof links, all live */}
              <p className="mt-8 mb-3 text-[11px] tracking-[0.2em] uppercase text-[#e9d9a6]/70">{t("cta.proofTitle")}</p>
              <div className="grid grid-cols-2 gap-x-5 gap-y-2 text-[14px]">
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

          </div>

          {/* Legal Registration - Spanish Original */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-lg mb-4">{t("footer.legalTitle")}</h4>
            <div className="text-gray-300 text-sm space-y-2 bg-white/5 p-4 rounded-lg border border-white/10">
              <p className="font-mono text-xs leading-relaxed">
                REPÚBLICA DE PANAMÁ<br/>
                REGISTRO ÚNICO DE CONTRIBUYENTES - PERSONA NATURAL<br/>
                RUC 8-NT-2-781965 DV 90<br/>
                Primer Apellido REVICHEVA Primer Nombre ELENA<br/>
                Tipo Persona EXTRANJERA<br/>
                Actividad Empresarial Ocupación 21320 - PROGRAMADORES INFORMATICOS<br/>
                Datos de Ubicación<br/>
                Provincia PANAMA<br/>
                Distrito PANAMA<br/>
                Corregimiento JUAN DIAZ<br/>
                Calle/Avenida PRINCIPAL<br/>
                Dirección Descriptiva COSTA DEL ESTE
              </p>
            </div>
          </div>

          {/* Contact Information - English Translation */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-lg mb-4">{t("footer.contactTitle")}</h4>
            <div className="text-gray-300 text-sm space-y-2">
              <p><strong>{t("footer.businessName")}</strong> {t("footer.businessNameValue")}</p>
              <p><strong>{t("footer.email")}</strong> aipa@aideazz.xyz</p>
              <p><strong>{t("footer.website")}</strong> aideazz.xyz</p>
              <p><strong>{t("footer.phone")}</strong> +507 61 666 716</p>
              <p><strong>{t("footer.address")}</strong> {t("footer.addressValue")}</p>
              <p><strong>{t("footer.province")}</strong> {t("footer.provinceValue")}</p>
              <p><strong>{t("footer.country")}</strong> {t("footer.countryValue")}</p>
            </div>
            {/* 1 Jan 2027 (Elena): Service Policies moved here, same link style as Podcast / YouTube */}
            <div className="pt-2">
              <a href="/policies.html" className="text-[15px] text-[#e9d9a6] underline decoration-[#e9d9a6]/40 underline-offset-4 hover:decoration-[#e9d9a6] relative z-40">{t("footer.policiesCta")} →</a>
              <p className="mt-2 text-gray-500 text-xs">{t("footer.policiesBlurb")}</p>
            </div>
          </div>
        </div>

        {/* Policies — single URL for payment partners & users. 1 Jan 2027 (Elena): moved into Contact Information; old row hidden, not deleted */}
        {false && (
        <div className="mt-8 pt-6 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-3">
            <a
              href="/policies.html"
              className="inline-flex items-center justify-center rounded-lg border border-amber-400/40 bg-amber-400/10 px-4 py-2.5 text-sm font-medium text-amber-200 hover:bg-amber-400/15 transition-colors"
            >
              {t("footer.policiesCta")}
            </a>
            <span className="text-gray-500 text-xs sm:text-sm text-center sm:text-left max-w-xl">
              {t("footer.policiesBlurb")}
            </span>
          </div>
        </div>
        )}

        {/* Footer message: moved here, directly above the copyright, 1 Jan 2027 (Elena) */}
        <div className="text-center mt-8">
          <div className="inline-block px-6 py-8 max-w-3xl bg-[linear-gradient(to_right,transparent,rgba(233,217,166,0.22),transparent)] bg-no-repeat bg-[length:100%_1px] bg-top">
            <h3 className="text-[26px] md:text-[32px] font-normal text-[#f6efdc] mb-4" style={{ fontFamily: "Newsreader, Georgia, serif" }}>
              {t("cta.footerTitle")}
            </h3>
            <p className="text-gray-300 leading-relaxed">
              {/* 1 Jan 2027 (Elena): hidden, not deleted (duplicate of the column above) — set true to show */}{false && t("cta.footerDescription")}
              {/* 31 Dec 2026 (Elena): hidden, not deleted — set true to show */}{false && <span className="text-[#cbbede] font-semibold"> {t("cta.footerHighlight")}</span>}
            </p>
            <div className="mt-6 text-sm tracking-[0.04em] text-[#e9d9a6]/80">
              {false && <p>{t("cta.footerTagline")}</p>}{/* 2 Jan 2027 (Elena): hidden, duplicate of the logo and copyright line; kept in code */}
            </div>
          </div>
        </div>

        {/* Bottom Section with existing content */}
        <div className="mt-2 pt-2">
          <div className="flex flex-col items-center gap-4">
            {/* 1 Jan 2027 (Elena): closing line in the SOP-page style; old copyright text kept in footer.copyright */}
            <div className="text-center">
              <div className="text-[22px] md:text-[26px] leading-none tracking-[0.01em] text-[#f6efdc]/90" style={{ fontFamily: "Newsreader, Georgia, serif" }}>© {new Date().getFullYear()} AIdeazz AI Lab</div>
              <div className="mt-2 font-mono text-[10px] tracking-[0.18em] uppercase text-gray-400">{t("footer.legalLine")}</div>
            </div>
            {/* "AIPA Era minted… Get on the ledger": 30 Dec 2026 (Elena): hidden, not deleted — set true to show */}
            {false && (
            <div className="rounded-full bg-white/5 px-6 py-3 text-sm font-semibold text-amber-300 shadow-lg border border-white/10 flex items-center gap-2 backdrop-blur-md">
              <span>{t("footer.aipaEra")} {t("footer.ledgerPrompt")}</span>
            </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default LegalFooter;