/**
 * "How my AI lab runs" — a living left-to-right flow (26 Dec 2026, Elena approved the words).
 * Same shape as the Team view on /ops: agents hand over -> one shared board -> work reaches Elena.
 * The moving pulses only show the DIRECTION work flows; no counts are drawn, so nothing claims a number.
 * Every box is true in production. Shown from 900px up; phones keep the stacked cards in BusinessCard.
 */
import React from "react";

type Props = { isSpanish: boolean };

const BOX = { fill: "#fffdf8", stroke: "rgba(60,45,25,.16)" };

function Box({ x, y, w, h, title, sub, hub, accent, top }: { x: number; y: number; w: number; h: number; title: string; sub?: string; hub?: boolean; accent?: boolean; top?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14}
        fill={hub ? "#f1ebfa" : accent ? "#fbf1dc" : BOX.fill}
        stroke={hub ? "rgba(90,58,168,.35)" : accent ? "rgba(168,106,12,.30)" : BOX.stroke} strokeWidth={1.2} />
      <text x={x + 16} y={y + (sub || top ? 27 : h / 2 + 5)} className={hub ? "lf-t lf-hub" : "lf-t"}>{title}</text>
      {sub && <text x={x + 16} y={y + 47} className="lf-s">{sub}</text>}
    </g>
  );
}

function Flow({ id, d, dur, delay = 0, n = 2 }: { id: string; d: string; dur: number; delay?: number; n?: number }) {
  return (
    <g>
      <path id={id} d={d} className="lf-line" />
      <path d={d} className="lf-dash" />
      {Array.from({ length: n }).map((_, i) => (
        <circle key={i} r={3.6} className="lf-dot">
          <animateMotion dur={`${dur}s`} begin={`${delay + (i * dur) / n}s`} repeatCount="indefinite" rotate="auto">
            <mpath href={`#${id}`} />
          </animateMotion>
        </circle>
      ))}
    </g>
  );
}

export default function LabFlow({ isSpanish: es }: Props) {
  const agents = [
    { t: "VibeJobHunter", s: es ? "encuentra empleos" : "finds jobs" },
    { t: "CTO AIPA", s: es ? "leads y consultas del sitio" : "leads and site inquiries" },
    { t: "Atlas", s: es ? "8 leads de clientes cada lunes" : "8 client leads every Monday" },
    { t: "EspaLuz", s: es ? "atiende a familias" : "serves families" },
  ];
  const ay = [52, 132, 212, 292];
  const hub = { x: 430, y: 150, w: 270, h: 128 };
  return (
    <svg className="lf" viewBox="0 0 1120 600" role="img"
      aria-label={es ? "Flujo de trabajo de mis agentes de IA" : "How work flows between my AI agents"}>
      <text x={20} y={30} className="lf-col">{es ? "LOS AGENTES ENTREGAN" : "AGENTS HAND OVER"}</text>
      <text x={hub.x} y={30} className="lf-col">{es ? "UN TABLERO COMPARTIDO" : "ONE SHARED BOARD"}</text>
      <text x={850} y={30} className="lf-col">{es ? "EL TRABAJO ME LLEGA" : "WORK REACHES ME"}</text>

      {agents.map((a, i) => (
        <Flow key={a.t} id={`lf-a${i}`} dur={3.2 + i * 0.35} delay={i * 0.6}
          d={`M 262 ${ay[i] + 30} C 350 ${ay[i] + 30}, 350 ${hub.y + hub.h / 2}, ${hub.x - 4} ${hub.y + hub.h / 2}`} />
      ))}
      <Flow id="lf-k" dur={3} delay={0.4} d={`M ${hub.x + hub.w + 4} ${hub.y + 40} C 780 ${hub.y + 40}, 780 82, 846 82`} />
      <Flow id="lf-y" dur={2.4} delay={1.2} n={1} d="M 985 116 L 985 186" />
      <Flow id="lf-o" dur={2.4} delay={2} n={1} d="M 985 252 L 985 322" />

      {agents.map((a, i) => <Box key={a.t} x={20} y={ay[i]} w={240} h={60} title={a.t} sub={a.s} />)}
      <Box x={hub.x} y={hub.y} w={hub.w} h={hub.h} hub top title={es ? "HubSpot CRM, hoy" : "HubSpot CRM, today"} />
      <text x={hub.x + 16} y={hub.y + 56} className="lf-s">{es ? "Cada agente escribe sus deals aquí" : "Every agent writes its deals here"}</text>
      <text x={hub.x + 16} y={hub.y + 78} className="lf-s">{es ? "por API, y cada uno retoma desde" : "through the API, and each picks up"}</text>
      <text x={hub.x + 16} y={hub.y + 98} className="lf-s">{es ? "ahí el trabajo de los demás." : "the others' work from there."}</text>

      <Flow id="lf-c" dur={2.4} delay={0.8} n={1} d={`M ${hub.x + hub.w / 2} ${hub.y + hub.h + 4} L ${hub.x + hub.w / 2} 314`} />
      <rect x={hub.x} y={316} width={hub.w} height={60} rx={12} className="lf-own" />
      <text x={hub.x + 16} y={341} className="lf-t">{es ? "Mi propio CRM · etapa temprana" : "My own CRM · early stage"}</text>
      <text x={hub.x + 16} y={362} className="lf-s">{es ? "copia de HubSpot cada hora" : "copied from HubSpot every hour"}</text>

      <Box x={848} y={52} w={252} h={64} title={es ? "Kit de empleo o de cliente" : "Job or client kit"} sub={es ? "CV + carta · correo + video + PDF" : "CV + letter · email + video + PDF"} />
      <Box x={848} y={188} w={252} h={64} accent title={es ? "Mi aprobación" : "My one-tap approval"} sub={es ? "nada se envía sin mi sí" : "nothing goes out without my yes"} />
      <Box x={848} y={324} w={252} h={64} title="OpenClaw" sub={es ? "me entrena para la entrevista" : "coaches me for the interview"} />

      {/* builder lane */}
      <line x1={20} x2={1100} y1={420} y2={420} className="lf-sep" />
      <text x={20} y={450} className="lf-col">{es ? "AGENTES CONSTRUCTORES" : "BUILDER AGENTS"}</text>
      <Flow id="lf-b1" dur={3} d="M 262 500 C 340 500, 350 500, 426 500" />
      <Flow id="lf-b2" dur={3} delay={1.4} d="M 704 500 C 760 500, 790 500, 846 500" />
      <Box x={20} y={466} w={240} h={68} title="Claude Code" sub="Cursor Desktop · Cursor Cloud" />
      <Box x={hub.x} y={466} w={hub.w} h={68} hub title={es ? "Una memoria compartida" : "One shared memory"} sub={es ? "traspaso escrito y «pregunta primero»" : "written handover + \"ask first\" search"} />
      <Box x={848} y={458} w={252} h={84} accent top title={es ? "Antes de construir, revisa" : "Checks before building"} />
      <text x={864} y={510} className="lf-s">{es ? "17 de 41 consultas volvieron" : "17 of 41 checks in a two-week"}</text>
      <text x={864} y={528} className="lf-s">{es ? "a trabajo ya hecho" : "test sent it back to existing work"}</text>

      <rect x={20} y={560} width={1080} height={32} rx={10} className="lf-base" />
      <text x={560} y={581} textAnchor="middle" className="lf-s lf-bt">
        {es ? "Debajo de todo: una cascada de cinco proveedores de IA, primero los gratuitos"
            : "Underneath: every agent runs on a five-provider AI waterfall, free providers first"}
      </text>
    </svg>
  );
}
