"use client";
import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft, ChevronRight, Factory, Activity, Settings, Droplet,
  FlaskConical, Layers, ShieldCheck, Zap, Thermometer, Filter,
  BarChart3, GraduationCap, BookOpen, ArrowRight, Package, Beaker,
  Cpu, AlertCircle, TrendingUp, Microscope, Waves, Timer, Database,
  Sliders, HelpCircle, Gauge, Clock,
} from "lucide-react";

// ── Animation ────────────────────────────────────────────────────────────────
const EO = [0.22, 1, 0.36, 1] as [number,number,number,number];
const EI = [0.55, 0, 1, 0.45] as [number,number,number,number];

const slideAnim = {
  enter: (d: number) => ({ x: d > 0 ? "7%" : "-7%", opacity: 0, scale: 0.95 }),
  center: { x: 0, opacity: 1, scale: 1, transition: { duration: 0.5, ease: EO } },
  exit:  (d: number) => ({ x: d < 0 ? "7%" : "-7%", opacity: 0, scale: 0.97, transition: { duration: 0.3, ease: EI } }),
};

const stg = (s = 0.09, d = 0.1) => ({
  hidden: {},
  visible: { transition: { staggerChildren: s, delayChildren: d } },
});

const V = {
  fromBottom: { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EO } } },
  fromLeft:   { hidden: { opacity: 0, x: -32 }, visible: { opacity: 1, x: 0, transition: { duration: 0.55, ease: EO } } },
  fromRight:  { hidden: { opacity: 0, x: 32 }, visible: { opacity: 1, x: 0, transition: { duration: 0.55, ease: EO } } },
  fromTop:    { hidden: { opacity: 0, y: -24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EO } } },
  scale:      { hidden: { opacity: 0, scale: 0.82 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: EO } } },
  fade:       { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.6 } } },
};

const M = motion.div;

// ── Design Tokens ────────────────────────────────────────────────────────────
const C = { teal:"#00f5d4", cyan:"#22d3ee", blue:"#3b82f6", purple:"#a855f7", amber:"#f59e0b", red:"#f43f5e", bg:"#060914" } as const;

// ── Base Components ──────────────────────────────────────────────────────────
const NB = ({ text, c = C.teal }: { text: string; c?: string }) => (
  <span style={{ display:"inline-flex", alignItems:"center", padding:"2px 10px", borderRadius:999,
    background:`${c}12`, border:`1px solid ${c}35`, color:c,
    fontSize:"clamp(8px,0.65vw,10px)", fontWeight:800, letterSpacing:"0.14em",
    textTransform:"uppercase" as const, flexShrink:0 }}>{text}</span>
);

const IC = ({ icon, c=C.teal, sz=38 }: { icon:React.ReactNode; c?:string; sz?:number }) => (
  <div style={{ width:sz, height:sz, borderRadius:"50%", flexShrink:0,
    display:"flex", alignItems:"center", justifyContent:"center",
    background:`${c}14`, border:`1px solid ${c}35`, color:c, boxShadow:`0 0 16px ${c}22` }}>{icon}</div>
);

const GC = ({ children, c=C.teal, style={} }: { children:React.ReactNode; c?:string; style?:React.CSSProperties }) => (
  <div style={{ background:`${c}05`, border:`1px solid ${c}20`, borderRadius:14,
    backdropFilter:"blur(16px)", WebkitBackdropFilter:"blur(16px)", ...style }}>{children}</div>
);

const SBG = ({ c1=C.teal, c2=C.blue, grid=false, img }: { c1?:string; c2?:string; grid?:boolean; img?:string }) => (
  <>
    {img && (
      <div style={{ position:"absolute", inset:0, backgroundImage:`url(${img})`, backgroundSize:"cover", backgroundPosition:"center", opacity:0.18, mixBlendMode:"luminosity" }} />
    )}
    <div style={{ position:"absolute", inset:0, background:`radial-gradient(ellipse 55% 45% at -5% -5%,${c1}12 0%,transparent 55%),radial-gradient(ellipse 45% 40% at 108% 108%,${c2}10 0%,transparent 55%),radial-gradient(ellipse 30% 30% at 50% 50%,${c1}04 0%,transparent 70%),${img ? 'rgba(6,9,20,0.82)' : C.bg}` }} />
    <div style={{ position:"absolute", inset:0, opacity:0.22,
      backgroundImage: grid
        ? `linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px)`
        : `radial-gradient(circle,rgba(255,255,255,.1) 1px,transparent 1px)`,
      backgroundSize: grid ? "38px 38px" : "26px 26px" }} />
    <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:`linear-gradient(90deg,transparent,${c1}75,transparent)` }} />
    <div style={{ position:"absolute", bottom:0, left:0, right:0, height:1, background:`linear-gradient(90deg,transparent,${c1}25,transparent)` }} />
  </>
);

