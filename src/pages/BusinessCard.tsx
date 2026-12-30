import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import InquiryForm from "@/components/InquiryForm";
import NewsletterSignup from "@/components/NewsletterSignup";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Globe, Twitter, Linkedin, Mail, ExternalLink, Languages, Github, Cpu, TrendingUp, MessageCircle, Activity, LucideIcon, Zap, Briefcase, Rocket, Gem, Flame, Lightbulb, MessageSquare, MapPin, FileText, Compass, ArrowRight, Search, Headphones, Film, ShieldCheck, Coffee, BookOpen, ChevronDown, Workflow } from "lucide-react";
import { useTranslation, Trans } from "react-i18next";
import { applyPageSeo, SITE_ORIGIN } from "@/lib/seo";
import { PORTFOLIO_INQUIRY_ANCHOR, PORTFOLIO_NEWSLETTER_ANCHOR } from "@/config/marketing";
import { FilmSheet } from "@/components/portfolio/FilmSheet";
import "@/components/portfolio/portfolio-light.css";
import LabFlow from "@/components/portfolio/LabFlow";
import ROUTE_SEO from "@/config/route-seo.json";
import { scrollToPortfolioInquiry } from "@/lib/scrollToPortfolioInquiry";

function useCountUp(end: number, duration: number = 1500, shouldStart: boolean = false) {
  // Initial state = end, not 0: crawlers and AI assistants (GEO) read the static text,
  // and "0 AI Agents Live" is what they extract if the animation never runs for them.
  const [count, setCount] = useState(end);
  useEffect(() => {
    if (!shouldStart) return;
    setCount(0);
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, shouldStart]);
  return count;
}

interface AgentLink {
  action: string;
  link: string;
  className?: string;
}

interface Agent {
  icon: LucideIcon;
  iconColor: string;
  iconBgFrom: string;
  iconBgTo: string;
  iconGlow: string;
  title: string;
  subtitle: string;
  desc: string;
  traction: string;
  tech: string;
  action: string;
  link: string;
  badge: string;
  extraLinks?: AgentLink[];
  /** 25 Dec 2026: which approved film loop sits on top of this card (v2 design). */
  film?: string;
}

/** Shared CTA row — stacked on mobile, side-by-side on laptop with breathing room. */
const AGENT_BTN_ROW = "flex flex-col sm:flex-row flex-wrap gap-3";
const AGENT_BTN_BASE =
  "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg transition-all font-semibold text-sm shadow-lg whitespace-normal text-center leading-snug";
/** Light marine — audit / visibility API (not bright cyan). */
const AUDIT_API_BTN =
  "bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-500 hover:to-teal-400 border border-teal-400/30";

interface Particle {
  x: number;
  y: number;
  radius: number;
  dx: number;
  dy: number;
  opacity: number;
}

/**
 * Service cards route to the inquiry form (the UTM lead path), not the card flip.
 * The form lives on the FRONT face, so the back-side instance must flip first —
 * hence the optional onCta the back render passes in.
 */
function WhatIBuildBlock({ onCta }: { onCta?: () => void }) {
  const { t } = useTranslation();
  const goToForm = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (onCta) { onCta(); return; }
    scrollToPortfolioInquiry();
  };
  const services = [
    { icon: Zap, titleKey: 'whatIBuild.item2Title', descKey: 'whatIBuild.item2Desc', iconColor: 'text-blue-300', iconBg: 'bg-blue-500/15 border-blue-500/30', cardBg: 'bg-blue-600/10 border-blue-500/25', wide: false },
    { link: { href: 'https://aideazz.xyz/api', labelKey: 'whatIBuild.auditLink' }, icon: Search, titleKey: 'whatIBuild.item3Title', descKey: 'whatIBuild.item3Desc', iconColor: 'text-emerald-300', iconBg: 'bg-emerald-500/15 border-emerald-500/30', cardBg: 'bg-emerald-600/10 border-emerald-500/25', wide: false },
    { icon: MessageCircle, titleKey: 'whatIBuild.item1Title', descKey: 'whatIBuild.item1Desc', iconColor: 'text-purple-300', iconBg: 'bg-purple-500/15 border-purple-500/30', cardBg: 'bg-purple-600/10 border-purple-500/25', wide: false },
    { icon: BookOpen, titleKey: 'whatIBuild.researchTitle', descKey: 'whatIBuild.researchDesc', iconColor: 'text-sky-300', iconBg: 'bg-sky-500/15 border-sky-500/30', cardBg: 'bg-sky-600/10 border-sky-500/25', wide: false },
    { hidden: true /* 26 Dec 2026 (Elena): video ads not promoted on the portfolio; kept, set false to show */, icon: Film, titleKey: 'whatIBuild.item4Title', descKey: 'whatIBuild.item4Desc', iconColor: 'text-pink-300', iconBg: 'bg-pink-500/15 border-pink-500/30', cardBg: 'bg-pink-600/10 border-pink-500/25', wide: false },
    { icon: ShieldCheck, titleKey: 'whatIBuild.item5Title', descKey: 'whatIBuild.item5Desc', iconColor: 'text-amber-300', iconBg: 'bg-amber-500/15 border-amber-500/30', cardBg: 'bg-amber-600/10 border-amber-500/25', wide: false },
    // 27 Dec 2026 (Elena approved): AI Growth Operator card in the slot video ads left.
    { link: { hrefKey: 'whatIBuild.growthHref', labelKey: 'whatIBuild.growthLink' }, icon: TrendingUp, titleKey: 'whatIBuild.growthTitle', descKey: 'whatIBuild.growthDesc', iconColor: 'text-violet-300', iconBg: 'bg-violet-500/15 border-violet-500/30', cardBg: 'bg-violet-600/10 border-violet-500/25' },
    // 30 Nov 2026 (Elena): "Companion-grade personal AI" merged into the WhatsApp & Telegram card - one card, both senses.
  ];
  return (
    <div className="pf-wib backdrop-blur-xl bg-white/[0.02] rounded-2xl p-6 sm:p-8 border border-white/10">
      <div className="text-center mb-6">
        {/* Arbitrary sizes on purpose: the laptop type-bump in index.css sets .text-base/.text-lg
            with !important, which would beat a lg:text-2xl on this same element and pin it at 19px.
            Sizes that match no bumped utility sidestep that collision. */}
        <h2 className="text-[17px] sm:text-[21px] lg:text-[26px] font-bold tracking-tight bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
          {t('whatIBuild.eyebrow')}
        </h2>
        <p className="mt-3 text-sm sm:text-base font-semibold text-purple-200/90 tracking-tight">
          {t('whatIBuild.tagline')}
        </p>
        <p className="mt-1.5 text-[11px] sm:text-xs text-gray-400 tracking-wide">
          {t('whatIBuild.lanes')}
        </p>
      </div>
      {/* 26 Dec (Elena): compact services. Title + first line always visible, the rest one "+" away,
          and "Start a project" always visible on every card (it used to appear only on hover). */}
      <div className="pf-svc-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {services.filter((s) => !s.hidden).map((s) => {
          const full = t(s.descKey);
          const m = full.match(/^(.+?[.?!])\s+(.+)$/s);
          let lead = full, rest = '';
          if (m) { lead = m[1]; rest = m[2]; if (lead.length < 40) { const m2 = rest.match(/^(.+?[.?!])\s+(.+)$/s); if (m2) { lead = lead + ' ' + m2[1]; rest = m2[2]; } else { lead = full; rest = ''; } } }
          return (
          <div key={s.titleKey} className={`pf-svc relative text-left w-full p-4 rounded-xl border ${s.cardBg} flex gap-3`}>
            <div className={`w-9 h-9 shrink-0 rounded-lg border ${s.iconBg} flex items-center justify-center`}>
              <s.icon className={`w-4 h-4 ${s.iconColor}`} strokeWidth={1.75} />
            </div>
            <div className="min-w-0 flex-1 flex flex-col">
              <p className="text-xs sm:text-sm font-bold text-white mb-1 leading-snug">{t(s.titleKey)}</p>
              {/* 26 Dec (Elena): titles visible, the whole description one "+" away, like Results & tech on the front. */}
              <details className="pf-svc-more" onClick={(e) => e.stopPropagation()}>
                <summary>{t('portfolioFilm.more')}</summary>
                <p className="text-[11px] sm:text-xs text-gray-400 leading-relaxed">{lead}{rest ? ' ' + rest : ''}</p>
                {s.link && (
                  <a href={s.link.href || t(s.link.hrefKey)} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}
                    className="pf-svc-link mt-1.5 inline-block text-[11px] sm:text-xs font-semibold text-purple-300 underline underline-offset-2">{t(s.link.labelKey)}</a>
                )}
                {/* 28 Dec 2026 (Elena): Start a project sits inside More, after the description, so the cards are not a row of identical buttons */}
                <button type="button" onClick={goToForm}
                  aria-label={`${t(s.titleKey)} — ${t('whatIBuild.ctaHint')}`}
                  className="pf-svc-cta mt-auto pt-2 inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-purple-300 self-start">
                  {t('whatIBuild.ctaHint')} <ArrowRight className="w-3 h-3" />
                </button>
              </details>
            </div>
          </div>
          );
        })}
      </div>
      <div className="mt-6">
        <p className="text-center text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-[0.2em] mb-3">{t('whatIBuild.diffLabel')}</p>
        <div className="flex flex-wrap justify-center gap-2">
          {['whatIBuild.diff1', 'whatIBuild.diff2', 'whatIBuild.diff3'].map((k) => (
            <span key={k} className="text-[9px] sm:text-[10px] px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-200/90">
              {t(k)}
            </span>
          ))}
        </div>
        <p className="mt-4 text-center text-sm sm:text-base font-bold bg-gradient-to-r from-purple-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
          {t('whatIBuild.punch')}
        </p>
        {/* Same goToForm as the service cards. On the back face this MUST flip
            first: the form lives on the front, and scrollIntoView on a
            backface-hidden face lands on empty particle background. */}
        <a
          href="#portfolio-inquiry-form"
          onClick={goToForm}
          className="pf-punch-cta mt-4 inline-flex items-center justify-center gap-2 w-full sm:w-auto mx-auto px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-sm sm:text-base font-semibold text-white shadow-lg shadow-purple-500/25 transition-all"
        >
          {t('whatIBuild.punchCta')}
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}

