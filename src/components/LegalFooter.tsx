import React from "react";
import { useTranslation } from "react-i18next";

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
          </div>
        </div>

        {/* Policies — single URL for payment partners & users */}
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

        {/* Bottom Section with existing content */}
        <div className="mt-8 pt-6 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* 1 Jan 2027 (Elena): closing line in the SOP-page style; old copyright text kept in footer.copyright */}
            <div className="text-center md:text-left">
              <div className="text-[40px] md:text-[56px] leading-none text-[#f6efdc]" style={{ fontFamily: "Newsreader, Georgia, serif" }}>© {new Date().getFullYear()} AIdeazz AI Lab</div>
              <div className="mt-3 font-mono text-[11px] tracking-[0.16em] uppercase text-gray-400">{t("footer.legalLine")}</div>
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