const SH = ({ sec,lbl,title,accent="",c=C.teal,desc="",badge="" }: {
  sec:string; lbl:string; title:string; accent?:string; c?:string; desc?:string; badge?:string;
}) => (
  <div>
    <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
      <div style={{ background:`${c}16`, border:`1px solid ${c}35`, borderRadius:5, padding:"1px 7px" }}>
        <span style={{ color:c, fontSize:"clamp(7px,.6vw,10px)", fontWeight:900, letterSpacing:"0.14em" }}>{sec}</span>
      </div>
      <span style={{ color:`${c}80`, fontSize:"clamp(9px,.7vw,11px)", fontWeight:700, letterSpacing:"0.15em", textTransform:"uppercase" as const }}>{lbl}</span>
      <div style={{ flex:1, height:1, background:`linear-gradient(90deg,${c}30,transparent)` }} />
      {badge && <NB text={badge} c={c} />}
    </div>
    <h2 style={{ fontFamily:"'Outfit',sans-serif", fontSize:"clamp(22px,3vw,48px)", fontWeight:900, color:"#fff", lineHeight:1.08, margin:0 }}>
      {title}{" "}
      {accent && <span style={{ background:`linear-gradient(135deg,${c},${c}bb)`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>{accent}</span>}
    </h2>
    {desc && <p style={{ color:"rgba(255,255,255,.48)", fontSize:"clamp(12px,1.05vw,16px)", lineHeight:1.55, marginTop:5, maxWidth:"72%", marginBottom:0 }}>{desc}</p>}
  </div>
);

// ── Layout Components ────────────────────────────────────────────────────────
interface CD { icon:React.ReactNode; title:string; desc:string; tag:string; detail:string; color:string; stat?:string; statLabel?:string; }

// 4-card (2×2) layout
const FCS = ({ c1=C.teal,c2=C.blue,sec,lbl,title,accent,introDesc,badge,cards,img }: {
  c1?:string; c2?:string; sec:string; lbl:string; title:string; accent?:string; introDesc?:string; badge?:string; cards:CD[]; img?:string;
}) => (
  <div style={{ position:"relative", width:"100%", height:"100%", overflow:"hidden" }}>
    <SBG c1={c1} c2={c2} img={img} />
    <M variants={stg(.12,.05)} initial="hidden" animate="visible"
      style={{ position:"relative", zIndex:10, display:"flex", flexDirection:"column", height:"100%", padding:"clamp(20px,2.2vw,38px)" }}>
      <M variants={V.fromTop} style={{ flexShrink:0, marginBottom:"clamp(10px,1vw,16px)" }}>
        <SH sec={sec} lbl={lbl} title={title} accent={accent} c={c1} desc={introDesc} badge={badge} />
      </M>
      <M variants={stg(.1,0)}
        style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"clamp(8px,.7vw,12px)", flex:1, minHeight:0 }}>
        {cards.map((card,i) => (
          <M key={card.title} variants={i%2===0?V.fromLeft:V.fromRight}
            whileHover={{ scale:1.025, y:-2, transition:{ duration:.2 } }} style={{ height:"100%" }}>
            <GC c={card.color} style={{ height:"100%", padding:"clamp(12px,1.1vw,18px)", display:"flex", flexDirection:"column", gap:"clamp(6px,.55vw,9px)" }}>
              <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:6 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10, minWidth:0 }}>
                  <IC icon={card.icon} c={card.color} sz={34} />
                  <div style={{ minWidth:0 }}>
                    <p style={{ color:"#fff", fontWeight:700, fontSize:"clamp(12px,1.05vw,16px)", lineHeight:1.25, margin:"0 0 3px" }}>{card.title}</p>
                    <NB text={card.tag} c={card.color} />
                  </div>
                </div>
                {card.stat && (
                  <div style={{ textAlign:"right", flexShrink:0, marginLeft:4 }}>
                    <p style={{ color:card.color, fontFamily:"'Outfit',sans-serif", fontWeight:900, fontSize:"clamp(12px,1.1vw,17px)", margin:0 }}>{card.stat}</p>
                    <p style={{ color:"rgba(255,255,255,.3)", fontSize:"clamp(7px,.6vw,9px)", margin:0 }}>{card.statLabel}</p>
                  </div>
                )}
              </div>
              <div style={{ height:1, background:`${card.color}18`, flexShrink:0 }} />
              <p style={{ color:"rgba(255,255,255,.6)", fontSize:"clamp(11px,1vw,15px)", lineHeight:1.58, margin:0, flex:1 }}>{card.desc}</p>
              <div style={{ marginTop:"auto", paddingTop:"clamp(5px,.5vw,8px)", borderTop:"1px solid rgba(255,255,255,.06)", flexShrink:0 }}>
                <p style={{ color:`${card.color}65`, fontSize:"clamp(9px,.78vw,12px)", fontStyle:"italic", margin:0 }}>{card.detail}</p>
              </div>
            </GC>
          </M>
        ))}
      </M>
    </M>
  </div>
);

// 3-column layout
const TCS = ({ c1=C.teal,c2=C.blue,sec,lbl,title,accent,badge,desc,bar,cards,img }: {
  c1?:string; c2?:string; sec:string; lbl:string; title:string; accent?:string;
  badge?:string; desc?:string; bar?:React.ReactNode; cards:CD[]; img?:string;
}) => (
  <div style={{ position:"relative", width:"100%", height:"100%", overflow:"hidden" }}>
    <SBG c1={c1} c2={c2} grid img={img} />
    <M variants={stg(.1,.05)} initial="hidden" animate="visible"
      style={{ position:"relative", zIndex:10, display:"flex", flexDirection:"column", height:"100%", padding:"clamp(20px,2.2vw,38px)" }}>
      <M variants={V.fromTop} style={{ flexShrink:0, marginBottom:"clamp(8px,.8vw,12px)" }}>
        <SH sec={sec} lbl={lbl} title={title} accent={accent} c={c1} desc={desc} badge={badge} />
      </M>
      {bar && <M variants={V.fromLeft} style={{ flexShrink:0, marginBottom:"clamp(8px,.8vw,12px)" }}>{bar}</M>}
      <M variants={stg(.1,0)}
        style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"clamp(8px,.7vw,12px)", flex:1, minHeight:0 }}>
        {cards.map((card) => (
          <M key={card.title} variants={V.fromBottom}
            whileHover={{ scale:1.03, y:-3, transition:{ duration:.2 } }} style={{ height:"100%" }}>
            <GC c={card.color} style={{ height:"100%", padding:"clamp(12px,1.1vw,18px)", display:"flex", flexDirection:"column" }}>
              <div style={{ display:"flex", alignItems:"flex-start", gap:10, marginBottom:"clamp(7px,.65vw,10px)", flexShrink:0 }}>
                <IC icon={card.icon} c={card.color} sz={32} />
                <div>
                  <p style={{ color:"#fff", fontWeight:700, fontSize:"clamp(11px,.98vw,15px)", lineHeight:1.25, margin:0 }}>{card.title}</p>
                  {card.stat && <span style={{ color:card.color, fontFamily:"'Outfit',sans-serif", fontWeight:900, fontSize:"clamp(13px,1.1vw,17px)" }}>{card.stat}</span>}
                </div>
              </div>
              <p style={{ color:"rgba(255,255,255,.57)", fontSize:"clamp(11px,.95vw,14px)", lineHeight:1.58, margin:0, flex:1 }}>{card.desc}</p>
              <div style={{ marginTop:"auto", paddingTop:"clamp(6px,.55vw,9px)", borderTop:"1px solid rgba(255,255,255,.07)", flexShrink:0 }}>
                <NB text={card.tag} c={card.color} />
                <p style={{ color:`${card.color}65`, fontSize:"clamp(8px,.72vw,11px)", fontStyle:"italic", margin:"4px 0 0" }}>{card.detail}</p>
              </div>
            </GC>
          </M>
        ))}
      </M>
    </M>
  </div>
);

// Concept bar helper
const CBar = ({ icon,formula,title,desc,c,extra }: { icon:React.ReactNode; formula:string; title:string; desc:string; c:string; extra?:React.ReactNode }) => (
  <GC c={c} style={{ padding:"clamp(9px,.9vw,14px)", display:"flex", alignItems:"center", gap:"clamp(10px,1vw,18px)" }}>
    <IC icon={icon} c={c} sz={34} />
    <div style={{ flexShrink:0 }}>
      <p style={{ color:"rgba(255,255,255,.5)", fontSize:"clamp(9px,.78vw,12px)", fontWeight:700, textTransform:"uppercase" as const, letterSpacing:".12em", margin:"0 0 2px" }}>{title}</p>
      <code style={{ color:c, fontSize:"clamp(14px,1.2vw,20px)", fontWeight:900 }} dangerouslySetInnerHTML={{ __html:formula }} />
    </div>
    <div style={{ width:1, height:36, background:"rgba(255,255,255,.08)", flexShrink:0 }} />
    {extra ?? <p style={{ color:"rgba(255,255,255,.45)", fontSize:"clamp(10px,.88vw,14px)", lineHeight:1.5, margin:0 }}>{desc}</p>}
  </GC>
);