export default function BusinessCard() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  // 22 Dec 2026 (Elena): Other Products stays folded until the heading is clicked.
  const [showOtherProducts, setShowOtherProducts] = useState(false);
  const isSpanish = (i18n.resolvedLanguage ?? i18n.language).toLowerCase().startsWith('es');
  // ?v= cache-buster: forces returning browsers to fetch the fresh PDF AND drop
  // their stale favicon mapping for the old URL (Chrome caches favicons per-URL).
  // 11 Oct 2026 (Elena: "wire outlook here in resume"): the Resume button opens the Professional Outlook deck in the
  // reader's language. The old resume PDFs stay in public/ at their URLs; they are only no longer linked here.
  const resumeHref = isSpanish ? '/Elena_Revicheva_Professional_Outlook_2026_ES.pdf?v=20261011c' : '/Elena_Revicheva_Professional_Outlook_2026.pdf?v=20261011c';
  const statsRef = useRef<HTMLDivElement>(null);
  const agentCount = useCountUp(8, 1200, isFlipped); // 26 Dec 2026: 8 agents with output in the prod logs
  const monthCount = useCountUp(2025, 1200, isFlipped); // "Building since" 2025

  const toggleLanguage = () => {
    // 26 Dec: browsers report 'en-US'; the old === 'en' test needed two clicks to reach Spanish.
    const newLang = (i18n.language || 'en').startsWith('es') ? 'en' : 'es';
    i18n.changeLanguage(newLang);
  };

  // 26 Dec 2026 (Elena, "boats move like toys"): once the flip has finished, the back side lies flat (no 3D turn),
  // because inside a 3D-turned layer the browser skipped 33-45 of 120 film frames; flat = 0 skipped. The flip animation is unchanged.
  const [flatBack, setFlatBack] = useState(false);
  useEffect(() => { setFlatBack(false); }, [isFlipped]);

  // 26 Dec 2026 (Elena): films on the hidden side of the card must not play (they halved the frame rate).
  useEffect(() => {
    document.documentElement.dataset.pfFlipped = isFlipped ? "1" : "0";
    return () => { delete document.documentElement.dataset.pfFlipped; };
  }, [isFlipped]);

  // 26 Dec 2026: top-bar menu. A path on the front flips back first; "My vision" opens the back side.
  const [menuOpen, setMenuOpen] = useState(false);
  const goTo = (e: React.MouseEvent, sel: string) => {
    e.preventDefault(); setMenuOpen(false);
    const run = () => { const el = document.querySelector(sel); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' }); };
    if (isFlipped) { handleCardFlip(); window.setTimeout(run, 950); } else run();
  };
  const openVision = (e: React.MouseEvent) => {
    e.preventDefault(); setMenuOpen(false);
    if (!isFlipped) handleCardFlip(); else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCardFlip = () => {
    setIsFlipped((prev) => !prev);

    // Keep flip UX anchored at the beginning of the card with an instant jump.
    window.requestAnimationFrame(() => {
      const cardTop = cardRef.current?.getBoundingClientRect().top;
      if (cardTop === undefined) return;

      const targetTop = Math.max(window.scrollY + cardTop, 0);
      const root = document.documentElement;
      const previousBehavior = root.style.scrollBehavior;

      root.style.scrollBehavior = 'auto';
      window.scrollTo(0, targetTop);
      root.style.scrollBehavior = previousBehavior;
    });
  };

  useEffect(() => {
    // Google renders JS, so THIS value — not the prerendered <title> in
    // dist/portfolio.html — is what ends up in the index. The two used to
    // disagree, and the prerendered one was therefore never indexed (proved
    // 28 Aug 2026 by string-matching Google's stored title against this file).
    // scripts/prerender-routes.mjs now reads the same JSON. Edit titles THERE,
    // not here, or the two surfaces drift apart again.
    // /api is deliberately not in that file: its runtime title is ranking.
    const seo = ROUTE_SEO.portfolio[isSpanish ? "es" : "en"];
    const pageTitle = seo.title;
    const pageDescription = seo.description;

    applyPageSeo({
      title: pageTitle,
      description: pageDescription,
      canonicalUrl: `${SITE_ORIGIN}/portfolio`,
      ogType: "profile",
      ogTitle: pageTitle,
      ogDescription: pageDescription,
      twitterTitle: pageTitle,
      twitterDescription: pageDescription,
    });

    // JSON-LD: Portfolio structured data for GEO
    const existingLd = document.querySelector('script[data-portfolio-ld]');
    if (existingLd) existingLd.remove();
    const ldScript = document.createElement('script');
    ldScript.type = 'application/ld+json';
    ldScript.setAttribute('data-portfolio-ld', 'true');
    ldScript.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "mainEntity": {
        "@type": "Person",
        "name": "Elena Revicheva",
        "url": "https://aideazz.xyz/portfolio",
        "image": "https://aideazz.xyz/elena-og.jpg",
        "jobTitle": "Applied AI & Implementation Lead — former Deputy CEO & Chief Legal Officer",
        "description": "Former Deputy CEO & Chief Legal Officer of a public e-government operator (7 years). 15 repositories · 3 live products · 8 AI agents in production. Designed, directed and operated by Elena Revicheva. She translates business needs into working AI systems, defines their architecture and workflows, selects and integrates the tools, sets requirements, reviews and tests the results, and oversees performance in production. AI coding agents, including Claude Code and Cursor, generate and run the code under her direction.",
        "knowsAbout": ["AI Agents", "Multi-model LLM Routing", "LangGraph", "pgvector RAG", "Claude API", "GPT API", "Whisper Voice Pipeline", "Oracle Cloud", "Python", "TypeScript", "AI Automation", "Multi-agent Orchestration", "Telegram Bot Development", "WhatsApp API"],
        "sameAs": [
          "https://linkedin.com/in/elenarevicheva",
          "https://github.com/ElenaRevicheva",
          "https://x.com/reviceva"
        ],
        "makesOffer": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "AI Integration & Automation",
              "description": "Production AI systems for startups: LLM API wiring, multi-agent orchestration, voice pipelines, data automation. From an executive who builds and communicates AI systems."
            }
          },
          {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "itemOffered": {
              "@type": "Service",
              "name": "AI Visibility Audit (AEO / GEO / Tech SEO)",
              "url": "https://aideazz.xyz/api",
              "description": "Free API and live widget that scores any website 0-100 on whether ChatGPT, Perplexity, Claude and Gemini can find, understand and quote it — 34 evidence-backed checks with a prioritized fix list. Paid follow-through: full-site audits, fixes, and AI-visibility retainers."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Fractional AI Lead for startups and service businesses",
              "description": "AI implementation leadership backed by 3 live products and 8 AI agents in production: architecture and workflows, LLM cost control, and revenue automation (HubSpot CRM, lead concierge, payments). Fractional AI leadership and implementation: typically $3,500–5,000/month. Full-time roles and longer-term engagements welcome. Other arrangements can be discussed."
            }
          }
        ]
      }
    });
    document.head.appendChild(ldScript);
  }, [isSpanish]);

  useEffect(() => {
    if (location.hash !== `#${PORTFOLIO_INQUIRY_ANCHOR}`) return;
    const frame = window.requestAnimationFrame(() => {
      window.setTimeout(scrollToPortfolioInquiry, 80);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash, location.search]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Particle[] = [];
    const particleCount = 150;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 3 + 1,
        dx: (Math.random() - 0.5) * 1.5,
        dy: (Math.random() - 0.5) * 1.5,
        opacity: Math.random() * 0.8 + 0.3
      });
    }

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(particle => {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.radius * 2
        );
        gradient.addColorStop(0, `rgba(138, 43, 226, ${particle.opacity})`);
        gradient.addColorStop(0.5, `rgba(0, 191, 255, ${particle.opacity * 0.5})`);
        gradient.addColorStop(1, 'rgba(138, 43, 226, 0)');
        
        ctx.fillStyle = gradient;
        ctx.fill();

        particle.x += particle.dx;
        particle.y += particle.dy;

        if (particle.x < 0 || particle.x > canvas.width) particle.dx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.dy *= -1;
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const aiCoFounders: Agent[] = [
    {
      icon: Cpu,
      iconColor: "text-blue-300",
      iconBgFrom: "from-blue-500/20",
      iconBgTo: "to-indigo-500/20",
      iconGlow: "bg-blue-500/20",
      title: t('section1.cto.title'),
      subtitle: t('section1.cto.subtitle'),
      desc: t('section1.cto.desc'),
      traction: t('section1.cto.traction'),
      tech: t('section1.cto.tech'),
      action: t('section1.cto.action'),
      link: "https://github.com/ElenaRevicheva/AIPA_AITCF",
      badge: t('section1.cto.badge'),
      film: "ants"
    },
    {
      icon: Search,
      iconColor: "text-sky-300",
      iconBgFrom: "from-sky-500/20",
      iconBgTo: "to-cyan-500/20",
      iconGlow: "bg-sky-500/20",
      title: t('section1.geo.title'),
      subtitle: t('section1.geo.subtitle'),
      desc: t('section1.geo.desc'),
      traction: t('section1.geo.traction'),
      tech: t('section1.geo.tech'),
      action: t('section1.geo.action'),
      link: "https://github.com/ElenaRevicheva/aideazz",
      badge: t('section1.geo.badge'),
      film: "locks",
      extraLinks: [
        {
          action: t('section1.geo.action2'),
          link: "/api",
          className: AUDIT_API_BTN,
        },
      ],
    },
    {
      icon: TrendingUp,
      iconColor: "text-emerald-300",
      iconBgFrom: "from-emerald-500/20",
      iconBgTo: "to-teal-500/20",
      iconGlow: "bg-emerald-500/20",
      title: t('section1.cmo.title'),
      subtitle: t('section1.cmo.subtitle'),
      desc: t('section1.cmo.desc'),
      traction: t('section1.cmo.traction'),
      tech: t('section1.cmo.tech'),
      action: t('section1.cmo.action'),
      link: "https://github.com/ElenaRevicheva/VibeJobHunterAIPA_AIMCF",
      badge: t('section1.cmo.badge'),
      film: "gates"
    },
    {
      icon: Compass,
      iconColor: "text-teal-300",
      iconBgFrom: "from-teal-500/20",
      iconBgTo: "to-cyan-500/20",
      iconGlow: "bg-teal-500/20",
      title: t('section1.atlas.title'),
      subtitle: t('section1.atlas.subtitle'),
      desc: t('section1.atlas.desc'),
      traction: t('section1.atlas.traction'),
      tech: t('section1.atlas.tech'),
      action: t('section1.atlas.action'),
      link: "https://aideazz.xyz/atlas",
      badge: t('section1.atlas.badge'),
      film: "skyline"
    }
  ];

  const agents: Agent[] = [
    {
      icon: MessageCircle,
      iconColor: "text-purple-300",
      iconBgFrom: "from-purple-500/20",
      iconBgTo: "to-pink-500/20",
      iconGlow: "bg-purple-500/20",
      title: t('section1.espaluz.title'),
      subtitle: t('section1.espaluz.subtitle'),
      desc: t('section1.espaluz.desc'),
      traction: t('section1.espaluz.traction'),
      tech: t('section1.espaluz.tech'),
      // 22 Dec 2026 (Elena): the web app (the paid product) is the first, purple button.
      action: t('section1.espaluz.action4'),
      link: "https://app.espaluz.lat",
      badge: t('section1.espaluz.badge'),
      film: "palm",
      extraLinks: [
        { action: t('section1.espaluz.action'), link: "https://wa.me/50766623757", className: "bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-500 hover:to-emerald-400" },
        { action: t('section1.espaluz.action2'), link: "https://t.me/EspaLuzFamily_bot", className: "bg-gradient-to-r from-sky-500 to-blue-500 hover:from-sky-400 hover:to-blue-400" },
        { action: t('section1.espaluz.action3'), link: "https://t.me/Influencer_EspaLuz_bot", className: "bg-white/10 hover:bg-white/20 border border-white/10" }
      ]
    }
    // 24 Dec 2026 (Elena): ALGOM Alpha moved to "Other Products", after Atuona.
  ];

  // 25 Dec 2026 (Elena): each card is an approved v2 film card; the card's own buttons and links are unchanged.
  const filmBtnColor = (cls?: string) =>
    !cls || cls.includes("bg-white/10") ? "bg-[#ebebeb] hover:bg-[#dcdcdc] text-[#141414] shadow-none" : `${cls} text-white`;
  const renderFilmCard = (agent: Agent) => (
    <FilmSheet key={agent.title} film={agent.film || "mules"} className="fs-row">
      <span className="fs-pill"><i />{agent.badge}</span>
      <h3 className="fs-h">{agent.title}</h3>
      <p className="fs-subtitle">{agent.subtitle}</p>
      {(() => {
        // 26 Dec (Elena): long cards left a big empty gap under the film. The approved text is unchanged:
        // the first two paragraphs stay visible, the rest opens behind "read more".
        const paras = String(agent.desc || '').split(/\n\s*\n/);
        // show paragraphs until about 420 characters (at least one), so the text ends near the film
        let k = 1, len = paras[0].length;
        while (k < paras.length && len + paras[k].length <= 420) { len += paras[k].length; k++; }
        // never stop on a lead-in line ("It works in one continuous loop:")
        while (k > 1 && k < paras.length && /:\s*$/.test(paras[k - 1])) k--;
        if (k >= paras.length) return <p className="fs-sub">{agent.desc}</p>;
        return (<>
          <p className="fs-sub">{paras.slice(0, k).join('\n\n')}</p>
          <details className="fs-read">
            <summary onClick={(e) => e.stopPropagation()}>{t('portfolioFilm.readMore')}</summary>
            <p className="fs-sub">{paras.slice(k).join('\n\n')}</p>
          </details>
        </>);
      })()}
      <details className="fs-more">
        <summary onClick={(e) => e.stopPropagation()}>{t('section1.resultsTechToggle')}</summary>
        <div className="fs-meta">
          <div><b>{t('section1.resultsLabel')}</b>{agent.traction}</div>
          <div><b>{t('section1.techLabel')}</b>{agent.tech}</div>
        </div>
      </details>
      <div className={`${AGENT_BTN_ROW} fs-actions`}>
        <a
          href={agent.link}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={`${AGENT_BTN_BASE} bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white`}
        >
          {agent.action} <ExternalLink className="w-4 h-4 shrink-0" />
        </a>
        {agent.extraLinks?.map((extra, i) => (
          <a
            key={i}
            href={extra.link}
            target={extra.link.startsWith("/") ? undefined : "_blank"}
            rel={extra.link.startsWith("/") ? undefined : "noreferrer"}
            onClick={(e) => e.stopPropagation()}
            className={`${AGENT_BTN_BASE} ${filmBtnColor(extra.className)}`}
          >
            {extra.action} <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
        ))}
      </div>
    </FilmSheet>
  );

  // 27 Dec 2026 (Elena): one section 'AI systems in production', ordered by what a visitor can check fastest.
  const PRODUCT_ORDER = ['geo', 'espaluz', 'atlas', 'cmo', 'cto'];
  const allProducts = [...aiCoFounders, ...agents];
  const productsInOrder = PRODUCT_ORDER.map((k) => allProducts.find((a) => a.title === t(`section1.${k}.title`))).filter(Boolean) as Agent[];
  const restProducts = allProducts.filter((a) => !productsInOrder.includes(a));

  const techStackByCategory = {
    "Backend": ["Python", "Node.js", "TypeScript", "Flask", "FastAPI", "Express.js", "Gunicorn"],
    "Frontend": ["React", "Vite", "Tailwind CSS", "shadcn/ui", "Framer Motion", "i18next"],
    "AI / LLM": ["Claude (Sonnet, Fable)", "Groq (open-model inference)", "OpenAI GPT", "Whisper", "Flux", "Luma", "edge-tts", "LangChain", "LangGraph", "pgvector (RAG)", "Eval harness (1,900+ daily checks)", "LLM-as-judge", "MCP"],
    "Database & Infra": ["Oracle Autonomous Database (mTLS)", "PostgreSQL", "SQLite", "Oracle Cloud (OCI)", "systemd", "PM2", "4everland"],
    "Integrations": ["GitHub API", "Telegram Bot API", "WhatsApp Cloud API", "PayPal IPN", "Buffer", "Make.com", "Playwright"],
    // 27 Dec 2026 (Elena): not running today, but real work, so it stays visible here
    "Earlier builds": ["Eliza OS", "Docker", "X (Twitter) API", "CCXT", "Polygon", "Thirdweb SDK", "IPFS", "MetaMask"]
  };

  const coreStrengths: string[] = [
    t('section2.coreVibes.strength1'),
    t('section2.coreVibes.strength2'),
    t('section2.coreVibes.strength3'),
    t('section2.coreVibes.strength4'),
    t('section2.coreVibes.strength5'),
    t('section2.coreVibes.strength6'),
    t('section2.coreVibes.strength7'),
    t('section2.coreVibes.strength8'),
    t('section2.coreVibes.strength9')
  ];

  return (
    <div className="pf-light min-h-screen bg-slate-950 text-white antialiased relative overflow-hidden scroll-smooth">
      <WhatsAppFloat />
      {/* Premium mesh gradient background */}
      <div className="fixed inset-0 bg-gradient-to-br from-slate-950 via-purple-950/80 to-slate-950" />
      <div className="fixed inset-0 opacity-30" style={{
        backgroundImage: `
          radial-gradient(at 20% 20%, rgba(120, 40, 200, 0.4) 0px, transparent 50%),
          radial-gradient(at 80% 10%, rgba(30, 64, 175, 0.3) 0px, transparent 50%),
          radial-gradient(at 50% 60%, rgba(168, 85, 247, 0.2) 0px, transparent 50%),
          radial-gradient(at 90% 80%, rgba(59, 130, 246, 0.25) 0px, transparent 50%),
          radial-gradient(at 10% 90%, rgba(139, 92, 246, 0.2) 0px, transparent 50%)
        `
      }} />
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none opacity-25" />

      {/* 26 Dec 2026 (Elena): slim top bar (runbook style); the language switch moved into it. */}
      <nav className="pf-topbar" aria-label="Portfolio">
        <span className="pf-tb-name">Elena Revicheva<span className="pf-tb-sub"> · {t('portfolioFilm.navTitle')}</span></span>
        {/* 26 Dec 2026 (Elena): one menu for both sides and both devices; each audience gets its path, "My vision" flips the card. */}
        <span id="pf-tb-menu" className={`pf-tb-links${menuOpen ? ' open' : ''}`}>
          <a href="#track" onClick={(e) => goTo(e, '#track')}>{t('portfolioFilm.navEmployers')}</a>
          <a href="#products" onClick={(e) => goTo(e, '[data-face="front"] .pf-svc-grid')}>{t('portfolioFilm.navBusiness')}</a>
          <a href="#vision" onClick={openVision}>{t('portfolioFilm.navVision')}</a>
          <a href="#contact" onClick={(e) => goTo(e, '#contact')}>{t('portfolioFilm.navContact')}</a>
          <a className="pf-tb-menu-book" href="https://calendly.com/elena_revicheva/coffee-chat" target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>{t('portfolioFilm.navBook')} →</a>
        </span>
        <span className="pf-tb-right">
          <button type="button" className="pf-tb-lang" onClick={toggleLanguage}><span className={(i18n.language || 'en').startsWith('es') ? '' : 'on'}>EN</span><span className={(i18n.language || '').startsWith('es') ? 'on' : ''}>ES</span></button>
          {/* 27 Dec 2026 (Elena): top-bar Book a call removed, it duplicated the Calendly coffee-chat button; kept here */}{false && <a className="pf-tb-cta" href="https://calendly.com/elena_revicheva/coffee-chat" target="_blank" rel="noreferrer">{t('portfolioFilm.navBook')}</a>}
          <button type="button" className="pf-tb-menu" aria-label={t('portfolioFilm.navMenu')} aria-expanded={menuOpen} aria-controls="pf-tb-menu" onClick={() => setMenuOpen((o) => !o)}>
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">{menuOpen ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}</svg>
          </button>
        </span>
      </nav>
      <motion.button
        style={{ display: 'none' }}
        onClick={toggleLanguage}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed top-6 right-6 z-50 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all font-semibold shadow-lg backdrop-blur-sm border border-white/10 flex items-center gap-2"
      >
        <Languages className="w-4 h-4" />
        <span className="text-sm">{i18n.language === 'en' ? 'ES' : 'EN'}</span>
      </motion.button>

      <div className="pf-stage relative z-10 flex items-center justify-center min-h-screen p-6">
        <div 
          ref={cardRef}
          className="relative w-full max-w-6xl cursor-pointer"
          style={{ perspective: '2000px' }}
          onClick={handleCardFlip}
        >
          <motion.div
            className={`relative w-full${isFlipped && flatBack ? ' pf-flat-back' : ''}`}
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            onAnimationComplete={() => { if (isFlipped) setFlatBack(true); }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* FRONT SIDE */}
            <div 
              data-face="front"
              className="w-full"
              style={{ 
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden'
              }}
            >
              <div className="py-12 pf-front-pad">
                {/* Header */}
                <motion.header 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-12 backdrop-blur-xl bg-white/[0.03] rounded-2xl p-6 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3),0_2px_8px_rgba(139,92,246,0.1)]"
                >
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-8">
                      <div className="flex flex-col items-center sm:items-start flex-shrink-0">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                        className="pf-front-photo w-36 h-36 sm:w-44 sm:h-44 lg:w-48 lg:h-48 rounded-2xl overflow-hidden shadow-lg shadow-purple-500/50 ring-2 ring-purple-500/30 flex-shrink-0"
                      >
                        <img
                          src="/elena-photo-2026-full.jpg"
                          alt="Elena Revicheva"
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                      {/* 29 Dec 2026 (Elena): Panama + languages moved above the buttons (right column); kept here, hidden */}
                      {false && (<div className="pf-front-meta flex flex-col items-center sm:items-start gap-1.5 mt-4 text-sm sm:text-base text-gray-400">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-purple-400" /> 
                            {t('header.location')}
                          </span>
                          <span className="flex items-center gap-1">
                            <Languages className="w-3 h-3 text-blue-400" /> 
                            {t('header.bilingual')}
                          </span>
                          {/* 27 Dec 2026 (Elena): 'Builder & Founder' chip removed from the front; text kept in locales */}
                        </div>)}
                      </div>
                      <div>
                        <h1 className="pf-name text-3xl lg:text-5xl font-bold tracking-tight bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent">
                          {t('header.name')}
                        </h1>
                        <p className="text-base lg:text-lg text-purple-300 mt-1">
                          {t('header.title')}
                        </p>
                        <p className="text-base text-gray-300 mt-3 max-w-2xl leading-relaxed">
                          {t('header.stats')}
                        </p>
                        
                      </div>
                    </div>

                    {/* 2x2: the header column is ~390px, so four buttons in one flex row wrapped
                        'Coffee chat' onto a line of its own. Utility links on top, the two CTAs
                        paired beneath — equal cells, no orphan. */}
                    <div className="pf-hero-right flex flex-col gap-3 w-full max-w-md">
                    <div className="grid grid-cols-2 gap-2.5 w-full">
                      {/* LinkedIn sits here rather than an aideazz.xyz link: this page IS aideazz.xyz,
                          so that button spent prime space sending people where they already are.
                          Recruiters and clients look for LinkedIn first — AIdeazz moved to the back. */}
                      <a href="https://www.linkedin.com/in/elenarevicheva/" target="_blank" rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all text-sm backdrop-blur-sm border border-white/10 text-center leading-tight">
                        <Linkedin className="w-4 h-4 shrink-0" />
                        {t('cardBack.linkedin')}
                      </a>
                      <a href={resumeHref} target="_blank" rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all text-sm backdrop-blur-sm border border-white/10 text-center leading-tight">
                        <FileText className="w-4 h-4 shrink-0" />
                        {t('header.resumeButton')}
                      </a>
                      <a href={`#${PORTFOLIO_INQUIRY_ANCHOR}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          scrollToPortfolioInquiry();
                        }}
                        className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all text-sm font-semibold shadow-lg shadow-purple-500/50 text-center leading-tight">
                        <Mail className="w-4 h-4 shrink-0"/> {t('header.contactButton')}
                      </a>
                      {/* Second CTA: for people who'd rather talk than type a brief. */}
                      <a href="https://calendly.com/elena_revicheva/coffee-chat"
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 hover:border-white/40 transition-all text-sm font-semibold text-center leading-tight">
                        <Coffee className="w-4 h-4 shrink-0"/> {t('header.coffeeChatButton')}
                      </a>
                    </div>
                    {/* 29 Dec 2026 (Elena): location + languages sit under the buttons (her pick, 29 Dec) */}
                    <div className="pf-hero-meta flex flex-col gap-1 text-sm text-gray-400">
                      <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 shrink-0" />{t('header.location')} · UTC-5</span>
                      <span className="flex items-center gap-1.5"><Languages className="w-3.5 h-3.5 shrink-0 self-start mt-1" /><span className="min-w-0 flex flex-wrap gap-x-1">{String(t('header.bilingualShort29')).split(' · ').map((x, i, arr) => (<span key={i} className="pf-nw">{x}{i < arr.length - 1 ? ' · ' : ''} </span>))}</span></span>
                    </div>
                    </div>
                  </div>
                </motion.header>

                {/* WHAT I BUILD */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="mb-12"
                >
                  <WhatIBuildBlock />
                </motion.div>

                {/* 25 Dec 2026 (Elena): opening film card from the approved v2 design. */}
                <div className="mb-12">
                  <FilmSheet film="mules" tall className="fs-row">
                    <span className="fs-pill"><i />{t('portfolioFilm.heroPill')}</span>
                    <h2 className="fs-h fs-big">{t('portfolioFilm.heroTitle1')}<br />{t('portfolioFilm.heroTitle2')}</h2>
                    <p className="fs-sub">{t('portfolioFilm.heroSub')} <a href="#products" onClick={(e) => e.stopPropagation()}>{t('portfolioFilm.heroSeeWork')}</a></p>
                    <ul className="fs-list">
                      <li><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3v3M5.6 5.6l2.1 2.1M3 12h3M18.4 5.6l-2.1 2.1"/><path d="M10 10l9 4-4 1.2-1.2 4z"/></svg><span>{t('portfolioFilm.heroB1')}</span></li>
                      <li><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="11" width="4" height="9" rx="1"/><rect x="10" y="6" width="4" height="14" rx="1"/><rect x="17" y="3" width="4" height="17" rx="1"/></svg><span>{t('portfolioFilm.heroB2')}</span></li>
                      <li><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span>{t('portfolioFilm.heroB3')}</span></li>
                    </ul>
                    <a className="fs-btn fs-b1" href="https://calendly.com/elena_revicheva/coffee-chat" target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>{t('portfolioFilm.heroCta1')}</a>
                    <a className="fs-btn fs-b2" href="#products" onClick={(e) => e.stopPropagation()}>{t('portfolioFilm.heroCta2')}</a>
                  </FilmSheet>
                </div>

                {/* AI CO-FOUNDERS SECTION */}
                <motion.section 
                  id="products"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="mb-12"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <Cpu className="w-6 h-6 text-purple-400" />
                    <h2 className="text-2xl font-bold pf-sec-h">{t('section1.productsTitle')}</h2>
                  </div>

                  <div className="pf-zig grid grid-cols-1 gap-8">
                    {productsInOrder.map((agent) => renderFilmCard(agent))}
                  </div>
                </motion.section>

                {/* AILA ORCHESTRATION DIAGRAM */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="mb-12"
                >
                  <div className="backdrop-blur-xl bg-white/[0.02] rounded-2xl p-6 sm:p-8 border border-white/10">
                    {/* 26 Dec 2026: how the lab really runs (Elena approved the words). Two shared memories, no message bus:
                        agents coordinate through a shared board (blackboard pattern). Every line is true in production. */}
                    <div className="pf-dg">
                      <div className="pf-dg-title"><Workflow className="w-5 h-5 text-purple-400" aria-hidden="true" /><h3>{isSpanish ? 'Cómo funciona AIdeazz AI Lab' : 'How AIdeazz AI Lab runs'}</h3></div>
                      <div className="pf-dg-live"><LabFlow isSpanish={isSpanish} /></div>
                      <div className="pf-dg-cols">
                        <div className="pf-dg-col">
                          <p className="pf-dg-label">{isSpanish ? 'Agentes de producto' : 'Product agents'}</p>
                          <div className="pf-dg-chips">
                            <span><b>VibeJobHunter</b>{isSpanish ? 'encuentra empleos' : 'finds jobs'}</span>
                            <span><b>CTO AIPA</b>{isSpanish ? 'leads y consultas del sitio' : 'leads and site inquiries'}</span>
                            <span><b>Atlas</b>{isSpanish ? 'lee el mercado de anuncios y entrega 8 leads de clientes cada lunes' : 'reads the ad market, delivers 8 client leads every Monday'}</span>
                            <span><b>EspaLuz</b>{isSpanish ? 'atiende a familias' : 'serves families'}</span>
                          </div>
                          <div className="pf-dg-arrow" aria-hidden="true">↓</div>
                          <div className="pf-dg-hub">
                            <b>{isSpanish ? 'HubSpot CRM, hoy' : 'HubSpot CRM, today'}</b>
                            <span>{isSpanish ? 'No se envían mensajes entre sí: cada agente escribe sus deals en HubSpot por API y retoma desde ahí el trabajo de los demás.' : "They don't message each other: every agent writes its deals into HubSpot through the API and picks up the others' work from there."}</span>
                            <em className="pf-dg-own">{isSpanish ? 'Mi propio CRM, en etapa temprana: copia de HubSpot cada hora.' : 'My own CRM, early stage: copied from HubSpot every hour.'}</em>
                          </div>
                          <div className="pf-dg-arrow" aria-hidden="true">↓</div>
                          <div className="pf-dg-flow">
                            <span>{isSpanish ? 'Kit listo para enviar: para un empleo (CV + carta) o para un cliente (correo + videos + PDF)' : 'Ready-to-send kit: for a job (CV + letter) or for a client (email + videos + PDF)'}</span>
                            <i>↓</i>
                            <span>{isSpanish ? 'Mi aprobación con un toque' : 'My one-tap approval'}</span>
                            <i>↓</i>
                            <span>{isSpanish ? 'OpenClaw me entrena para la entrevista' : 'OpenClaw coaches me for the interview'}</span>
                          </div>
                        </div>
                        <div className="pf-dg-col">
                          <p className="pf-dg-label">{isSpanish ? 'Agentes constructores' : 'Builder agents'}</p>
                          <div className="pf-dg-chips">
                            <span><b>Claude Code</b></span>
                            <span><b>Cursor Desktop</b></span>
                            <span><b>Cursor Cloud</b></span>
                          </div>
                          <div className="pf-dg-arrow" aria-hidden="true">↓</div>
                          <div className="pf-dg-hub">
                            <b>{isSpanish ? 'Una memoria compartida' : 'One shared memory'}</b>
                            <span>{isSpanish ? 'Un archivo de traspaso, una memoria común y una búsqueda «pregunta primero».' : 'One handover file, one shared memory and an "ask first" search.'}</span>
                          </div>
                          <div className="pf-dg-arrow" aria-hidden="true">↓</div>
                          <div className="pf-dg-note">
                            {isSpanish ? 'Antes de construir, cada agente revisa si ya existe. En una prueba de dos semanas, 17 de 41 consultas lo devolvieron a trabajo ya hecho.' : 'Before building, an agent checks whether it already exists. In a two-week test, 17 of 41 checks sent it back to existing work.'}
                          </div>
                        </div>
                      </div>
                      <p className="pf-dg-base">{isSpanish ? 'Debajo de todo: una cascada de cinco proveedores de IA, primero los gratuitos.' : 'Underneath: every agent runs on a five-provider AI waterfall, free providers first.'}</p>
                    </div>

                    {/* Shared engine capabilities — what the whole fleet runs on */}
                    <div className="mt-6 flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
                      {[
                        'HubSpot CRM — multi-agent lead pipeline',
                        'Bright Data — live-web research agent',
                        'Bilingual daily blog — GEO · SEO · AEO',
                        'Daily voice briefing — AWS Lambda',
                        'Cost-aware LLM failover — free first, Claude when credit lands',
                      ].map((cap) => (
                        <span
                          key={cap}
                          className="text-[9px] sm:text-[10px] px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-200/90 whitespace-nowrap"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>

                    {/* Proof links — how the fleet is run + what it publishes */}
                    <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                      <a
                        href={isSpanish ? '/sop-ai-ops-es.html' : '/sop-ai-ops.html'}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-purple-500/30 hover:border-purple-400/50 text-xs sm:text-sm font-semibold text-purple-200 transition-all"
                      >
                        <FileText className="w-4 h-4 shrink-0" />
                        {isSpanish ? 'Cómo opero esta flota — Runbook' : 'How I operate this fleet — Ops Runbook'}
                        <ExternalLink className="w-4 h-4 shrink-0" />
                      </a>
                      <Link
                        to="/blog"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-purple-500/30 hover:border-purple-400/50 text-xs sm:text-sm font-semibold text-purple-200 transition-all"
                      >
                        <MessageSquare className="w-4 h-4 shrink-0" />
                        {isSpanish ? 'Blog — IA en producción' : 'Blog — AI in production'}
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </Link>
                      <a
                        href="https://podcast.aideazz.xyz"
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-purple-500/30 hover:border-purple-400/50 text-xs sm:text-sm font-semibold text-purple-200 transition-all"
                      >
                        <Headphones className="w-4 h-4 shrink-0" />
                        Podcast
                        <ExternalLink className="w-4 h-4 shrink-0" />
                      </a>
                      {/* 29 Dec 2026 (Elena): AI Ops Wiki next to Podcast */}
                      <a
                        href="/ai-ops-wiki.html"
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-purple-500/30 hover:border-purple-400/50 text-xs sm:text-sm font-semibold text-purple-200 transition-all"
                      >
                        <BookOpen className="w-4 h-4 shrink-0" />
                        AI Ops Wiki
                        <ExternalLink className="w-4 h-4 shrink-0" />
                      </a>
                    </div>
                  </div>
                </motion.div>

                {/* LIVE AI PRODUCTS: 27 Dec 2026 (Elena) all products moved into the one section above; this one shows only a product missing from PRODUCT_ORDER, so nothing can vanish. */}
                {restProducts.length > 0 && (
                <motion.section 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mb-12"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <Activity className="w-6 h-6 text-purple-400" />
                    <h2 className="text-2xl font-bold">{t('section1.title')}</h2>
                  </div>

                  <div className="pf-zig grid grid-cols-1 gap-8">
                    {restProducts.map((agent) => renderFilmCard(agent))}
                  </div>
                </motion.section>)}

                {/* OTHER PRODUCTS */}
                <motion.section 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mb-12"
                >
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setShowOtherProducts((v) => !v); }}
                    aria-expanded={showOtherProducts}
                    aria-controls="other-products-panel"
                    className="flex items-center gap-3 mb-6 text-left group cursor-pointer"
                  >
                    <Briefcase className="w-6 h-6 text-purple-400" />
                    <h2 className="text-2xl font-bold pf-sec-h group-hover:text-purple-200 transition-colors">{t('otherProducts.title')}</h2>
                    <ChevronDown className={`w-6 h-6 text-purple-400 transition-transform duration-300 ${showOtherProducts ? 'rotate-180' : ''}`} />
                  </button>

                  {showOtherProducts && (
                  <div id="other-products-panel" className="backdrop-blur-xl bg-white/[0.03] rounded-2xl p-6 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3),0_2px_8px_rgba(139,92,246,0.08)]">
                    <div className="grid grid-cols-1 gap-4">
                      {/* Product 2 - Atuona */}
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="p-4 rounded-lg bg-purple-600/10 border border-purple-500/30 hover:border-purple-400/60 transition-all"
                      >
                        <h3 className="text-sm font-bold text-purple-300 mb-1">
                          {t('otherProducts.product2.name')}
                        </h3>
                        <p className="text-xs text-gray-400 leading-relaxed mb-2 whitespace-pre-line">
                          {t('otherProducts.product2.desc')}
                        </p>
                        <p className="text-[11px] text-gray-500 leading-relaxed mb-3"><span className="text-purple-400 font-semibold">{t('section1.techLabel')}</span> {t('otherProducts.product2.tech')}</p>
                        <div className="flex flex-wrap gap-2">
                          <a href={t('otherProducts.product2.link')} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-purple-600/20 hover:bg-purple-600/40 transition-all text-xs font-semibold text-purple-300">
                            atuona.xyz <ExternalLink className="w-3 h-3" />
                          </a>
                          <a href="https://atuona.xyz/aifilmstudio/" target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-purple-600/20 hover:bg-purple-600/40 transition-all text-xs font-semibold text-purple-300">
                            <Film className="w-3 h-3" /> AI Film Studio <ExternalLink className="w-3 h-3" />
                          </a>
                          <a href="https://www.youtube.com/playlist?list=PLtofx0d_p1o9thWNwy1ZAsb2Sbe6nBsjB" target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-purple-600/20 hover:bg-purple-600/40 text-purple-200 text-xs font-medium transition-colors">
                            {t('otherProducts.product2.youtube')} <ExternalLink className="w-3 h-3" />
                          </a>
                          <a href="https://github.com/ElenaRevicheva/atuona" target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-white/5 hover:bg-white/15 transition-all text-xs font-semibold text-gray-400">
                            <Github className="w-3 h-3" /> Gallery
                          </a>
                          <a href="https://github.com/ElenaRevicheva/AIPA_AITCF" target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-white/5 hover:bg-white/15 transition-all text-xs font-semibold text-gray-400">
                            <Github className="w-3 h-3" /> AI Engine
                          </a>
                        </div>
                      </motion.div>

                      {/* ALGOM Alpha - moved here from Live products (Elena, 24 Dec 2026) */}
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="p-4 rounded-lg bg-purple-600/10 border border-purple-500/30 hover:border-purple-400/60 transition-all"
                      >
                        <h3 className="text-sm font-bold text-purple-300 mb-1">
                          {t('section1.algom.title')} <span className="font-normal text-gray-400">· {t('section1.algom.subtitle')}</span>
                        </h3>
                        <p className="text-xs text-gray-400 leading-relaxed mb-2">
                          {t('section1.algom.desc')}
                        </p>
                        <p className="text-[11px] text-gray-500 leading-relaxed mb-3"><span className="text-purple-400 font-semibold">{t('section1.techLabel')}</span> {t('section1.algom.tech')}</p>
                        <div className="flex flex-wrap gap-2">
                          <a href="https://x.com/reviceva" target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-purple-600/20 hover:bg-purple-600/40 transition-all text-xs font-semibold text-purple-300">
                            {t('section1.algom.action')} <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </motion.div>

                    </div>
                  </div>
                  )}
                </motion.section>

                {/* TALENT & TECH STACK */}
                <motion.section 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="mb-12"
                  id="track"
                >
                  {/* 27 Dec 2026 (Elena): employers see the Background line first; the full record stays behind Read more */}
                  <div className="flex items-center gap-3 mb-4">
                    <Zap className="w-6 h-6 text-blue-400" />
                    <h2 className="text-2xl font-bold pf-sec-h">{t('section2.title')}</h2>
                  </div>
                  <div className="pf-bgline mb-6 backdrop-blur-xl bg-blue-600/10 rounded-xl p-4 border border-blue-500/20">
                    <p className="text-sm text-blue-200 mb-2 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-blue-300" />
                      <strong>{t('section2.background.title')}</strong>
                    </p>
                    <p className="text-xs text-gray-300">
                      {t('section2.background.text')}
                    </p>
                  </div>
                  <details className="pf-fold">
                  <summary onClick={(e) => e.stopPropagation()} className="flex items-center gap-3 mb-6">
                    <span className="pf-fold-hint">{t('portfolioFilm.readMore')}</span>
                  </summary>


                  <div className="mb-6 backdrop-blur-xl bg-purple-600/10 rounded-xl p-4 border border-purple-500/20">
                    <p className="text-sm text-purple-200 mb-2 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-purple-300" />
                      <strong>{t('section2.timeline.title')}</strong> <span className="mx-2">—</span> {t('section2.timeline.subtitle')}
                    </p>
                    <p className="text-xs text-white font-semibold mb-1">{t('section2.timeline.keyStats')}</p>
                    <ul className="space-y-1 text-xs text-gray-300">
                      <li>• {t('section2.timeline.stat1')}</li>
                      <li>• {t('section2.timeline.stat2')}</li>
                    </ul>
                  </div>

                  <div className="mt-6 backdrop-blur-xl bg-purple-600/10 rounded-xl p-4 border border-purple-500/20">
                    <p className="text-sm text-purple-200 mb-2 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-amber-400" />
                      <strong>{t('section2.vibeAdvantage.title')}</strong>
                    </p>
                    <p className="text-xs text-gray-300 mb-3">
                      {t('section2.vibeAdvantage.desc')}
                    </p>
                    {/* 27 Dec 2026 (Elena): unproven cost numbers hidden; texts kept in locales (vibeAdvantage.traditional*, vibeCost, result) */}
                    {false && (<><div className="grid grid-cols-2 gap-4 mt-3 text-xs">
                      <div>
                        <p className="text-gray-400">{t('section2.vibeAdvantage.traditional')}</p>
                        <p className="text-white">{t('section2.vibeAdvantage.traditionalCost')}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">{t('section2.vibeAdvantage.vibeCoding')}</p>
                        <p className="text-green-400">{t('section2.vibeAdvantage.vibeCost')}</p>
                      </div>
                    </div>
                    <p className="text-xs text-purple-300 mt-2">
                      {t('section2.vibeAdvantage.result')}
                    </p></>)}
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 }}
                      className="backdrop-blur-xl bg-white/[0.03] rounded-2xl p-6 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3),0_2px_8px_rgba(139,92,246,0.08)]"
                    >
                      <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <Cpu className="w-5 h-5 text-purple-400" /> {t('section2.techStack.title')}
                      </h3>
                      <div className="space-y-4">
                        {Object.entries(techStackByCategory).map(([category, techs]) => (
                          <div key={category}>
                            <p className="text-xs font-semibold text-purple-300 mb-2">{category}</p>
                            <div className="flex flex-wrap gap-2">
                              {techs.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-2 py-1 rounded-lg bg-purple-600/20 border border-purple-500/30 text-xs font-medium hover:bg-purple-600/40 hover:border-purple-400/50 hover:shadow-[0_0_12px_rgba(168,85,247,0.3)] transition-all duration-200 cursor-default"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 }}
                      className="backdrop-blur-xl bg-white/[0.03] rounded-2xl p-6 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3),0_2px_8px_rgba(139,92,246,0.08)]"
                    >
                      <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <Zap className="w-5 h-5 text-blue-400" /> {t('section2.coreVibes.title')}
                      </h3>
                      <ul className="space-y-2">
                        {coreStrengths.map((strength, idx) => (
                          <motion.li
                            key={strength}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.7 + idx * 0.05 }}
                            className="text-sm text-gray-300 flex items-start gap-2"
                          >
                            <span className="text-purple-400 mt-1">✦</span>
                            <span>{strength}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="pf-opento mt-6 backdrop-blur-xl bg-gradient-to-br from-green-600/30 via-emerald-600/20 to-teal-600/30 rounded-2xl p-8 border-2 border-green-400/60 shadow-[0_8px_32px_rgba(0,0,0,0.3),0_4px_16px_rgba(34,197,94,0.15)]"
                  >
                    <div className="text-center mb-6">
                      <p className="text-2xl font-black mb-1 flex items-center justify-center gap-2">
                        <Briefcase className="w-6 h-6 text-emerald-400" />
                        <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
                          {t('section2.openTo.title')}
                        </span>
                      </p>
                    </div>

                    <div className="space-y-6">
                      <div className="backdrop-blur-sm bg-blue-600/10 rounded-xl p-4 border border-blue-500/30">
                        <p className="text-sm font-bold text-purple-300 mb-3">{t('section2.openTo.aiRoles')}</p>
                        <div className="flex flex-wrap gap-2">
                          <span className="text-sm px-3 py-2 bg-blue-600/30 border border-blue-400/50 rounded-lg font-medium hover:bg-blue-600/40 transition-all">{t('section2.openTo.role1')}</span>
                          <span className="text-sm px-3 py-2 bg-blue-600/30 border border-blue-400/50 rounded-lg font-medium hover:bg-blue-600/40 transition-all">{t('section2.openTo.role2')}</span>
                          <span className="text-sm px-3 py-2 bg-blue-600/30 border border-blue-400/50 rounded-lg font-medium hover:bg-blue-600/40 transition-all">{t('section2.openTo.role3')}</span>
                          <span className="text-sm px-3 py-2 bg-blue-600/30 border border-blue-400/50 rounded-lg font-medium hover:bg-blue-600/40 transition-all">{t('section2.openTo.role4')}</span>
                          <span className="text-sm px-3 py-2 bg-blue-600/30 border border-blue-400/50 rounded-lg font-medium hover:bg-blue-600/40 transition-all">{t('section2.openTo.role5')}</span>
                          <span className="text-sm px-3 py-2 bg-blue-600/30 border border-blue-400/50 rounded-lg font-medium hover:bg-blue-600/40 transition-all">{t('section2.openTo.role6')}</span>
                          <span className="text-sm px-3 py-2 bg-blue-600/30 border border-blue-400/50 rounded-lg font-medium hover:bg-blue-600/40 transition-all">{t('section2.openTo.role7')}</span>
                          <span className="text-sm px-3 py-2 bg-blue-600/30 border border-blue-400/50 rounded-lg font-medium hover:bg-blue-600/40 transition-all">{t('section2.openTo.role8')}</span>
                          {/* 27 Dec 2026 (Elena): role9 + role10 (engineer titles) hidden; texts kept in locales */}{false && <span className="text-sm px-3 py-2 bg-blue-600/30 border border-blue-400/50 rounded-lg font-medium hover:bg-blue-600/40 transition-all">{t('section2.openTo.role9')}</span>}
                          {false && <span className="text-sm px-3 py-2 bg-blue-600/30 border border-blue-400/50 rounded-lg font-medium hover:bg-blue-600/40 transition-all">{t('section2.openTo.role10')}</span>}
                        </div>
                      </div>

                      <div className="backdrop-blur-sm bg-gradient-to-br from-green-600/20 to-emerald-600/20 rounded-xl p-5 border-2 border-green-400/50">
                        <p className="text-base font-bold text-green-300 mb-4 flex items-center gap-2">
                          <Gem className="w-5 h-5 text-emerald-400" />
                          {t('section2.openTo.hybrid.title')}
                        </p>
                        <ul className="text-sm text-gray-200 space-y-3">
                          <li className="flex items-start gap-2">
                            <span className="text-green-400 text-sm leading-5">✦</span>
                            <span
                              className="relative group/link"
                            >
                              <span className="relative">
                                {t('section2.openTo.hybrid.item1')}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-green-400 to-blue-400 group-hover/link:w-full transition-all duration-300" />
                              </span>
                              {/* 27 Dec 2026 (Elena): deck lives on the back side (vision page); this badge hidden */}{false && (<span className="inline-flex items-center gap-1 ml-2 px-2 py-0.5 bg-gradient-to-r from-green-600 to-blue-600 rounded text-xs font-bold text-white opacity-0 group-hover/link:opacity-100 transition-opacity">
                                {t('section2.openTo.hybrid.item1Button')}{' '}
                                <span className="group-hover/link:translate-x-0.5 transition-transform">→</span>
                              </span>)}
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-green-400 text-sm leading-5">✦</span>
                            <span>{t('section2.openTo.hybrid.item2')}</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-green-400 text-sm leading-5">✦</span>
                            <span>{t('section2.openTo.hybrid.item3')}</span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    {/* Was a dead sentence ('Ready to build together.') in the strongest slot on
                        the hiring section — it asked for nothing. Now the CTA out of it: the
                        resume, which is what a hiring reader wants next. */}
                    {/* Two CTAs, deliberately different weights. The resume is what a
                        hiring reader asks for; the wiki is what convinces them — real
                        production failures, named and worked through. Secondary styling
                        so it reads as evidence offered, not as a competing ask. */}
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <motion.a
                        href={resumeHref}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 text-base sm:text-lg font-bold tracking-tight shadow-lg shadow-emerald-500/30 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 whitespace-nowrap"
                      >
                        <FileText className="w-5 h-5 shrink-0" />
                        {t('section2.openTo.closing')}
                        <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
                      </motion.a>
                      <motion.a
                        href="/ai-ops-wiki.html"
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl border border-emerald-400/60 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-200 text-base sm:text-lg font-bold tracking-tight transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 whitespace-nowrap"
                      >
                        <BookOpen className="w-5 h-5 shrink-0" />
                        {t('section2.openTo.wiki')}
                        <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
                      </motion.a>
                    </div>
                  </motion.div>
                  </details>
                </motion.section>

                {/* 25 Dec 2026 (Elena): closing film card from the approved v2 design. */}
                <div className="mb-12">
                  <FilmSheet film="baru" tall className="fs-row">
                    <span className="fs-pill"><i />{t('portfolioFilm.closePill')}</span>
                    <h2 className="fs-h fs-big">{t('portfolioFilm.closeTitle')}</h2>
                    <p className="fs-sub">{t('portfolioFilm.closeSub')}</p>
                    <ul className="fs-list">
                      <li><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg><span>{t('portfolioFilm.closeB1')}</span></li>
                      <li><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span>{t('portfolioFilm.closeB2')}</span></li>
                    </ul>
                    <a className="fs-btn fs-b1" href="#contact" onClick={(e) => e.stopPropagation()}>{t('portfolioFilm.closeCta')}</a>
                  </FilmSheet>
                </div>

                {/* Contact */}
                <motion.section 
                  id="contact"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="pf-contact backdrop-blur-xl bg-white/[0.03] rounded-2xl p-8 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3),0_2px_8px_rgba(139,92,246,0.08)] text-center"
                >
                  <h2 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2">
                    <Flame className="w-6 h-6 text-orange-400" />
                    {t('contact.title')}
                  </h2>
                  <p className="pf-ct-intro pf-ct-i1 text-gray-300 mb-3">
                    <strong>{t('contact.forTeams')}</strong> {t('contact.forTeamsDesc')} {/* 28 Dec 2026 (Elena): approved price line */}<span className="pf-price">{t('contact.forTeamsPrice')}</span>
                  </p>
                  {/* 27 Dec 2026 (Elena): investors line hidden from the portfolio; texts kept in locales (contact.forInvestors*) */}
                  {false && (<p className="pf-ct-intro pf-ct-i2 text-gray-300 mb-3">
                    <strong>{t('contact.forInvestors')}</strong> {t('contact.forInvestorsDescPre')}<a href="https://aideazz.xyz" target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="text-purple-400 hover:text-purple-300 transition-colors font-medium underline underline-offset-2">{t('contact.forInvestorsLink')}</a>{t('contact.forInvestorsDescPost')}{' '}
                    <a href="https://aideazz.xyz/pitch.html" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-purple-400 hover:text-purple-300 transition-colors text-sm font-medium">
                      {t('section2.openTo.investment.button')} <span className="text-xs">→</span>
                    </a>
                  </p>)}
                  <p className="pf-ct-intro pf-ct-i3 text-gray-300 mb-6">
                    {t('contact.location').replace(/[\u{1F1E6}-\u{1F1FF}]/gu, '').replace(/\s+/g, ' ').trim()}
                  </p>

                  <div className="pf-ct-social flex flex-wrap justify-center gap-4">
                    <motion.a 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href="https://x.com/reviceva" 
                      target="_blank" 
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 transition-all border border-white/20"
                    >
                      <Twitter className="w-4 h-4" /> {t('contact.twitter')}
                    </motion.a>
                    <motion.a 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href="https://github.com/ElenaRevicheva" 
                      target="_blank" 
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 transition-all border border-white/20"
                    >
                      <Github className="w-4 h-4" /> {t('contact.github')}
                    </motion.a>
                    <motion.a 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href="https://www.linkedin.com/in/elenarevicheva/" 
                      target="_blank" 
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 transition-all border border-white/20"
                    >
                      <Linkedin className="w-4 h-4" /> {t('contact.linkedin')}
                    </motion.a>
                    <motion.a 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href="mailto:aipa@aideazz.xyz"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all font-semibold shadow-lg"
                    >
                      <Mail className="w-4 h-4" /> {t('contact.email')}
                    </motion.a>
                    <motion.a 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href="https://wa.me/50761666716" 
                      target="_blank" 
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-green-600 hover:bg-green-500 transition-all border border-green-400 shadow-lg shadow-green-500/50 font-semibold"
                    >
                      {t('contact.whatsapp')}
                    </motion.a>
                  </div>

                  {/* 28 Dec 2026 (Elena): lighthouse film fills the empty space beside the form */}
                  <FilmSheet film="lighthouse" className="fs-filmonly pf-ct-film"><span /></FilmSheet>

                  {/* Phase 3: same inquiry + reCAPTCHA as homepage → Oracle business_leads (see CTO AIPA inquiry-proxy) */}
                  <div
                    className="pf-ct-form mb-10 max-w-xl mx-auto text-left"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <p className="pf-ct-biz"><strong>{t('contact.forBusinesses')}</strong> {/* 28 Dec 2026 (Elena): approved price line */}<span className="pf-price">{t('contact.forBusinessesPrice')}</span></p>
                    <InquiryForm
                      id={PORTFOLIO_INQUIRY_ANCHOR}
                      className="max-w-xl mx-auto text-left relative z-20 pointer-events-auto rounded-2xl border border-purple-500/25 bg-white/[0.04] p-6 sm:p-8 scroll-mt-24"
                    />
                  </div>

                  {/* 28 Dec 2026: credit for the real photo behind the lighthouse film (licence requires it) */}
                  <p className="pf-credits pf-ct-credit text-[11px] text-gray-500 leading-relaxed" onClick={(e) => e.stopPropagation()}>Lighthouse photo by <a className="underline" href="https://commons.wikimedia.org/wiki/File:Lighthouse_Panama_Kanal.jpg" target="_blank" rel="noreferrer">Aah-Yeah</a> (CC BY 2.0), relit to dusk and animated</p>

                  {/* Newsletter — double opt-in into Oracle newsletter_subscribers, separate from the lead path */}
                  <div
                    className="pf-ct-news mb-10 max-w-xl mx-auto text-left"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <NewsletterSignup
                      id={PORTFOLIO_NEWSLETTER_ANCHOR}
                      source="portfolio"
                      className="max-w-xl mx-auto text-left relative z-20 pointer-events-auto rounded-2xl border border-emerald-500/25 bg-white/[0.04] p-6 sm:p-8 scroll-mt-24"
                    />
                  </div>
                  
                  

                  <p className="mt-6 text-sm text-purple-300 italic">
                    {t('contact.quote')}
                  </p>
                </motion.section>

                <footer className="pf-foot mt-12 text-center text-sm text-gray-500">
                  {/* 29 Dec 2026 (Elena): same footer as the SOP page; old text kept in footer.copyright */}
                  <div className="pf-foot-lab">{t('footer.lab29')}</div>
                  <div className="pf-foot-rights">{t('footer.rights29')}</div>
                </footer>

                <div className="mt-6 text-center">
                  <motion.p 
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ repeat: Infinity, duration: 3 }}
                    className="text-sm text-purple-400 flex items-center justify-center gap-2"
                  >
                    <ArrowRight className="w-3.5 h-3.5" /> {t('footer.flipPrompt')}
                  </motion.p>
                </div>
              </div>
            </div>

            {/* BACK SIDE */}
            <div 
              data-face="back"
              className="absolute top-0 left-0 w-full"
              style={{ 
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)'
              }}
            >
              <div className="py-12">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isFlipped ? 1 : 0 }}
                  transition={{ delay: 0.4 }}
                  className="backdrop-blur-xl bg-white/[0.03] rounded-2xl p-5 sm:p-8 lg:p-12 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3),0_2px_8px_rgba(139,92,246,0.08)] pf-back-card max-w-3xl lg:max-w-5xl mx-auto"
                >
                  <div className="pf-back-hero grid lg:grid-cols-[auto,1fr,auto] lg:items-center gap-6 lg:gap-14 text-center lg:text-left mb-10">
                    <motion.div 
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                      className="pf-back-photo w-40 h-[205px] sm:w-52 sm:h-[266px] lg:w-64 lg:h-[328px] mx-auto lg:mx-0 rounded-3xl overflow-hidden"
                    >
                      <img 
                        src="/elena-photo-back-2026-soft2.jpg" 
                        alt="Elena Revicheva"
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    <div>
                    <h1 className="pf-name text-4xl lg:text-6xl font-bold mb-3">{t('cardBack.name')}</h1>
                    <p className="text-purple-300 text-lg lg:text-xl mb-3">{t('cardBack.founder')}</p>
                    <p className="text-gray-400 text-base">
                      {t('cardBack.subtitle')}
                    </p>
                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-1 mt-4 text-base text-gray-400">
                      <span className="inline-flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {t('cardBack.location')}</span>
                      <span className="inline-flex items-center gap-1.5"><Languages className="w-3.5 h-3.5" /> {t('cardBack.languages').replace(/[\u{1F1E6}-\u{1F1FF}]/gu, '').replace(/\s+/g, ' ').trim()}</span>
                    </div>
                    {/* 26 Dec 2026 (Elena): her approved goal, fills the space beside the photo */}
                    <div className="pf-goal pf-goal-hero"><div className="pf-goal-k">{t('cardBack.goals.g1k')}</div><p>{t('cardBack.goals.g1')}</p></div>
                    </div>
                    <div ref={statsRef} className="pf-stats pf-stats-side grid grid-cols-3 gap-3 sm:gap-6 lg:mb-0">
                      <div className="pf-stat text-center p-3 sm:p-4 rounded-xl bg-white/5 border border-white/10 shadow-lg shadow-purple-500/5">
                        <div className="pf-stat-n text-2xl sm:text-3xl font-bold text-purple-400 mb-1">{agentCount}</div>
                        <div className="text-[10px] sm:text-xs text-gray-400 leading-tight">{t('cardBack.stat1')}</div>
                      </div>
                      <div className="pf-stat text-center p-3 sm:p-4 rounded-xl bg-white/5 border border-white/10 shadow-lg shadow-blue-500/5">
                        <div className="pf-stat-n text-2xl sm:text-3xl font-bold text-blue-400 mb-1">{monthCount}</div>
                        <div className="text-[10px] sm:text-xs text-gray-400 leading-tight">{t('cardBack.stat2')}</div>
                      </div>
                      <div className="pf-stat text-center p-3 sm:p-4 rounded-xl bg-white/5 border border-white/10 shadow-lg shadow-pink-500/5">
                        <div className="pf-stat-n text-2xl sm:text-3xl font-bold text-pink-400 mb-1">OCI</div>
                        <div className="text-[10px] sm:text-xs text-gray-400 leading-tight">{t('cardBack.stat3')}</div>
                      </div>
                    </div>
                  </div>

                  {/* WHAT I BUILD (card back) — the inquiry form lives on the front face,
                      so flip back first, then scroll once the rotation has settled. */}
                  <div className="mb-8">
                    <WhatIBuildBlock
                      onCta={() => {
                        setIsFlipped(false);
                        // The front face enters with staggered animations, so the document keeps
                        // growing after the flip: a single scroll computes its target against a
                        // half-rendered page and lands short. Re-issue it as the layout settles.
                        const scrollToForm = (tries = 0) => {
                          const el = document.getElementById(PORTFOLIO_INQUIRY_ANCHOR);
                          if (!el) return;
                          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          if (tries < 2) window.setTimeout(() => scrollToForm(tries + 1), 500);
                        };
                        window.setTimeout(() => scrollToForm(), 800);
                      }}
                    />
                  </div>


                  {/* 26 Dec 2026 (Elena): film paired with this block, same film card as the front. */}
                  <div className="pf-pair pf-pair-rev pf-pair-has-aside pf-aside-left">
                    <FilmSheet film="amador" className="fs-filmonly pf-pair-film pf-film-amador"><span /></FilmSheet>
                    <div className="pf-pair-body">
                    {/* 26 Dec 2026 (Elena): approved goals */}
                    <div className="pf-goal"><div className="pf-goal-k">{t('cardBack.goals.g6k')}</div><p>{t('cardBack.goals.g6')}</p></div>
                    </div>
                    <div className="pf-pair-aside">{/* 26 Dec 2026 (Elena): Writing moved under the film */}
                  <div className="mb-8" onClick={(e) => e.stopPropagation()}>
                    <div className="rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-950/50 via-slate-900/70 to-slate-950/80 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center gap-6 shadow-[0_12px_40px_rgba(88,28,135,0.15)]">
                      <div className="flex gap-4 flex-1 min-w-0">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600/40 to-pink-600/30 border border-white/10">
                          <FileText className="w-6 h-6 text-purple-200" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs uppercase tracking-[0.2em] text-purple-300/90 font-semibold mb-2">
                            {t("writing.badge")}
                          </p>
                          <p className="text-lg sm:text-xl font-semibold text-white leading-snug">
                            {t("writing.title")}
                          </p>
                          <p className="text-sm text-gray-300 mt-2 max-w-2xl leading-relaxed">
                            {t("writing.desc")}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col gap-3 shrink-0">{/* 28 Dec 2026 (Elena): Podcast sits with Read articles */}
                      <Link
                        to="/blog"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-sm font-semibold text-white whitespace-nowrap shadow-lg shadow-purple-900/40 transition-all shrink-0"
                      >
                        {t("writing.cta")}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <a
                        href="https://podcast.aideazz.xyz"
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-sm font-semibold text-white whitespace-nowrap transition-all shrink-0"
                      >
                        <Headphones className="w-4 h-4 shrink-0" />
                        Podcast
                        <ExternalLink className="w-4 h-4 shrink-0" />
                      </a>
                      </div>
                    </div>
                  </div>
                    </div>
                  </div>

                  {/* 28 Dec 2026 (Elena): the lone Podcast row moved into the Articles card; this row hidden, change false to true to show */}
                  {false && (<div className="mb-8 flex justify-center gap-3 flex-wrap">
                    {/* 27 Dec 2026 (Elena): deck moved into the vision section below; this copy hidden */}
                    {false && (<a
                      href="/pitch.html"
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-500 hover:to-blue-500 text-sm font-semibold text-white shadow-lg shadow-green-900/30 border border-green-500/30 transition-all"
                    >
                      <FileText className="w-4 h-4 shrink-0" />
                      {t('section2.openTo.hybrid.item1Button')}
                      <ExternalLink className="w-4 h-4 shrink-0" />
                    </a>)}
                    <a
                      href="https://podcast.aideazz.xyz"
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-sm font-semibold text-white shadow-lg shadow-purple-900/30 border border-purple-500/30 transition-all"
                    >
                      <Headphones className="w-4 h-4 shrink-0" />
                      Podcast
                      <ExternalLink className="w-4 h-4 shrink-0" />
                    </a>
                  </div>)}

                  {/* 26 Dec 2026 (Elena): film paired with this block, same film card as the front. */}
                  <div className="pf-pair">
                    <FilmSheet film="bridge" className="fs-filmonly pf-pair-film"><span /></FilmSheet>
                    <div className="pf-pair-body">
                  <div className="mb-8 text-center pf-ship-h">
                    <p className="text-gray-300 leading-relaxed max-w-2xl mx-auto">
                      {t('cardBack.desc')}
                    </p>
                  </div>
                    {/* 26 Dec 2026 (Elena): approved goals */}
                    <div className="pf-goal"><div className="pf-goal-k">{t('cardBack.goals.g3k')}</div><p>{t('cardBack.goals.g3')}</p></div>
                    </div>
                  </div>

                  {/* 26 Dec 2026 (Elena): film paired with this block, same film card as the front. */}
                  <div className="pf-pair pf-pair-rev pf-pair-has-aside pf-aside-top">
                    <FilmSheet film="flamenco" className="fs-filmonly pf-pair-film"><span /></FilmSheet>
                    <div className="pf-pair-body">
                    {/* 27 Dec 2026 (Elena): honesty story beside the boats film */}<div className="pf-goal"><div className="pf-goal-k">{t('cardBack.goals.g5k')}</div><p>{t('cardBack.goals.g5')}</p></div>
                  {/* VISION SECTION — labelled as the long game on purpose: without the frame it
                      reads as a live startup pitch, and a client or hiring manager concludes she's
                      busy building her own thing. The vision stays; the framing protects the ask. */}
                  <div className="mb-8 backdrop-blur-xl bg-gradient-to-br from-purple-600/10 via-pink-600/10 to-blue-600/10 rounded-xl p-6 border border-white/10">
                    <div className="mb-5">
                      <p className="text-center text-[10px] sm:text-xs font-semibold text-purple-300/80 uppercase tracking-[0.2em] mb-2">
                        {t('section3.visionBadge')}
                      </p>
                      <h3 className="text-xl font-bold mb-2 text-center">
                        <a
                          href="https://aideazz.xyz/"
                          target="_blank" 
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent hover:from-purple-200 hover:to-pink-200 transition-all"
                        >
                          {t('section3.mainTitle')}
                        </a>
                      </h3>
                      <p className="text-center text-xs text-gray-400 italic leading-relaxed max-w-2xl mx-auto mb-3">
                        {t('section3.todayNote')}
                      </p>
                      <p className="text-gray-300 text-sm leading-relaxed mb-2">
                        <Trans
                          i18nKey="section3.missionLead"
                          components={{
                            aideazz: (
                              <a
                                href="https://aideazz.xyz/"
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="text-purple-300 hover:text-purple-200 underline underline-offset-2 transition-colors"
                              />
                            ),
                            isd: (
                              <a
                                href="https://www.isdistrict.com/"
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="text-purple-300 hover:text-purple-200 underline underline-offset-2 transition-colors"
                              />
                            ),
                          }}
                        />
                      </p>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {t('section3.desc2')}
                      </p>
                      {/* 30 Dec 2026 (Elena approved): "Underneath" paragraph */}
                      <p className="text-gray-300 text-sm leading-relaxed mt-2">
                        {t('section3.desc3')}
                      </p>
                    </div>

                    <div className="mb-5">
                      <p className="text-gray-300 text-sm leading-relaxed">
                        <Lightbulb className="w-4 h-4 text-purple-300 inline flex-shrink-0" /> {t('section3.vision')}
                      </p>
                    </div>

                    {/* 30 Dec 2026 (Elena): Roadmap moved to the right column, under the deck button */}

                    {/* 27 Dec 2026 (Elena): her startup matters; the deck stays visible here, with a clear "not fundraising now" line */}
                    {/* 28 Dec 2026 (Elena): deck button moved under "Why I built first"; this row hidden, change false to true to show */}
                    {false && (<div className="pf-deck pt-5 mt-5 flex flex-wrap justify-center gap-3">
                      {/* 27 Dec 2026 (Elena): no sentence, button only; deckNote kept in locales */}{false && <p className="text-sm text-gray-300 mb-3 max-w-2xl mx-auto">{t('section3.deckNote')}</p>}
                      <a
                        href="/pitch.html"
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-sm font-semibold text-white transition-all"
                      >
                        <FileText className="w-4 h-4 shrink-0" />
                        {t('section3.deckButton')}
                        <ExternalLink className="w-4 h-4 shrink-0" />
                      </a>
                      {/* 27 Dec 2026 (Elena): the AIdeazz MVP link returned, next to the deck. 28 Dec: moved into the deck itself; this copy hidden, change false to true to show */}
                      {false && (<a
                        href="https://aideazz.xyz/"
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-sm font-semibold text-white transition-all"
                      >
                        <Globe className="w-4 h-4 shrink-0" />
                        {t('contact.forInvestorsLink')}
                        <ExternalLink className="w-4 h-4 shrink-0" />
                      </a>)}
                    </div>)}

                    {/* Web3 Section: hidden 26 Dec 2026 (Elena: not promoted on the portfolio); kept, change false to true to show */}
                    {false && (<div className="pt-5 border-t border-white/10">
                      <div className="bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-lg p-4 border border-purple-500/30">
                        <div className="flex items-center gap-2 mb-2">
                          <Globe className="w-5 h-5 text-purple-300" />
                          <p className="text-xs sm:text-sm text-purple-300 font-semibold">{t('section3.web3.title')}</p>
                        </div>
                        <p className="text-[10px] sm:text-xs text-gray-300 mb-3 leading-relaxed">
                          {t('section3.web3.desc')}
                        </p>
                        <div className="flex flex-wrap gap-1 sm:gap-2">
                          <span className="text-[8px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 bg-purple-600/20 border border-purple-500/30 rounded-full text-purple-300 whitespace-nowrap">
                            {t('section3.web3.badge1')}
                          </span>
                          <span className="text-[8px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 bg-blue-600/20 border border-blue-500/30 rounded-full text-blue-300 whitespace-nowrap">
                            {t('section3.web3.badge2')}
                          </span>
                          <span className="text-[8px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 bg-pink-600/20 border border-pink-500/30 rounded-full text-pink-300 whitespace-nowrap">
                            {t('section3.web3.badge3')}
                          </span>
                          <span className="text-[8px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 bg-green-600/20 border border-green-500/30 rounded-full text-green-300 whitespace-nowrap">
                            {t('section3.web3.badge4')}
                          </span>
                        </div>
                      </div>
                    </div>)}
                  </div>
                    </div>
                    <div className="pf-pair-aside">{/* 27 Dec 2026 (Elena): g4 shown again in her own words ("Why I built first") */}<div className="pf-goal"><div className="pf-goal-k">{t('cardBack.goals.g4k')}</div><p>{t('cardBack.goals.g4')}</p>{/* 28 Dec 2026 (Elena): g4b merged into g4, key kept */}</div>{/* 28 Dec 2026 (Elena): deck button sits under "Why I built first" */}<div className="pf-deck mt-6"><a href="/pitch.html" target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-sm font-semibold text-white transition-all"><FileText className="w-4 h-4 shrink-0" />{t('section3.deckButton')}<ExternalLink className="w-4 h-4 shrink-0" /></a></div>
{/* 30 Dec 2026 (Elena): Roadmap hidden, not deleted; change false to true to show */}{false && (<div className="pf-road">
                    <div>
                      <p className="text-xs text-pink-300 mb-2 flex items-center gap-1.5"><Compass className="w-3.5 h-3.5" /> {t('section3.nextSteps.title')}</p>
                      <ul className="space-y-2 text-xs text-gray-300">
                        {/* 30 Dec 2026 (Elena approved): AI Growth Operator first */}
                        <li className="flex items-start gap-2">
                          <span className="text-pink-400">•</span>
                          <span>{(() => { const v = t('section3.nextSteps.step0'); const i = v.indexOf(':'); return i > 0 ? <><b className="font-semibold">{v.slice(0, i)}</b>{v.slice(i)}</> : v; })()}</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-pink-400">•</span>
                          <span>
                            {/* 26 Dec 2026 (Elena approved): ALGOM dropped, EspaLuz link kept */}
                            {t('section3.nextSteps.step1Pre')}{' '}
                            <a 
                              href="https://wa.me/50766623757" 
                              target="_blank" 
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="text-purple-300 hover:text-purple-200 underline underline-offset-2 transition-colors"
                            >
                              <b className="font-semibold">EspaLuz</b>
                            </a>
                            {t('section3.nextSteps.step1Post')}
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-pink-400">•</span>
                          <span>{(() => { const v = t('section3.nextSteps.step2'); const i = v.indexOf(':'); return i > 0 ? <><b className="font-semibold">{v.slice(0, i)}</b>{v.slice(i)}</> : v; })()}</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-pink-400">•</span>
                          <span>{(() => { const v = t('section3.nextSteps.step3'); const i = v.indexOf(':'); return i > 0 ? <><b className="font-semibold">{v.slice(0, i)}</b>{v.slice(i)}</> : v; })()}</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-pink-400">•</span>
                          <span>{(() => { const v = t('section3.nextSteps.step4'); const i = v.indexOf(':'); return i > 0 ? <><b className="font-semibold">{v.slice(0, i)}</b>{v.slice(i)}</> : v; })()}</span>
                        </li>
                      </ul>
                    </div>
</div>)}</div>
                  </div>

                  {/* 26 Dec 2026 (Elena): film paired with this block, same film card as the front. */}
                  <div className="pf-pair pf-pair-btns">
                    <FilmSheet film="coffee" className="fs-filmonly pf-pair-film"><span /></FilmSheet>
                    <div className="pf-pair-body">
                    {/* 26 Dec 2026 (Elena): approved goals */}
                    <div className="pf-goal"><div className="pf-goal-k">{t('cardBack.goals.g2k')}</div><p>{t('cardBack.goals.g2')}</p></div><div className="pf-goal"><div className="pf-goal-k">{t('cardBack.goals.g7k')}</div><p>{t('cardBack.goals.g7')}</p></div>
                    </div>
                    {/* 29 Dec 2026 (Elena): the four buttons moved under the coffee film */}
                    <div className="pf-pair-aside pf-coffee-btns">
                  <div className="flex flex-wrap justify-center gap-3 pf-coffee-row">
                    <a
                      href="https://t.me/elenarevicheva"
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-blue-500 hover:bg-blue-400 transition-all border border-blue-400 shadow-lg shadow-blue-500/50"
                    >
                      <MessageCircle className="w-4 h-4" /> {t('cardBack.telegram')}
                    </a>
                    <a 
                      href="https://x.com/reviceva" 
                      target="_blank" 
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 transition-all border border-white/20"
                    >
                      <Twitter className="w-4 h-4" /> {t('cardBack.twitter')}
                    </a>
                    <a 
                      href="https://aideazz.xyz/"
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 transition-all border border-white/20"
                    >
                      <Globe className="w-4 h-4" /> {t('header.websiteButton')}
                    </a>
                    <a
                      href="https://calendly.com/elena_revicheva/coffee-chat"
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all font-semibold shadow-lg"
                    >
                      <Coffee className="w-4 h-4" /> {t('cardBack.coffeeChat')}
                    </a>
                  </div>
                    </div>
                  </div>

                  <div className="mt-8 text-center">
                    <p className="text-sm text-purple-300 italic">
                      {t('cardBack.quote')}
                    </p>
                  </div>

                  <div className="mt-8 text-center">
                    <motion.p 
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ repeat: Infinity, duration: 3 }}
                      className="text-sm text-purple-400 flex items-center justify-center gap-2"
                    >
                      <ArrowRight className="w-3.5 h-3.5" /> {t('cardBack.flipText')}
                    </motion.p>
                  </div>
                  {/* Photo credits for the real photos behind the back-side films (licences require them). */}
                  <p className="pf-credits mt-6 text-center text-[11px] text-gray-500 leading-relaxed" onClick={(e) => e.stopPropagation()}>
                    Photos: Amador Causeway by <a className="underline" href="https://commons.wikimedia.org/wiki/File:Isla_Naos_e_Isla_Perico.jpg" target="_blank" rel="noreferrer">Ayaita</a> (CC BY 3.0) · Flamenco Marina by <a className="underline" href="https://commons.wikimedia.org/wiki/File:Panama_City_-_Flamenco_Marina.jpg" target="_blank" rel="noreferrer">Thomas Liptak</a> (CC BY-SA 4.0) · both relit to dusk and animated
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
