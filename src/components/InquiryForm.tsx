import { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MARKETING_INQUIRY_PROXY_URL, captureInboundUtms } from "@/config/marketing";
import { getRecaptchaSiteKey, getRecaptchaToken } from "@/lib/recaptcha";
import { Send, Loader2, CreditCard, ScanSearch } from "lucide-react";
import { track } from "@/lib/analytics";

type InquiryFormProps = {
  /** Anchor for deep links / scroll (default `inquiry-form`). */
  id?: string;
  className?: string;
};

/**
 * Phase 3: UTM from URL + Oracle business_leads via CTO AIPA (real POST, no simulation).
 * Same reCAPTCHA + proxy as homepage — works on any route under aideazz.xyz (Origin allowlist).
 */
const InquiryForm = ({ id = "inquiry-form", className }: InquiryFormProps) => {
  const { t, i18n } = useTranslation();
  const [searchParams] = useSearchParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [utm, setUtm] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [submittedOk, setSubmittedOk] = useState(false);

  const payUrlFor = useMemo(
    () => (sku: "diagnostic_call" | "web_audit_prelim") => {
      const params = new URLSearchParams();
      params.set("sku", sku);
      params.set("lng", i18n.language.startsWith("es") ? "es" : "en");
      for (const [k, v] of Object.entries(utm)) {
        if (v) params.set(k, v);
      }
      return `/pay/analisis-tecnico?${params.toString()}`;
    },
    [utm, i18n.language],
  );
  const consultPayUrl = payUrlFor("diagnostic_call");
  const auditPayUrl = payUrlFor("web_audit_prelim");

  useEffect(() => {
    const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
    const stored = captureInboundUtms();
    const next: Record<string, string> = { ...stored };
    for (const k of keys) {
      const v = searchParams.get(k);
      if (v) next[k] = v;
    }
    setUtm(next);
  }, [searchParams]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== "") {
      return;
    }
    if (!name.trim() && !email.trim() && !message.trim()) {
      toast.error(t("cta.inquiryValidation"));
      return;
    }
    setSending(true);
    try {
      const page_url =
        typeof window !== "undefined" ? window.location.href.split("#")[0] : "";
      const body: Record<string, string> = {
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        page_url,
        ...utm,
      };
      const siteKey = getRecaptchaSiteKey();
      if (siteKey) {
        const token = await getRecaptchaToken(siteKey);
        body.recaptcha_token = token;
      }
      const controller = new AbortController();
      const requestTimeoutMs = 45_000;
      const timeoutId = window.setTimeout(() => controller.abort(), requestTimeoutMs);
      const r = await fetch(MARKETING_INQUIRY_PROXY_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: controller.signal,
      }).finally(() => window.clearTimeout(timeoutId));
      const data = (await r.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        code?: string;
      };
      if (!r.ok || !data.ok) {
        const code = data.code;
        if (
          code === "captcha_required" ||
          code === "captcha_failed" ||
          code === "captcha_low_score" ||
          code === "captcha_bad_action" ||
          code === "captcha_error"
        ) {
          throw new Error("__CAPTCHA__");
        }
        throw new Error(data.error || r.statusText);
      }
      toast.success(t("cta.inquirySuccess"));
      // The money event. Enhanced Measurement cannot see this submit — the form
      // preventDefault()s and POSTs via fetch — so if it is not emitted here it
      // is never measured anywhere. No name/email/message: source, not identity.
      track("generate_lead", {
        form: "inquiry",
        utm_source: utm.utm_source,
        utm_medium: utm.utm_medium,
        utm_campaign: utm.utm_campaign,
      });
      setSubmittedOk(true);
      setMessage("");
    } catch (err) {
      console.error(err);
      const isAbort = err instanceof Error && err.name === "AbortError";
      const isCaptchaFlow =
        err instanceof Error &&
        (/reCAPTCHA|timed out|__CAPTCHA__/i.test(err.message) || err.message === "__CAPTCHA__");
      const msg = isAbort
        ? t("cta.inquiryErrorTimeout")
        : err instanceof Error && err.message === "__CAPTCHA__"
          ? t("cta.inquiryErrorCaptcha")
          : isCaptchaFlow
            ? t("cta.inquiryErrorCaptcha")
            : t("cta.inquiryError");
      toast.error(msg);
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      id={id}
      className={
        className ??
        "max-w-xl mx-auto text-left relative z-10 pointer-events-auto scroll-mt-28 md:scroll-mt-32"
      }
    >
      <h3 className="text-xl font-semibold text-white mb-2 font-poppins">{t("cta.inquiryTitle")}</h3>
      <p className="text-sm text-gray-400 mb-6">{t("cta.inquirySubtitle")}</p>
      <form onSubmit={submit} className="space-y-4">
        {/* Honeypot — leave empty; hidden from real users */}
        <div className="absolute -left-[9999px] opacity-0 pointer-events-none" aria-hidden="true">
          <label htmlFor="company">Company</label>
          <input
            id="company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="inquiry-name" className="text-gray-300">
            {t("cta.inquiryName")}
          </Label>
          <Input
            id="inquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="relative z-10 bg-white/5 border-white/20 text-white pointer-events-auto"
            placeholder={t("cta.inquiryNamePlaceholder")}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="inquiry-email" className="text-gray-300">
            {t("cta.inquiryEmail")}
          </Label>
          <Input
            id="inquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="relative z-10 bg-white/5 border-white/20 text-white pointer-events-auto"
            placeholder={t("cta.inquiryEmailPlaceholder")}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="inquiry-message" className="text-gray-300">
            {t("cta.inquiryMessage")}
          </Label>
          <Textarea
            id="inquiry-message"
            name="message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="relative z-10 bg-white/5 border-white/20 text-white resize-y min-h-[100px] pointer-events-auto"
            placeholder={t("cta.inquiryMessagePlaceholder")}
          />
        </div>
        <Button
          type="submit"
          disabled={sending}
          className="w-full h-11 rounded-full border border-[#e9d9a6]/60 bg-transparent text-[#e9d9a6] hover:bg-[#e9d9a6]/10 hover:text-[#f6efdc] font-normal tracking-wide"
        >
          {sending ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              {t("cta.inquirySending")}
            </>
          ) : (
            <>
              <Send className="w-4 h-4 mr-2" />
              {t("cta.inquirySubmit")}
            </>
          )}
        </Button>
      </form>

      <div className="mt-6 pt-6 border-t border-white/10">
        {submittedOk && (
          <p className="text-sm text-emerald-300 mb-3">{t("cta.inquirySuccessAudit")}</p>
        )}
        <p className="text-sm text-gray-400 mb-4 leading-relaxed">{t("cta.inquiryConsultNote")}</p>
        <Button
          asChild
          variant="outline"
          className="w-full h-auto min-h-10 !whitespace-normal py-3 px-4 mb-6 rounded-full bg-transparent border-[#cbbede]/40 text-[#cbbede] hover:bg-[#cbbede]/10 hover:text-[#f6efdc] font-normal"
        >
          <Link
            to={consultPayUrl}
            onClick={() => track("diagnostic_call_click", { location: id })}
            className="flex w-full min-w-0 flex-wrap items-center justify-center gap-2 text-center leading-snug whitespace-normal"
          >
            <ScanSearch className="w-4 h-4 shrink-0" />
            <span className="min-w-0 break-words">{t("cta.inquiryConsultLink")}</span>
          </Link>
        </Button>
        <p className="text-sm text-gray-400 mb-4 leading-relaxed">{t("cta.inquiryAuditNote")}</p>
        <Button
          asChild
          variant="outline"
          className="w-full h-auto min-h-10 !whitespace-normal py-3 px-4 rounded-full bg-transparent border-[#a8d5b9]/40 text-[#a8d5b9] hover:bg-[#a8d5b9]/10 hover:text-[#f6efdc] font-normal"
        >
          <Link
            to={auditPayUrl}
            className="flex w-full min-w-0 flex-wrap items-center justify-center gap-2 text-center leading-snug whitespace-normal"
          >
            <CreditCard className="w-4 h-4 shrink-0" />
            <span className="min-w-0 break-words">{t("cta.inquiryAuditLink")}</span>
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default InquiryForm;