// ── Slides ───────────────────────────────────────────────────────────────────

// Slide 1 — Capa
const Slide1 = () => {
  const members = ["Gabriel","Pietro","Ricardo","Washington"];
  const badges = [
    { icon:<Layers size={11}/>, lbl:"Batelada" },
    { icon:<Settings size={11}/>, lbl:"Automação" },
    { icon:<ShieldCheck size={11}/>, lbl:"GMP / ANVISA" },
    { icon:<Activity size={11}/>, lbl:"SCADA / CLP" },
  ];
  return (
    <div style={{ position:"relative", width:"100%", height:"100%", overflow:"hidden", display:"flex" }}>
      <SBG c1={C.teal} c2={C.purple} grid img="/images/cover.png" />
      {/* Left */}
      <M variants={stg(.1,.05)} initial="hidden" animate="visible"
        style={{ position:"relative", zIndex:10, flex:"0 0 60%", display:"flex", flexDirection:"column", justifyContent:"center", padding:"clamp(28px,3vw,52px)", overflow:"hidden" }}>
        <M variants={V.fromTop} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:"clamp(14px,1.6vw,24px)" }}>
          <div style={{ width:"clamp(20px,2vw,32px)", height:2, background:C.teal }} />
          <span style={{ color:C.teal, fontSize:"clamp(9px,.78vw,12px)", fontWeight:700, letterSpacing:"0.2em", textTransform:"uppercase" as const }}>
            Indústria Farmacêutica · Processo em Batelada
          </span>
        </M>
        <M variants={V.fromLeft}>
          <h1 style={{ fontFamily:"'Outfit',sans-serif", fontSize:"clamp(34px,5vw,78px)", fontWeight:900, lineHeight:1.0, color:"#fff", margin:0 }}>
            <span style={{ background:"linear-gradient(135deg,#fff,rgba(255,255,255,.72))", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>Controle de</span>
            <br />
            <span style={{ background:`linear-gradient(135deg,${C.teal},${C.cyan})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>Processos</span>
          </h1>
          <p style={{ color:"rgba(255,255,255,.42)", fontSize:"clamp(13px,1.5vw,24px)", fontWeight:300, margin:"clamp(6px,.6vw,9px) 0 0" }}>Produção de Medicamentos &amp; Vacinas</p>
        </M>
        <M variants={V.scale} style={{ margin:"clamp(10px,1.2vw,18px) 0" }}>
          <div style={{ width:"clamp(36px,3.2vw,56px)", height:2, background:`linear-gradient(90deg,${C.teal},transparent)`, borderRadius:999 }} />
        </M>
        <M variants={stg(.07,0)} style={{ display:"flex", flexWrap:"wrap" as const, gap:"clamp(5px,.5vw,8px)", marginBottom:"clamp(16px,1.8vw,28px)" }}>
          {badges.map(b => (
            <M key={b.lbl} variants={V.fromBottom}>
              <div style={{ display:"flex", alignItems:"center", gap:6, padding:"clamp(5px,.5vw,8px) clamp(10px,.9vw,14px)", borderRadius:8, background:"rgba(255,255,255,.05)", border:"1px solid rgba(255,255,255,.1)", color:"rgba(255,255,255,.6)", fontSize:"clamp(10px,.82vw,13px)", fontWeight:600 }}>
                <span style={{ color:C.teal }}>{b.icon}</span>{b.lbl}
              </div>
            </M>
          ))}
        </M>
        <M variants={V.fromBottom}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <GraduationCap size={14} color={`${C.teal}80`} />
            <span style={{ color:"rgba(255,255,255,.35)", fontSize:"clamp(10px,.85vw,13px)", fontWeight:500 }}>
              Prof. <span style={{ color:"rgba(255,255,255,.72)" }}>João Victor Braz</span> · Controle de Processos · Técnico em Automação
            </span>
          </div>
        </M>
      </M>
      {/* Right: team card */}
      <M variants={V.fromRight} initial="hidden" animate="visible"
        style={{ position:"relative", zIndex:10, flex:"0 0 40%", display:"flex", alignItems:"center", justifyContent:"center", padding:"clamp(20px,2vw,36px)" }}>
        <GC c={C.teal} style={{ width:"100%", maxWidth:300, padding:"clamp(18px,1.8vw,26px)", boxShadow:`0 0 50px ${C.teal}14,0 0 100px ${C.teal}07` }}>
          <div style={{ marginBottom:"clamp(10px,1vw,16px)", paddingBottom:"clamp(10px,1vw,16px)", borderBottom:"1px solid rgba(255,255,255,.07)" }}>
            <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:4 }}>
              <div style={{ width:7, height:7, borderRadius:"50%", background:C.teal, boxShadow:`0 0 8px ${C.teal}` }} />
              <span style={{ color:"rgba(255,255,255,.35)", fontSize:"clamp(8px,.65vw,10px)", fontWeight:800, letterSpacing:"0.2em", textTransform:"uppercase" as const }}>Grupo 3</span>
            </div>
            <p style={{ color:"#fff", fontSize:"clamp(13px,1.2vw,18px)", fontWeight:700, margin:0 }}>Técnico em Automação</p>
          </div>
          <p style={{ color:"rgba(255,255,255,.3)", fontSize:"clamp(8px,.65vw,10px)", fontWeight:800, letterSpacing:"0.2em", textTransform:"uppercase" as const, margin:"0 0 clamp(8px,.8vw,12px)" }}>Integrantes</p>
          {members.map(m => (
            <div key={m} style={{ display:"flex", alignItems:"center", gap:8, padding:"clamp(5px,.5vw,8px) clamp(10px,.9vw,14px)", borderRadius:8, background:"rgba(255,255,255,.03)", border:"1px solid rgba(255,255,255,.06)", marginBottom:5 }}>
              <div style={{ width:5, height:5, borderRadius:"50%", background:C.teal, opacity:.7 }} />
              <span style={{ color:"rgba(255,255,255,.75)", fontSize:"clamp(12px,1.05vw,16px)", fontWeight:500 }}>{m}</span>
            </div>
          ))}
          <div style={{ marginTop:"clamp(10px,1vw,14px)", display:"flex", alignItems:"center", gap:7, padding:"clamp(8px,.75vw,11px)", borderRadius:10, background:`${C.teal}10`, border:`1px solid ${C.teal}22` }}>
            <Factory size={13} color={C.teal} />
            <span style={{ color:C.teal, fontSize:"clamp(10px,.85vw,13px)", fontWeight:600 }}>Indústria Farmacêutica</span>
          </div>
        </GC>
      </M>
    </div>
  );
};

// Slide 2 — Visão Geral
const Slide2 = () => {
  const steps = [
    { icon:<Package size={17}/>, label:"Matéria-Prima / IFA", sub:"Insumos farmacêuticos ativos", c:C.blue },
    { icon:<FlaskConical size={17}/>, label:"Mistura / Reação", sub:"Reator encamisado controlado", c:C.teal },
    { icon:<Filter size={17}/>, label:"Filtração", sub:"Filtros absolutos estéreis", c:C.teal },
    { icon:<Droplet size={17}/>, label:"Envase", sub:"Linha asséptica de fracionamento", c:C.cyan },
    { icon:<ShieldCheck size={17}/>, label:"Produto Final", sub:"Liberação mediante QC/QA", c:C.purple },
  ];
  const hl = [
    { icon:<ShieldCheck size={13}/>, text:"Normas GMP · ANVISA · FDA" },
    { icon:<Layers size={13}/>, text:"Rastreabilidade lote a lote" },
    { icon:<Activity size={13}/>, text:"CLP + SCADA integrados" },
    { icon:<Microscope size={13}/>, text:"QC em cada etapa do processo" },
  ];
  return (
    <div style={{ position:"relative", width:"100%", height:"100%", overflow:"hidden" }}>
      <SBG c1={C.teal} c2={C.cyan} img="/images/automacao.jpeg" />
      <M variants={stg(.1,.05)} initial="hidden" animate="visible"
        style={{ position:"relative", zIndex:10, display:"flex", flexDirection:"column", height:"100%", padding:"clamp(20px,2.2vw,38px)" }}>
        <M variants={V.fromTop} style={{ flexShrink:0, marginBottom:"clamp(12px,1.2vw,20px)" }}>
          <SH sec="4.1" lbl="Visão Geral" title="Indústria Farmacêutica —" accent="Fluxo Produtivo" c={C.teal}
            desc="Produção regida por normas GMP. Rastreabilidade total, ambientes controlados e validação de cada etapa do processo." />
        </M>
        <M variants={stg(.1,0)}
          style={{ display:"flex", alignItems:"stretch", gap:"clamp(4px,.4vw,7px)", flex:1, minHeight:0, marginBottom:"clamp(10px,1vw,16px)" }}>
          {steps.map((s,i) => (
            <React.Fragment key={s.label}>
              <M variants={V.fromBottom} style={{ flex:1, minHeight:0 }} whileHover={{ scale:1.04, y:-3, transition:{ duration:.2 } }}>
                <GC c={s.c} style={{ height:"100%", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"clamp(10px,1vw,18px) clamp(7px,.7vw,12px)", textAlign:"center", gap:"clamp(6px,.6vw,10px)" }}>
                  <IC icon={s.icon} c={s.c} sz={42} />
                  <div>
                    <p style={{ color:"#fff", fontWeight:700, fontSize:"clamp(11px,.98vw,15px)", lineHeight:1.25, margin:"0 0 3px" }}>{s.label}</p>
                    <p style={{ color:"rgba(255,255,255,.42)", fontSize:"clamp(9px,.78vw,12px)", margin:0 }}>{s.sub}</p>
                  </div>
                  <div style={{ width:"clamp(18px,1.8vw,28px)", height:"clamp(18px,1.8vw,28px)", borderRadius:"50%", background:"rgba(255,255,255,.04)", border:"1px solid rgba(255,255,255,.1)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <span style={{ color:"rgba(255,255,255,.35)", fontSize:"clamp(8px,.72vw,11px)", fontWeight:700 }}>{i+1}</span>
                  </div>
                </GC>
              </M>
              {i < steps.length-1 && (
                <M variants={V.fade} style={{ display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <ArrowRight size={16} color={`${C.teal}55`} />
                </M>
              )}
            </React.Fragment>
          ))}
        </M>
        <M variants={stg(.07,0)}
          style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"clamp(6px,.65vw,10px)", flexShrink:0 }}>
          {hl.map(h => (
            <M key={h.text} variants={V.fromBottom} whileHover={{ scale:1.03, y:-2 }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, padding:"clamp(7px,.65vw,10px) clamp(10px,.9vw,15px)", borderRadius:10, background:"rgba(255,255,255,.04)", border:"1px solid rgba(255,255,255,.08)" }}>
                <span style={{ color:C.teal, flexShrink:0 }}>{h.icon}</span>
                <span style={{ color:"rgba(255,255,255,.55)", fontSize:"clamp(10px,.86vw,13px)", fontWeight:500, lineHeight:1.3 }}>{h.text}</span>
              </div>
            </M>
          ))}
        </M>
      </M>
    </div>
  );
};

// Slide 3 — Batelada
const Slide3 = () => (
  <FCS sec="4.2" lbl="Classificação Principal" title="Por que" accent="Batelada (Batch)?"
    c1={C.teal} c2={C.blue} badge="Modelo Dominante na Farma" img="/images/batch.png"
    introDesc="Exigência regulatória e operacional irredutível. Cada lote é uma unidade rastreável e verificável de forma independente."
    cards={[
      { icon:<ShieldCheck size={15}/>, title:"Rastreabilidade Total", desc:"Código único por lote permite recolhimento cirúrgico em caso de desvio, sem impactar outros lotes já distribuídos.", tag:"Compliance", detail:"Exigência ANVISA · FDA · EMA", color:C.teal, stat:"100%", statLabel:"lotes rastreados" },
      { icon:<Droplet size={15}/>, title:"Limpeza CIP / SIP", desc:"Clean-in-Place e Steam-in-Place garantem esterilidade total entre produções, eliminando contaminação cruzada entre formulações.", tag:"GMP Crítico", detail:"Validação obrigatória entre cada lote produzido", color:C.cyan, stat:"CIP/SIP", statLabel:"ciclo validado" },
      { icon:<Layers size={15}/>, title:"Flexibilidade Produtiva", desc:"Mesmo reator produz vacinas, xaropes ou injetáveis alterando apenas a receita eletrônica no sistema SCADA (ISA-88).", tag:"Operacional", detail:"Receitas ISA-88 no sistema supervisório SCADA", color:C.amber, stat:"Multi-Rx", statLabel:"receitas no SCADA" },
      { icon:<BarChart3 size={15}/>, title:"Controle Estatístico (SPC)", desc:"pH, temperatura e concentração monitorados por gráficos de controle individuais por lote com capabilidade mínima exigida.", tag:"Qualidade SPC", detail:"Índice de capabilidade mínimo: Cpk ≥ 1,33", color:C.purple, stat:"Cpk≥1.33", statLabel:"capabilidade mínima" },
    ]}
  />
);

// Slide 4 — Controles Manuais
const Slide4 = () => (
  <FCS sec="4.3" lbl="Mapeamento de Controles" title="Controles" accent="Manuais"
    c1={C.amber} c2={C.red} badge="Ação do Operador" img="/images/manual.png"
    introDesc="Ações dependentes de intervenção humana direta. Exigem treinamento rigoroso, Procedimentos Operacionais Padrão e dupla verificação."
    cards={[
      { icon:<Gauge size={15}/>, title:"Pesagem de Micro-Ingredientes", desc:"Balanças analíticas ±0,001 g para APIs potentes. Dupla verificação obrigatória e registro em planilha de produção.", tag:"Alta Precisão", detail:"Ex: Citrato de sildenafila — 1 a 5 mg/comprimido", color:C.amber },
      { icon:<Beaker size={15}/>, title:"Coleta de Amostras QC", desc:"Técnico coleta alíquotas em pontos definidos para análises físico-químicas e microbiológicas externas à linha de produção.", tag:"Controle Qualidade", detail:"Ex: Coleta asséptica em reator estéril com amostrador validado", color:C.amber },
      { icon:<Settings size={15}/>, title:"Montagem de Tubulações CIP", desc:"Conexão manual de painéis sanitários para ciclos de limpeza. Falha de vedação compromete a esterilidade do lote inteiro.", tag:"GMP Crítico", detail:"Ex: Retornos de limpeza em biorreator 2.000 L", color:C.amber },
      { icon:<FlaskConical size={15}/>, title:"Ajuste Pontual de Parâmetros", desc:"Intervenção após alarme SCADA — operador corrige desvio sob autorização do supervisor. Registrado como desvio formal.", tag:"Intervenção", detail:"Ex: Correção manual de pH com solução de NaOH", color:C.amber },
    ]}
  />
);

// Slide 5 — Controles Auto-operados
const Slide5 = () => (
  <FCS sec="4.3" lbl="Mapeamento de Controles" title="Controles" accent="Auto-Operados"
    c1={C.blue} c2={C.cyan} badge="Energia do Fluido" img="/images/auto_op.png"
    introDesc="Utilizam a própria energia do processo para atuar. Sem eletrônica — máxima confiabilidade e operação contínua e passiva."
    cards={[
      { icon:<AlertCircle size={15}/>, title:"Válvulas de Alívio (PSV)", desc:"Mola calibrada abre ao atingir o set-point de pressão, protegendo reatores e vasos sem nenhum sinal elétrico ou pneumático.", tag:"Segurança", detail:"Set-point típico: 3,5 bar(g) em reatores farmacêuticos", color:C.blue },
      { icon:<Thermometer size={15}/>, title:"Purgadores de Vapor (Steam Trap)", desc:"Diferença de densidade vapor/condensado move um disco que drena condensado frio e fecha ao contato com vapor vivo — sem eletricidade.", tag:"Termodinâmico", detail:"Linhas de distribuição de vapor puro (Pure Steam)", color:C.cyan },
      { icon:<Filter size={15}/>, title:"Válvulas Check (Anti-Retorno)", desc:"Fluxo unidirecional pela própria pressão do fluido. Impedem contaminação retroativa nas linhas de dosagem de APIs ao reator.", tag:"Mecânico", detail:"Ramais de adição de excipientes e IFAs ao reator", color:C.blue },
      { icon:<Gauge size={15}/>, title:"Reguladores de Pressão Direta", desc:"Regulam pressão a jusante usando o próprio sinal de pressão como atuador, sem painel de controle ou energia externa.", tag:"Pneumático", detail:"Inerção de tanques WFI com N₂ comprimido", color:C.cyan },
    ]}
  />
);

// Slide 6 — Controles Automáticos
const Slide6 = () => (
  <FCS sec="4.3" lbl="Mapeamento de Controles" title="Controles" accent="Automáticos"
    c1={C.teal} c2={C.purple} badge="CLP · SCADA · Eletrônica" img="/images/automatic.png"
    introDesc="Malhas de controle fechado com sensores, controladores e atuadores eletrônicos. Conformidade 21 CFR Part 11 e rastreabilidade total."
    cards={[
      { icon:<Thermometer size={15}/>, title:"Controle de Temperatura — Camisa", desc:"CLP lê PT-100 e atua em válvula proporcional pneumática na entrada de fluido da camisa do reator. Mantém ΔT < ±0,5°C.", tag:"Malha PID", detail:"PT-100 Cl.A · Válvula 4–20 mA · PID no CLP S7-1500", color:C.teal },
      { icon:<Activity size={15}/>, title:"Controle de pH em Linha", desc:"Eletrodo amperométrico comanda bombas dosadoras de HCl / NaOH em tempo real, mantendo pH entre 6,8 e 7,2.", tag:"Feedback Loop", detail:"PID cascade · Bomba peristáltica dosadora validada", color:C.cyan },
      { icon:<Cpu size={15}/>, title:"SCADA e Gestão de Receitas", desc:"Sistema supervisório executa receitas ISA-88, registra trending histórico e gera Batch Records Eletrônicos auditáveis.", tag:"Supervisório", detail:"OPC-UA · Historian · 21 CFR Part 11 compliance", color:C.blue },
      { icon:<Sliders size={15}/>, title:"Controle de Nível e Pressão", desc:"DP Cells e células de carga em cascata controlam nível de WFI e pressão positiva em salas limpas Classe A/B.", tag:"Multivariável", detail:"CLP S7-1500 · Saída 4–20 mA I/P · Controle cascata", color:C.purple },
    ]}
  />
);

// Slide 7 — Tempo Morto
const Slide7 = () => (
  <TCS sec="4.4" lbl="Análise de Atrasos" title="Atraso por" accent="Tempo Morto"
    badge="Dead Time · θ" c1={C.purple} c2={C.blue} img="/images/dead_time.png"
    desc="Tempo fixo antes de qualquer efeito corretivo. Representado por e^(−θs) — piora a estabilidade de toda malha de controle realimentado."
    bar={<CBar icon={<Clock size={15}/>} formula="G(s) = K &middot; e<sup style='font-size:0.7em'>-&theta;s</sup>" title="Representação no Domínio de Laplace" desc="Nenhuma ação corretiva tem efeito durante θ. Quanto maior o tempo morto, maior a instabilidade em malhas de controle." c={C.purple} />}
    cards={[
      { icon:<Timer size={14}/>, title:"Transporte em Tubulações Longas", desc:"O xarope leva minutos para percorrer o trajeto reator → envase. Correções feitas no reator só chegam na linha após esse atraso puro.", tag:"θ = 5–15 min", detail:"θ = L / v  (comprimento / velocidade do fluido)", color:C.purple, stat:"5–15 min" },
      { icon:<Microscope size={14}/>, title:"Espera por Análises de QC", desc:"Microbiologia exige incubação de 24–48 h. A liberação do lote aguarda o resultado — gargalo não-compressível de bioensaio.", tag:"θ = 2–48 h", detail:"Tempo não compressível: incubação obrigatória de culturas", color:C.purple, stat:"2–48 h" },
      { icon:<Thermometer size={14}/>, title:"Inércia de Resposta do Sensor", desc:"Termopares em poços termométricos têm constante de tempo própria. A leitura reflete o estado passado do processo, não o atual.", tag:"θ = 2–30 s", detail:"G_sensor(s) = e^(-θs) · K/(τs+1)", color:C.purple, stat:"2–30 s" },
    ]}
  />
);

// Slide 8 — Capacitância
const Slide8 = () => (
  <TCS sec="4.4" lbl="Análise de Atrasos" title="Atraso por" accent="Capacitância"
    badge="Inércia do Sistema · τ" c1={C.teal} c2={C.cyan} img="/images/capacitance.png"
    desc="Capacidade de armazenar energia ou massa. Define τ — quanto maior, mais lento o sistema. Analogia direta com o capacitor elétrico."
    bar={<CBar icon={<TrendingUp size={15}/>} formula="&tau; = R &middot; C" title="Constante de Tempo do Sistema" desc="τ define o tempo para atingir 63,2% da resposta final. Grande capacitância = sistema lento, porém estável e com menor ruído." c={C.teal} />}
    cards={[
      { icon:<Database size={14}/>, title:"Tanque Pulmão de WFI", desc:"Tanques de 5–20 kL armazenam grande massa térmica. Mudanças de temperatura levam muito tempo para se propagar pelo sistema.", tag:"Capacitância de Massa", detail:"C_term = m · Cp (J/°C) — análogo a capacitor elétrico", color:C.teal, stat:"5–20 kL" },
      { icon:<Thermometer size={14}/>, title:"Inércia Térmica de Reatores", desc:"Reatores de aço 1–10 kL continuam aquecendo após fechar a válvula de vapor — overshoot térmico e risco de runaway em reações exotérmicas.", tag:"Capacitância Térmica", detail:"Q = m · Cp · ΔT — risco de runaway térmico", color:C.cyan, stat:"1–10 kL" },
      { icon:<Waves size={14}/>, title:"Capacitância Pneumática", desc:"Vasos de N₂ comprimido atuam como capacitores pneumáticos, suavizando picos de demanda e estabilizando atuadores nas linhas.", tag:"Capacitância Pneu.", detail:"C_pneu = V / (γ · P₀) [m³/Pa]", color:C.blue, stat:"Buffer" },
    ]}
  />
);

// Slide 9 — Resistência
const Slide9 = () => (
  <TCS sec="4.4" lbl="Análise de Atrasos" title="Atraso por" accent="Resistência"
    badge="Oposição ao Fluxo · R" c1={C.amber} c2={C.red} img="/images/resistance.png"
    desc="Qualquer elemento que se oponha ao fluxo de massa, energia ou sinal. Define o custo energético por unidade de fluxo no processo."
    bar={
      <GC c={C.amber} style={{ padding:"clamp(9px,.9vw,14px)", display:"flex", alignItems:"center", gap:"clamp(10px,1vw,18px)" }}>
        <IC icon={<Zap size={15}/>} c={C.amber} sz={34} />
        <div style={{ flexShrink:0 }}>
          <p style={{ color:"rgba(255,255,255,.5)", fontSize:"clamp(9px,.78vw,12px)", fontWeight:700, textTransform:"uppercase" as const, letterSpacing:".12em", margin:"0 0 2px" }}>Analogia com Lei de Ohm</p>
          <code style={{ color:C.amber, fontSize:"clamp(14px,1.2vw,20px)", fontWeight:900 }}>ΔP = Q · R</code>
        </div>
        <div style={{ width:1, height:36, background:"rgba(255,255,255,.08)", flexShrink:0 }} />
        <div style={{ display:"flex", gap:"clamp(10px,1vw,18px)" }}>
          {[["ΔP","Pressão Dif.","≡ Tensão"],["Q","Vazão","≡ Corrente"],["R","Resistência","≡ Ohm"]].map(([s,l,e]) => (
            <div key={s} style={{ textAlign:"center" }}>
              <code style={{ color:C.amber, fontWeight:900, fontSize:"clamp(12px,1.05vw,16px)" }}>{s}</code>
              <p style={{ color:"rgba(255,255,255,.4)", fontSize:"clamp(8px,.65vw,10px)", margin:"1px 0 0" }}>{l}</p>
              <p style={{ color:`${C.amber}55`, fontSize:"clamp(7px,.6vw,9px)", margin:0, fontStyle:"italic" }}>{e}</p>
            </div>
          ))}
        </div>
      </GC>
    }
    cards={[
      { icon:<Filter size={14}/>, title:"Filtros de Esterilização 0,22 μm", desc:"Membranas PVDF criam alta restrição — gargalos físicos intencionais que garantem esterilidade absoluta, exigindo ΔP > 2 bar.", tag:"ΔP = 1,5–4 bar", detail:"Filtração final de vacinas e injetáveis de grande volume", color:C.amber, stat:"0,22 μm" },
      { icon:<Sliders size={14}/>, title:"Válvulas em Xaropes Viscosos", desc:"Xaropes com η > 500 cP criam alta resistência. Cv efetivo cai drasticamente — válvulas necessitam de maior abertura para a mesma vazão.", tag:"R ∝ η · L / r⁴", detail:"Lei Hagen-Poiseuille · Xaropes pediátricos 60% sacarose", color:C.amber, stat:">500 cP" },
      { icon:<Waves size={14}/>, title:"Membranas UF com Fouling", desc:"Módulos de ultrafiltração para purificação de anticorpos monoclonais aumentam resistência com fouling progressivo ao longo do tempo.", tag:"R crescente no tempo", detail:"Concentração de anticorpos monoclonais (mAbs)", color:C.red, stat:"10–100 kDa" },
    ]}
  />
);

// Slide 10 — Q&A
const Slide10 = () => {
  const members = ["Gabriel","Pietro","Ricardo","Washington"];
  const tks = [
    { icon:<Factory size={13}/>, text:"Batelada é a única forma viável de produção farmacêutica — regulatória e operacionalmente" },
    { icon:<Settings size={13}/>, text:"Manual, auto-operado e automático coexistem e se complementam em cada linha produtiva" },
    { icon:<Clock size={13}/>, text:"Tempo morto, capacitância e resistência definem a dinâmica e a dificuldade de controle" },
    { icon:<Cpu size={13}/>, text:"CLP + SCADA + sensores em malha fechada = conformidade GMP e eficiência máxima" },
  ];
  return (
    <div style={{ position:"relative", width:"100%", height:"100%", overflow:"hidden", display:"flex" }}>
      <SBG c1={C.teal} c2={C.purple} grid img="/images/qa.png" />
      {/* Left */}
      <M variants={stg(.1,.05)} initial="hidden" animate="visible"
        style={{ position:"relative", zIndex:10, flex:"0 0 58%", display:"flex", flexDirection:"column", justifyContent:"center", padding:"clamp(28px,3vw,52px)", overflow:"hidden" }}>
        <M variants={V.fromTop} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:"clamp(14px,1.5vw,22px)" }}>
          <NB text="Conclusão · Q&A" c={C.teal} />
          <NB text="Grupo 3" c={C.cyan} />
        </M>
        <M variants={V.fromLeft}>
          <h1 style={{ fontFamily:"'Outfit',sans-serif", fontSize:"clamp(38px,5.2vw,82px)", fontWeight:900, lineHeight:1.0, color:"#fff", margin:0 }}>
            <span style={{ background:"linear-gradient(135deg,#fff,rgba(255,255,255,.7))", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>Dúvidas?</span>
            <br />
            <span style={{ background:`linear-gradient(135deg,${C.teal},${C.cyan})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>Perguntas?</span>
          </h1>
        </M>
        <M variants={V.scale} style={{ margin:"clamp(12px,1.3vw,18px) 0" }}>
          <div style={{ width:"clamp(36px,3.2vw,56px)", height:2, background:`linear-gradient(90deg,${C.teal},transparent)`, borderRadius:999 }} />
        </M>
        <M variants={stg(.09,0)} style={{ display:"flex", flexDirection:"column", gap:"clamp(8px,.75vw,12px)" }}>
          {tks.map((t,i) => (
            <M key={i} variants={V.fromLeft} style={{ display:"flex", alignItems:"flex-start", gap:10 }}>
              <div style={{ width:26, height:26, borderRadius:"50%", flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", background:`${C.teal}14`, border:`1px solid ${C.teal}35`, color:C.teal }}>{t.icon}</div>
              <p style={{ color:"rgba(255,255,255,.57)", fontSize:"clamp(12px,1.05vw,16px)", lineHeight:1.55, margin:"2px 0 0" }}>{t.text}</p>
            </M>
          ))}
        </M>
      </M>
      {/* Right */}
      <M variants={V.fromRight} initial="hidden" animate="visible"
        style={{ position:"relative", zIndex:10, flex:"0 0 42%", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"clamp(20px,2vw,36px)", gap:"clamp(8px,.8vw,12px)" }}>
        <GC c={C.teal} style={{ width:"100%", maxWidth:300, padding:"clamp(18px,1.8vw,26px)", boxShadow:`0 0 60px ${C.teal}12,0 0 120px ${C.teal}06` }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:"clamp(12px,1.1vw,18px)", paddingBottom:"clamp(12px,1.1vw,18px)", borderBottom:"1px solid rgba(255,255,255,.07)" }}>
            <IC icon={<GraduationCap size={14}/>} c={C.teal} sz={34} />
            <div>
              <p style={{ color:"rgba(255,255,255,.35)", fontSize:"clamp(8px,.65vw,10px)", fontWeight:700, letterSpacing:".15em", textTransform:"uppercase" as const, margin:0 }}>Professor</p>
              <p style={{ color:"#fff", fontSize:"clamp(12px,1.1vw,17px)", fontWeight:700, margin:0 }}>João Victor Braz</p>
            </div>
          </div>
          <p style={{ color:"rgba(255,255,255,.3)", fontSize:"clamp(8px,.65vw,10px)", fontWeight:800, letterSpacing:".2em", textTransform:"uppercase" as const, margin:"0 0 clamp(8px,.8vw,12px)" }}>Grupo 3 — Integrantes</p>
          {members.map(m => (
            <div key={m} style={{ display:"flex", alignItems:"center", gap:8, padding:"clamp(5px,.5vw,8px) clamp(10px,.9vw,14px)", borderRadius:8, background:"rgba(255,255,255,.03)", border:"1px solid rgba(255,255,255,.06)", marginBottom:5 }}>
              <div style={{ width:5, height:5, borderRadius:"50%", background:C.teal, opacity:.7 }} />
              <span style={{ color:"rgba(255,255,255,.75)", fontSize:"clamp(12px,1.05vw,16px)", fontWeight:500 }}>{m}</span>
            </div>
          ))}
          <div style={{ marginTop:"clamp(10px,1vw,14px)", display:"flex", alignItems:"center", gap:7, padding:"clamp(8px,.75vw,11px)", borderRadius:10, background:`${C.teal}10`, border:`1px solid ${C.teal}22` }}>
            <BookOpen size={13} color={C.teal} />
            <span style={{ color:C.teal, fontSize:"clamp(10px,.85vw,13px)", fontWeight:600 }}>Controle de Processos · 2025</span>
          </div>
        </GC>
        <GC c={C.cyan} style={{ width:"100%", maxWidth:300, padding:"clamp(10px,1vw,14px)", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
          <HelpCircle size={14} color={C.cyan} />
          <span style={{ color:C.cyan, fontSize:"clamp(12px,1.05vw,16px)", fontWeight:600 }}>Aberto para perguntas!</span>
        </GC>
      </M>
    </div>
  );
};

// ── Registry ─────────────────────────────────────────────────────────────────
const SLIDES = [
  { id:"cover",    title:"Capa",             sub:"Apresentação",   Comp:Slide1 },
  { id:"overview", title:"4.1 Visão Geral",  sub:"Fluxo Produtivo",Comp:Slide2 },
  { id:"batch",    title:"4.2 Batelada",     sub:"Classificação",  Comp:Slide3 },
  { id:"manual",   title:"4.3 Manual",       sub:"Controles",      Comp:Slide4 },
  { id:"auto-op",  title:"4.3 Auto-Operado", sub:"Controles",      Comp:Slide5 },
  { id:"auto",     title:"4.3 Automático",   sub:"Controles",      Comp:Slide6 },
  { id:"deadtime", title:"4.4 Tempo Morto",  sub:"Atrasos",        Comp:Slide7 },
  { id:"cap",      title:"4.4 Capacitância", sub:"Atrasos",        Comp:Slide8 },
  { id:"res",      title:"4.4 Resistência",  sub:"Atrasos",        Comp:Slide9 },
  { id:"qa",       title:"Conclusão",        sub:"Q&A",            Comp:Slide10 },
];

// ── Main ─────────────────────────────────────────────────────────────────────
export default function Presentation() {
  const [cur, setCur] = useState(0);
  const [dir, setDir] = useState(0);
  const total = SLIDES.length;

  const go = useCallback((idx: number) => {
    if (idx < 0 || idx >= total) return;
    setDir(idx > cur ? 1 : -1);
    setCur(idx);
  }, [cur, total]);

  const next = useCallback(() => go(cur + 1), [cur, go]);
  const prev = useCallback(() => go(cur - 1), [cur, go]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
      else if (e.key === "Home") { e.preventDefault(); go(0); }
      else if (e.key === "End")  { e.preventDefault(); go(total - 1); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [next, prev, go, total]);

  const { Comp } = SLIDES[cur];
  const pct = ((cur + 1) / total) * 100;

  return (
    <div className="stage">
      {/* Slide frame */}
      <div className="slide-frame">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={cur}
            custom={dir}
            variants={slideAnim}
            initial="enter"
            animate="center"
            exit="exit"
            style={{ position:"absolute", inset:0 }}
          >
            <Comp />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── HUD ── */}
      <div style={{
        position:"absolute", bottom:0, left:0, right:0,
        padding:"clamp(10px,1vw,16px) clamp(16px,1.6vw,28px)",
        background:"linear-gradient(to top,rgba(6,9,20,.95),transparent)",
        display:"flex", alignItems:"center", justifyContent:"space-between", zIndex:30,
      }}>
        {/* Slide info */}
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <span style={{ color:C.teal, fontSize:"clamp(11px,1vw,16px)", fontWeight:800, fontVariantNumeric:"tabular-nums" }}>
            {String(cur+1).padStart(2,"0")}
          </span>
          <span style={{ color:"rgba(255,255,255,.15)", fontSize:"clamp(11px,1vw,16px)" }}>/</span>
          <span style={{ color:"rgba(255,255,255,.25)", fontSize:"clamp(11px,1vw,16px)", fontVariantNumeric:"tabular-nums" }}>
            {String(total).padStart(2,"0")}
          </span>
          <div style={{ width:1, height:16, background:"rgba(255,255,255,.1)" }} />
          <div>
            <p style={{ color:"rgba(255,255,255,.7)", fontSize:"clamp(10px,.88vw,14px)", fontWeight:600, margin:0 }}>{SLIDES[cur].title}</p>
            <p style={{ color:"rgba(255,255,255,.25)", fontSize:"clamp(9px,.72vw,11px)", margin:0 }}>{SLIDES[cur].sub}</p>
          </div>
        </div>

        {/* Dots + progress */}
        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
          <div style={{ display:"flex", gap:5 }}>
            {SLIDES.map((_,i) => (
              <button key={i} onClick={() => go(i)} aria-label={`Slide ${i+1}`}
                style={{
                  width: i===cur ? "clamp(16px,1.5vw,24px)" : "clamp(5px,.5vw,7px)",
                  height:"clamp(5px,.5vw,7px)", borderRadius:999, border:"none", cursor:"pointer", outline:"none", padding:0,
                  background: i===cur ? `linear-gradient(90deg,${C.teal},${C.cyan})` : "rgba(255,255,255,.2)",
                  boxShadow: i===cur ? `0 0 8px ${C.teal}80` : "none",
                  transition:"all .35s cubic-bezier(.22,1,.36,1)",
                }} />
            ))}
          </div>
          <div style={{ width:"clamp(100px,10vw,160px)", height:2, borderRadius:999, background:"rgba(255,255,255,.08)" }}>
            <div style={{ height:"100%", borderRadius:999, width:`${pct}%`,
              background:`linear-gradient(90deg,${C.teal},${C.cyan})`,
              boxShadow:`0 0 8px ${C.teal}80`,
              transition:"width .5s cubic-bezier(.22,1,.36,1)" }} />
          </div>
        </div>

        {/* Nav buttons */}
        <div style={{ display:"flex", gap:8 }}>
          <motion.button onClick={prev} disabled={cur===0}
            whileHover={{ scale: cur===0 ? 1 : 1.06 }} whileTap={{ scale: cur===0 ? 1 : 0.94 }}
            style={{ display:"flex", alignItems:"center", gap:5, padding:"clamp(6px,.55vw,9px) clamp(12px,1.1vw,18px)",
              borderRadius:8, border:"1px solid rgba(255,255,255,.12)", background:"rgba(255,255,255,.06)",
              color: cur===0 ? "rgba(255,255,255,.2)" : "rgba(255,255,255,.7)",
              fontSize:"clamp(11px,.9vw,14px)", fontWeight:600,
              cursor: cur===0 ? "not-allowed" : "pointer", outline:"none" }}>
            <ChevronLeft size={14} /><span>Anterior</span>
          </motion.button>
          <motion.button onClick={next} disabled={cur===total-1}
            whileHover={{ scale: cur===total-1 ? 1 : 1.06 }} whileTap={{ scale: cur===total-1 ? 1 : 0.94 }}
            style={{ display:"flex", alignItems:"center", gap:5, padding:"clamp(6px,.55vw,9px) clamp(12px,1.1vw,18px)",
              borderRadius:8, border:"none",
              background: cur===total-1 ? "rgba(255,255,255,.06)" : `linear-gradient(135deg,${C.teal},${C.cyan})`,
              color: cur===total-1 ? "rgba(255,255,255,.2)" : "#030a14",
              fontSize:"clamp(11px,.9vw,14px)", fontWeight:700,
              cursor: cur===total-1 ? "not-allowed" : "pointer", outline:"none",
              boxShadow: cur===total-1 ? "none" : `0 4px 14px ${C.teal}40` }}>
            <span>Próximo</span><ChevronRight size={14} />
          </motion.button>
        </div>
      </div>

      {/* Keyboard hint */}
      <div style={{ position:"absolute", top:12, right:16, display:"flex", alignItems:"center", gap:5, opacity:.4, zIndex:30 }}>
        {["←","→"].map(k => (
          <span key={k} style={{ padding:"2px 7px", borderRadius:4, background:"rgba(255,255,255,.08)", border:"1px solid rgba(255,255,255,.12)", color:"rgba(255,255,255,.5)", fontSize:"clamp(9px,.75vw,12px)", fontFamily:"monospace" }}>{k}</span>
        ))}
        <span style={{ color:"rgba(255,255,255,.3)", fontSize:"clamp(8px,.65vw,10px)", fontWeight:600 }}>navegar</span>
      </div>
    </div>
  );
}
