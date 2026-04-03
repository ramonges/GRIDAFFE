import { useState, useEffect, useRef } from "react";

const AMBER = {
  50: "#FFFBF0", 100: "#FFF3D4", 200: "#FFE4A8", 300: "#FFD06B",
  400: "#FFBA30", 500: "#F5A623", 600: "#D4891A", 700: "#A66A14",
  800: "#7A4E10", 900: "#3D270A",
};

const PALETTE = {
  bg: "#FEFCF7", card: "#FFFFFF", cardAlt: "#FFF8EC",
  text: "#2D2416", textMuted: "#8C7A62",
  accent: "#F5A623", accentDark: "#D4891A", accentLight: "#FFE4A8",
  success: "#34C759", successBg: "#E8F9ED",
  danger: "#FF6B6B", dangerBg: "#FFF0F0",
  info: "#5B9FED", infoBg: "#EDF4FE",
  purple: "#9B6FE8", purpleBg: "#F3EEFE",
  border: "#F0E8D8", shadow: "rgba(61, 39, 10, 0.08)",
};

/* ─── Giraffe Logo SVG ─── */
function GiraffeLogo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="72" rx="28" ry="24" fill={AMBER[400]} />
      <ellipse cx="60" cy="48" rx="20" ry="18" fill={AMBER[400]} />
      <circle cx="50" cy="68" r="4" fill={AMBER[700]} opacity="0.4" />
      <circle cx="70" cy="75" r="3.5" fill={AMBER[700]} opacity="0.4" />
      <circle cx="58" cy="82" r="3" fill={AMBER[700]} opacity="0.4" />
      <circle cx="65" cy="62" r="2.5" fill={AMBER[700]} opacity="0.35" />
      <ellipse cx="44" cy="38" rx="6" ry="4" fill={AMBER[300]} transform="rotate(-20 44 38)" />
      <ellipse cx="76" cy="38" rx="6" ry="4" fill={AMBER[300]} transform="rotate(20 76 38)" />
      <line x1="52" y1="34" x2="50" y2="26" stroke={AMBER[700]} strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="24" r="3" fill={AMBER[500]} />
      <line x1="68" y1="34" x2="70" y2="26" stroke={AMBER[700]} strokeWidth="3" strokeLinecap="round" />
      <circle cx="70" cy="24" r="3" fill={AMBER[500]} />
      <g transform="translate(60, 6)">
        <line x1="0" y1="0" x2="-8" y2="22" stroke={AMBER[800]} strokeWidth="2" />
        <line x1="0" y1="0" x2="8" y2="22" stroke={AMBER[800]} strokeWidth="2" />
        <line x1="0" y1="0" x2="0" y2="-4" stroke={AMBER[800]} strokeWidth="2" />
        <line x1="-3" y1="8" x2="3" y2="8" stroke={AMBER[800]} strokeWidth="1.5" />
        <line x1="-5" y1="14" x2="5" y2="14" stroke={AMBER[800]} strokeWidth="1.5" />
        <path d="M-6,-2 Q-8,-6 -4,-8" stroke={AMBER[500]} strokeWidth="1.2" fill="none" opacity="0.6" />
        <path d="M6,-2 Q8,-6 4,-8" stroke={AMBER[500]} strokeWidth="1.2" fill="none" opacity="0.6" />
        <path d="M-9,-4 Q-12,-9 -6,-12" stroke={AMBER[500]} strokeWidth="1" fill="none" opacity="0.4" />
        <path d="M9,-4 Q12,-9 6,-12" stroke={AMBER[500]} strokeWidth="1" fill="none" opacity="0.4" />
        <circle cx="0" cy="-5" r="2" fill="#FF6B6B" />
        <circle cx="0" cy="-5" r="4" fill="#FF6B6B" opacity="0.2" />
      </g>
      <circle cx="53" cy="46" r="3.5" fill="white" />
      <circle cx="67" cy="46" r="3.5" fill="white" />
      <circle cx="54" cy="45.5" r="2" fill={AMBER[900]} />
      <circle cx="68" cy="45.5" r="2" fill={AMBER[900]} />
      <circle cx="54.8" cy="44.8" r="0.7" fill="white" />
      <circle cx="68.8" cy="44.8" r="0.7" fill="white" />
      <ellipse cx="60" cy="54" rx="8" ry="5" fill={AMBER[300]} />
      <circle cx="57" cy="53" r="1.2" fill={AMBER[700]} />
      <circle cx="63" cy="53" r="1.2" fill={AMBER[700]} />
      <path d="M56 56 Q60 58 64 56" stroke={AMBER[700]} strokeWidth="1" fill="none" />
      <rect x="42" y="90" width="6" height="16" rx="3" fill={AMBER[400]} />
      <rect x="72" y="90" width="6" height="16" rx="3" fill={AMBER[400]} />
      <rect x="50" y="92" width="5" height="14" rx="2.5" fill={AMBER[300]} />
      <rect x="65" y="92" width="5" height="14" rx="2.5" fill={AMBER[300]} />
      <rect x="41" y="103" width="8" height="4" rx="2" fill={AMBER[800]} />
      <rect x="71" y="103" width="8" height="4" rx="2" fill={AMBER[800]} />
      <rect x="49" y="103" width="7" height="4" rx="2" fill={AMBER[800]} />
      <rect x="64" y="103" width="7" height="4" rx="2" fill={AMBER[800]} />
      <path d="M88 72 Q96 65 94 55" stroke={AMBER[400]} strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="94" cy="53" rx="3" ry="4" fill={AMBER[700]} />
    </svg>
  );
}

/* ─── Chart Components ─── */
function SparkChart({ data, color = PALETTE.accent, height = 60 }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 100;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = height - ((v - min) / range) * (height - 10) - 5;
    return x + "," + y;
  }).join(" ");
  const fillPoints = "0," + height + " " + points + " " + w + "," + height;
  return (
    <svg viewBox={"0 0 " + w + " " + height} style={{ width: "100%", height: height }}>
      <polygon points={fillPoints} fill={color} opacity="0.12" />
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BarChart({ data, labels, color = PALETTE.accent, height = 100 }) {
  const max = Math.max(...data);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: height, paddingTop: 8 }}>
      {data.map((v, i) => {
        const h = (v / max) * (height - 20);
        const isNow = i === data.length - 2;
        return (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <span style={{ fontSize: 9, color: PALETTE.textMuted, fontWeight: 600 }}>{v > 0 ? "" + v : ""}</span>
            <div style={{ width: "100%", height: h, borderRadius: 4, background: isNow ? color : color + "44", transition: "height 0.5s ease" }} />
            <span style={{ fontSize: 9, color: isNow ? PALETTE.text : PALETTE.textMuted, fontWeight: isNow ? 700 : 400 }}>{labels && labels[i] ? labels[i] : ""}</span>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Icons ─── */
const Icons = {
  home: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>,
  bid: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>,
  trophy: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 010-5H6" /><path d="M18 9h1.5a2.5 2.5 0 000-5H18" /><path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" /><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" /><path d="M18 2H6v7a6 6 0 0012 0V2z" /></svg>,
  game: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="6" y1="11" x2="10" y2="11" /><line x1="8" y1="9" x2="8" y2="13" /><line x1="15" y1="12" x2="15.01" y2="12" /><line x1="18" y1="10" x2="18.01" y2="10" /><path d="M17.32 5H6.68a4 4 0 00-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 003 3c1.107 0 2.137-.604 2.67-1.573l.38-.677A1 1 0 019 16h6a1 1 0 01.88.52l.38.68A3.006 3.006 0 0019 19a3 3 0 003-3c0-1.544-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.152A4 4 0 0017.32 5z" /></svg>,
  settings: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" /></svg>,
  bolt: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10" /></svg>,
  chevron: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>,
  leaf: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 009.8 6.9C15.5 4.9 20 2 20 2s-1.4 6.5-6 11L8 19l-2-2" /></svg>,
};

/* ═══════════════════════════════════════════════
   HOME TAB
   ═══════════════════════════════════════════════ */
function HomeTab() {
  const hourlyData = [2.1,1.8,1.5,1.3,1.2,1.4,2.8,4.2,3.8,3.1,2.9,3.4,3.8,3.2,2.8,3.9,5.1,6.2,5.8,4.6,3.8,3.2,2.6,2.1];
  const weekData = [18,22,19,24,21,16,23];
  const weekLabels = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

  return (
    <div style={{ padding: "0 16px 24px" }}>
      {/* Greeting */}
      <div style={{ background: "linear-gradient(135deg, "+AMBER[400]+", "+AMBER[500]+")", borderRadius: 20, padding: "20px 20px 16px", color: "white", marginBottom: 16, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -10, top: -10, width: 60, height: 60, borderRadius: "50%", background: "rgba(255,255,255,0.1)" }} />
        <div style={{ position: "absolute", right: 30, top: 40, width: 30, height: 30, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
        <div style={{ position: "absolute", right: 60, bottom: 10, width: 20, height: 20, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative", zIndex: 1 }}>
          <div>
            <div style={{ fontSize: 14, opacity: 0.85, fontWeight: 500, letterSpacing: 0.3 }}>Good afternoon</div>
            <div style={{ fontSize: 24, fontWeight: 800, marginTop: 2 }}>Sarah 👋</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: 12, padding: "8px 12px", display: "flex", alignItems: "center", gap: 6, backdropFilter: "blur(10px)" }}>
            {Icons.bolt}
            <span style={{ fontSize: 18, fontWeight: 800 }}>2,340</span>
            <span style={{ fontSize: 10, opacity: 0.8, marginTop: 2 }}>pts</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 16, position: "relative", zIndex: 1 }}>
          <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 10, padding: "8px 14px", flex: 1 }}>
            <div style={{ fontSize: 10, opacity: 0.8, textTransform: "uppercase", letterSpacing: 1 }}>Saved this month</div>
            <div style={{ fontSize: 20, fontWeight: 800, marginTop: 2 }}>$47.20</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 10, padding: "8px 14px", flex: 1 }}>
            <div style={{ fontSize: 10, opacity: 0.8, textTransform: "uppercase", letterSpacing: 1 }}>CO₂ avoided</div>
            <div style={{ fontSize: 20, fontWeight: 800, marginTop: 2 }}>128 kg</div>
          </div>
        </div>
      </div>

      {/* DR Event Banner */}
      <div style={{ background: "linear-gradient(135deg, "+PALETTE.danger+"15, "+PALETTE.danger+"08)", border: "1.5px solid "+PALETTE.danger+"30", borderRadius: 14, padding: "12px 16px", marginBottom: 16, display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: PALETTE.dangerBg, display: "flex", alignItems: "center", justifyContent: "center", animation: "pulse 2s infinite", fontSize: 14 }}>⚡</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: PALETTE.danger }}>Peak Event Active</div>
          <div style={{ fontSize: 11, color: PALETTE.textMuted }}>Reduce now · Earn 3x points until 7 PM</div>
        </div>
        <div style={{ background: PALETTE.danger, color: "white", borderRadius: 8, padding: "6px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Join</div>
      </div>

      {/* Connected Devices */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ fontSize: 15, fontWeight: 700, color: PALETTE.text }}>Connected Devices</span>
          <span style={{ fontSize: 12, color: PALETTE.accent, fontWeight: 600, cursor: "pointer" }}>+ Add</span>
        </div>
        <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 4 }}>
          {[
            { icon: "🏠", name: "Nest Thermo", status: "Eco Mode", active: true, power: "0.8 kW" },
            { icon: "🚗", name: "Tesla M3", status: "Charging", active: true, power: "7.2 kW" },
            { icon: "🔋", name: "Powerwall", status: "92% Full", active: true, power: "+2.1 kW" },
            { icon: "💧", name: "Water Heat", status: "Idle", active: false, power: "0 kW" },
          ].map((d, i) => (
            <div key={i} style={{ minWidth: 110, background: d.active ? PALETTE.cardAlt : PALETTE.card, border: "1.5px solid "+(d.active ? AMBER[200] : PALETTE.border), borderRadius: 14, padding: "14px 12px", textAlign: "center" }}>
              <div style={{ fontSize: 28, marginBottom: 6 }}>{d.icon}</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: PALETTE.text }}>{d.name}</div>
              <div style={{ fontSize: 10, color: d.active ? PALETTE.success : PALETTE.textMuted, fontWeight: 600, marginTop: 2 }}>{d.status}</div>
              <div style={{ fontSize: 10, color: PALETTE.textMuted, marginTop: 4 }}>{d.power}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Today's Usage */}
      <div style={{ background: PALETTE.card, borderRadius: 16, padding: 16, border: "1px solid "+PALETTE.border, marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
          <span style={{ fontSize: 15, fontWeight: 700, color: PALETTE.text }}>Today's Usage</span>
          <span style={{ fontSize: 22, fontWeight: 800, color: PALETTE.accent }}>24.8 <span style={{ fontSize: 12, fontWeight: 600 }}>kWh</span></span>
        </div>
        <div style={{ fontSize: 11, color: PALETTE.textMuted, marginBottom: 8, display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ color: PALETTE.success }}>▼ 12%</span> vs yesterday ·
          <span style={{ display: "inline-flex", alignItems: "center", gap: 2, color: PALETTE.success }}>{Icons.leaf} Great!</span>
        </div>
        <SparkChart data={hourlyData} color={PALETTE.accent} height={65} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
          {["12 AM","6 AM","12 PM","6 PM","Now"].map((l,i) => <span key={i} style={{ fontSize: 9, color: PALETTE.textMuted }}>{l}</span>)}
        </div>
      </div>

      {/* Weekly */}
      <div style={{ background: PALETTE.card, borderRadius: 16, padding: 16, border: "1px solid "+PALETTE.border }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
          <span style={{ fontSize: 15, fontWeight: 700, color: PALETTE.text }}>This Week</span>
          <span style={{ fontSize: 12, color: PALETTE.textMuted }}>143 kWh total</span>
        </div>
        <BarChart data={weekData} labels={weekLabels} color={PALETTE.accent} height={90} />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   BIDDING TAB (with Flex Market + P2P subtabs)
   ═══════════════════════════════════════════════ */

/* ── Flex Market Sub-tab ── */
function FlexMarketContent() {
  const [activeFilter, setActiveFilter] = useState("all");
  const filters = ["all", "active", "upcoming", "completed"];
  const bids = [
    { type: "curtailment", title: "Peak Shave Event", time: "Today 5-7 PM", zone: "NYISO Zone J", reward: "$3.20/kWh", participants: 847, capacity: "12.4 MW", offered: "8.1 MW", status: "active", yourBid: "1.2 kW" },
    { type: "shift", title: "EV Charge Shift", time: "Tonight 11 PM - 5 AM", zone: "NYISO Zone J", reward: "$0.85/kWh", participants: 1234, capacity: "45 MW", offered: "38.2 MW", status: "active", yourBid: null },
    { type: "generation", title: "Solar Export Window", time: "Tomorrow 10 AM - 2 PM", zone: "NYISO Zone K", reward: "$1.10/kWh", participants: 312, capacity: "5.8 MW", offered: "2.1 MW", status: "upcoming" },
    { type: "thermostat", title: "AC Pre-cool & Coast", time: "Tomorrow 3-6 PM", zone: "NYISO Zone J", reward: "$2.50 flat", participants: 2103, capacity: "22 MW", offered: "15.6 MW", status: "upcoming" },
  ];
  const typeColor = { curtailment: PALETTE.danger, shift: PALETTE.info, generation: PALETTE.success, thermostat: PALETTE.purple };
  const typeBg = { curtailment: PALETTE.dangerBg, shift: PALETTE.infoBg, generation: PALETTE.successBg, thermostat: PALETTE.purpleBg };
  const typeIcon = { curtailment: "⚡", shift: "🔌", generation: "☀️", thermostat: "❄️" };

  return (
    <div>
      {/* Market Overview */}
      <div style={{ background: "linear-gradient(135deg, "+AMBER[800]+", "+AMBER[900]+")", borderRadius: 20, padding: 20, color: "white", marginBottom: 16 }}>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1, opacity: 0.7 }}>Live Market · NYISO</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 8 }}>
          <div>
            <div style={{ fontSize: 28, fontWeight: 800 }}>$48.72</div>
            <div style={{ fontSize: 11, opacity: 0.7 }}>Current LMP $/MWh</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#FF6B6B" }}>▲ High</div>
            <div style={{ fontSize: 11, opacity: 0.7 }}>Grid stress level</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
          {[{ label: "Active Bids", val: "4" }, { label: "Your Earnings", val: "$12.40" }, { label: "Flex Rank", val: "#23" }].map((s, i) => (
            <div key={i} style={{ flex: 1, background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: "8px 10px", textAlign: "center" }}>
              <div style={{ fontSize: 9, opacity: 0.6, textTransform: "uppercase", letterSpacing: 0.5 }}>{s.label}</div>
              <div style={{ fontSize: 16, fontWeight: 800, marginTop: 2 }}>{s.val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {filters.map(f => (
          <button key={f} onClick={() => setActiveFilter(f)} style={{ background: activeFilter === f ? PALETTE.accent : "transparent", color: activeFilter === f ? "white" : PALETTE.textMuted, border: "1.5px solid "+(activeFilter === f ? PALETTE.accent : PALETTE.border), borderRadius: 20, padding: "6px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer", textTransform: "capitalize" }}>{f}</button>
        ))}
      </div>

      {/* Bid Cards */}
      {bids.filter(b => activeFilter === "all" || b.status === activeFilter).map((bid, i) => (
        <div key={i} style={{ background: PALETTE.card, borderRadius: 16, padding: 16, border: "1px solid "+PALETTE.border, marginBottom: 12, borderLeft: "4px solid "+typeColor[bid.type] }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: typeBg[bid.type], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{typeIcon[bid.type]}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: PALETTE.text }}>{bid.title}</div>
                <div style={{ fontSize: 11, color: PALETTE.textMuted }}>{bid.time}</div>
              </div>
            </div>
            <div style={{ background: typeBg[bid.type], color: typeColor[bid.type], borderRadius: 8, padding: "4px 10px", fontSize: 14, fontWeight: 800 }}>{bid.reward}</div>
          </div>
          <div style={{ marginTop: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontSize: 10, color: PALETTE.textMuted }}>Capacity filled</span>
              <span style={{ fontSize: 10, color: PALETTE.textMuted, fontWeight: 600 }}>{bid.offered} / {bid.capacity}</span>
            </div>
            <div style={{ height: 6, background: PALETTE.border, borderRadius: 3, overflow: "hidden" }}>
              <div style={{ height: "100%", borderRadius: 3, width: (parseFloat(bid.offered) / parseFloat(bid.capacity) * 100) + "%", background: typeColor[bid.type] }} />
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
            <div style={{ display: "flex", gap: 12 }}>
              <span style={{ fontSize: 11, color: PALETTE.textMuted }}>👥 {bid.participants.toLocaleString()}</span>
              <span style={{ fontSize: 11, color: PALETTE.textMuted }}>📍 {bid.zone}</span>
            </div>
            {bid.yourBid ? (
              <div style={{ background: PALETTE.successBg, color: PALETTE.success, borderRadius: 8, padding: "5px 12px", fontSize: 11, fontWeight: 700 }}>✓ Bid: {bid.yourBid}</div>
            ) : (
              <div style={{ background: PALETTE.accent, color: "white", borderRadius: 8, padding: "5px 14px", fontSize: 11, fontWeight: 700, cursor: "pointer" }}>Place Bid →</div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── P2P Map Sub-tab ── */
function P2PMarketContent() {
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [selectedPeer, setSelectedPeer] = useState(null);
  const [mapFilter, setMapFilter] = useState("all");

  /* Anonymized peers with approximate locations on a Manhattan-ish grid */
  const peers = [
    { id: "A7x", x: 58, y: 28, type: "sell", icon: "☀️", label: "Solar surplus", amount: "3.2 kWh", price: "$0.18/kWh", time: "Now – 4 PM", rating: 4.8, trades: 23 },
    { id: "K3m", x: 42, y: 42, type: "sell", icon: "🔋", label: "Battery export", amount: "5.0 kWh", price: "$0.15/kWh", time: "5 – 9 PM", rating: 4.9, trades: 41 },
    { id: "R9p", x: 72, y: 55, type: "buy", icon: "🚗", label: "EV charge needed", amount: "8.0 kWh", price: "$0.20/kWh", time: "Tonight 10 PM", rating: 4.6, trades: 12 },
    { id: "F2d", x: 30, y: 65, type: "sell", icon: "☀️", label: "Solar surplus", amount: "1.8 kWh", price: "$0.16/kWh", time: "Now – 3 PM", rating: 4.7, trades: 8 },
    { id: "W5j", x: 65, y: 38, type: "buy", icon: "❄️", label: "AC pre-cool", amount: "2.5 kWh", price: "$0.22/kWh", time: "Tomorrow 2 PM", rating: 4.5, trades: 5 },
    { id: "B8n", x: 50, y: 72, type: "sell", icon: "🔋", label: "Powerwall export", amount: "4.1 kWh", price: "$0.14/kWh", time: "6 – 10 PM", rating: 5.0, trades: 37 },
    { id: "T4v", x: 38, y: 22, type: "buy", icon: "🔌", label: "Appliance shift", amount: "1.5 kWh", price: "$0.19/kWh", time: "Today 3 PM", rating: 4.4, trades: 3 },
    { id: "M1q", x: 78, y: 75, type: "sell", icon: "☀️", label: "Solar surplus", amount: "6.2 kWh", price: "$0.12/kWh", time: "Now – 5 PM", rating: 4.9, trades: 56 },
    { id: "H6c", x: 25, y: 48, type: "buy", icon: "🚗", label: "EV charge needed", amount: "12 kWh", price: "$0.21/kWh", time: "Tonight 11 PM", rating: 4.3, trades: 9 },
    { id: "P0s", x: 55, y: 85, type: "sell", icon: "🔋", label: "Battery export", amount: "2.8 kWh", price: "$0.17/kWh", time: "7 – 11 PM", rating: 4.7, trades: 19 },
  ];

  /* Heatmap blobs — areas of high demand activity */
  const heatzones = [
    { cx: 55, cy: 40, r: 22, intensity: 0.9 },
    { cx: 35, cy: 60, r: 16, intensity: 0.6 },
    { cx: 72, cy: 70, r: 20, intensity: 0.75 },
    { cx: 45, cy: 25, r: 14, intensity: 0.45 },
    { cx: 68, cy: 30, r: 12, intensity: 0.35 },
    { cx: 28, cy: 38, r: 10, intensity: 0.3 },
    { cx: 60, cy: 82, r: 15, intensity: 0.55 },
  ];

  const filteredPeers = mapFilter === "all" ? peers : peers.filter(p => p.type === mapFilter);

  return (
    <div>
      {/* P2P Stats Banner */}
      <div style={{ background: "linear-gradient(135deg, #1B4332, #2D6A4F)", borderRadius: 20, padding: 20, color: "white", marginBottom: 16, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -15, top: -15, width: 70, height: 70, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1, opacity: 0.7 }}>Peer-to-Peer Market · Your Area</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 8 }}>
          <div>
            <div style={{ fontSize: 26, fontWeight: 800 }}>23 <span style={{ fontSize: 14, fontWeight: 600, opacity: 0.7 }}>active peers</span></div>
            <div style={{ fontSize: 11, opacity: 0.7 }}>Within 0.5 mi radius</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#52B788" }}>● Active</div>
            <div style={{ fontSize: 11, opacity: 0.7 }}>Market open</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
          {[{ label: "Selling", val: "14" }, { label: "Buying", val: "9" }, { label: "Your Trades", val: "7" }].map((s, i) => (
            <div key={i} style={{ flex: 1, background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: "8px 10px", textAlign: "center" }}>
              <div style={{ fontSize: 9, opacity: 0.6, textTransform: "uppercase", letterSpacing: 0.5 }}>{s.label}</div>
              <div style={{ fontSize: 16, fontWeight: 800, marginTop: 2 }}>{s.val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Map Controls */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <div style={{ display: "flex", gap: 6 }}>
          {[{k:"all",l:"All"},{k:"sell",l:"Selling"},{k:"buy",l:"Buying"}].map(f => (
            <button key={f.k} onClick={() => { setMapFilter(f.k); setSelectedPeer(null); }} style={{
              background: mapFilter === f.k ? (f.k === "sell" ? PALETTE.success : f.k === "buy" ? PALETTE.info : PALETTE.accent) : "transparent",
              color: mapFilter === f.k ? "white" : PALETTE.textMuted,
              border: "1.5px solid " + (mapFilter === f.k ? "transparent" : PALETTE.border),
              borderRadius: 16, padding: "4px 12px", fontSize: 11, fontWeight: 600, cursor: "pointer",
            }}>{f.l}</button>
          ))}
        </div>
        <button onClick={() => setShowHeatmap(!showHeatmap)} style={{
          background: showHeatmap ? AMBER[100] : "transparent",
          border: "1.5px solid " + (showHeatmap ? AMBER[300] : PALETTE.border),
          borderRadius: 16, padding: "4px 10px", fontSize: 10, fontWeight: 600, cursor: "pointer",
          color: showHeatmap ? AMBER[800] : PALETTE.textMuted, display: "flex", alignItems: "center", gap: 4,
        }}>
          <span style={{ fontSize: 12 }}>🌡️</span> Heatmap
        </button>
      </div>

      {/* ── Interactive Map ── */}
      <div style={{ background: PALETTE.card, borderRadius: 18, border: "1px solid "+PALETTE.border, overflow: "hidden", marginBottom: 12, position: "relative" }}>
        <svg viewBox="0 0 100 100" style={{ width: "100%", height: 300, display: "block" }}>
          {/* Map background — street grid */}
          <rect width="100" height="100" fill="#F7F3EC" />

          {/* Parks / green areas */}
          <rect x="42" y="12" width="18" height="35" rx="3" fill="#D4E8D0" opacity="0.5" />
          <rect x="15" y="70" width="10" height="12" rx="2" fill="#D4E8D0" opacity="0.4" />

          {/* Major streets — horizontal */}
          {[10,20,30,40,50,60,70,80,90].map(y => (
            <line key={"h"+y} x1="0" y1={y} x2="100" y2={y} stroke="#E4DDD0" strokeWidth="0.4" />
          ))}
          {/* Major streets — vertical */}
          {[12,22,32,42,52,62,72,82].map(x => (
            <line key={"v"+x} x1={x} y1="0" x2={x} y2="100" stroke="#E4DDD0" strokeWidth="0.4" />
          ))}
          {/* Avenues — thicker */}
          {[22,42,62,82].map(x => (
            <line key={"av"+x} x1={x} y1="0" x2={x} y2="100" stroke="#DDD6C8" strokeWidth="0.8" />
          ))}
          {/* Broadway diagonal */}
          <line x1="35" y1="0" x2="55" y2="100" stroke="#DDD6C8" strokeWidth="0.7" />

          {/* Blocks */}
          {[0,1,2,3,4,5,6,7].map(row =>
            [0,1,2,3,4,5,6].map(col => {
              const bx = 14 + col * 10.5;
              const by = 4 + row * 11;
              if (bx > 40 && bx < 62 && by > 10 && by < 48) return null; // park hole
              return <rect key={row+"-"+col} x={bx} y={by} width="8" height="8" rx="1" fill="#EDE8DF" opacity="0.6" />;
            })
          )}

          {/* Area labels */}
          <text x="51" y="32" textAnchor="middle" fontSize="3.2" fill="#A8C4A0" fontWeight="700" opacity="0.7">PARK</text>
          <text x="20" y="18" textAnchor="middle" fontSize="2.2" fill="#C4B99A" fontWeight="600" opacity="0.5">UWS</text>
          <text x="78" y="18" textAnchor="middle" fontSize="2.2" fill="#C4B99A" fontWeight="600" opacity="0.5">UES</text>
          <text x="50" y="58" textAnchor="middle" fontSize="2.2" fill="#C4B99A" fontWeight="600" opacity="0.5">MIDTOWN</text>
          <text x="35" y="82" textAnchor="middle" fontSize="2.2" fill="#C4B99A" fontWeight="600" opacity="0.5">CHELSEA</text>
          <text x="70" y="85" textAnchor="middle" fontSize="2.2" fill="#C4B99A" fontWeight="600" opacity="0.5">GRAMERCY</text>

          {/* Heatmap overlay */}
          {showHeatmap && (
            <g>
              <defs>
                <radialGradient id="hg1"><stop offset="0%" stopColor="#FF6B6B" stopOpacity="0.35"/><stop offset="100%" stopColor="#FF6B6B" stopOpacity="0"/></radialGradient>
                <radialGradient id="hg2"><stop offset="0%" stopColor="#F5A623" stopOpacity="0.3"/><stop offset="100%" stopColor="#F5A623" stopOpacity="0"/></radialGradient>
                <radialGradient id="hg3"><stop offset="0%" stopColor="#FF6B6B" stopOpacity="0.25"/><stop offset="100%" stopColor="#FF6B6B" stopOpacity="0"/></radialGradient>
              </defs>
              {heatzones.map((hz, i) => (
                <circle key={"hz"+i} cx={hz.cx} cy={hz.cy} r={hz.r}
                  fill={"url(#hg"+(hz.intensity > 0.7 ? "1" : hz.intensity > 0.5 ? "2" : "3")+")"}
                  opacity={0.5 + hz.intensity * 0.5}
                />
              ))}
            </g>
          )}

          {/* Your location */}
          <circle cx="50" cy="52" r="3.5" fill={PALETTE.accent} opacity="0.15" />
          <circle cx="50" cy="52" r="2" fill={PALETTE.accent} opacity="0.3" />
          <circle cx="50" cy="52" r="1" fill={PALETTE.accent} />
          <text x="50" y="57" textAnchor="middle" fontSize="2" fill={PALETTE.accent} fontWeight="700">YOU</text>

          {/* Peer markers */}
          {filteredPeers.map((p) => {
            const isSel = selectedPeer && selectedPeer.id === p.id;
            const color = p.type === "sell" ? PALETTE.success : PALETTE.info;
            return (
              <g key={p.id} onClick={() => setSelectedPeer(isSel ? null : p)} style={{ cursor: "pointer" }}>
                {/* Pulse ring for selected */}
                {isSel && <circle cx={p.x} cy={p.y} r="5" fill={color} opacity="0.15">
                  <animate attributeName="r" values="4;7;4" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.2;0.05;0.2" dur="2s" repeatCount="indefinite" />
                </circle>}
                {/* Outer ring */}
                <circle cx={p.x} cy={p.y} r={isSel ? "3.5" : "2.8"} fill="white" stroke={color} strokeWidth={isSel ? "0.8" : "0.5"} />
                {/* Inner dot */}
                <circle cx={p.x} cy={p.y} r={isSel ? "2.2" : "1.6"} fill={color} opacity="0.85" />
                {/* Type indicator */}
                <text x={p.x} y={p.y + 0.6} textAnchor="middle" fontSize={isSel ? "2.4" : "2"} fill="white" fontWeight="800">
                  {p.type === "sell" ? "S" : "B"}
                </text>
                {/* ID label */}
                <text x={p.x} y={p.y - 4} textAnchor="middle" fontSize="1.8" fill={PALETTE.textMuted} fontWeight="600">
                  #{p.id}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Map legend */}
        <div style={{ position: "absolute", bottom: 8, left: 8, display: "flex", gap: 8 }}>
          <div style={{ background: "rgba(255,255,255,0.92)", backdropFilter: "blur(8px)", borderRadius: 8, padding: "4px 8px", display: "flex", alignItems: "center", gap: 4, fontSize: 9, color: PALETTE.textMuted, fontWeight: 600, border: "1px solid "+PALETTE.border }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: PALETTE.success }} /> Selling
          </div>
          <div style={{ background: "rgba(255,255,255,0.92)", backdropFilter: "blur(8px)", borderRadius: 8, padding: "4px 8px", display: "flex", alignItems: "center", gap: 4, fontSize: 9, color: PALETTE.textMuted, fontWeight: 600, border: "1px solid "+PALETTE.border }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: PALETTE.info }} /> Buying
          </div>
        </div>
        {showHeatmap && (
          <div style={{ position: "absolute", bottom: 8, right: 8, background: "rgba(255,255,255,0.92)", backdropFilter: "blur(8px)", borderRadius: 8, padding: "4px 8px", display: "flex", alignItems: "center", gap: 4, fontSize: 9, color: PALETTE.textMuted, fontWeight: 600, border: "1px solid "+PALETTE.border }}>
            <div style={{ width: 32, height: 6, borderRadius: 3, background: "linear-gradient(90deg, #F5A62330, #FF6B6B)" }} /> Demand
          </div>
        )}
      </div>

      {/* Privacy notice */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, background: PALETTE.cardAlt, border: "1px solid "+PALETTE.border, borderRadius: 10, padding: "8px 12px", marginBottom: 14 }}>
        <span style={{ fontSize: 14 }}>🔒</span>
        <span style={{ fontSize: 10, color: PALETTE.textMuted, lineHeight: 1.4 }}>All identities are anonymous. Peers are shown as approximate zones, not exact locations. Transactions are settled through Gridaffe — no personal info is shared.</span>
      </div>

      {/* Selected Peer Detail Card */}
      {selectedPeer && (
        <div style={{ background: PALETTE.card, borderRadius: 16, padding: 16, border: "1.5px solid "+(selectedPeer.type === "sell" ? PALETTE.success+"60" : PALETTE.info+"60"), marginBottom: 12, borderLeft: "4px solid "+(selectedPeer.type === "sell" ? PALETTE.success : PALETTE.info) }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: selectedPeer.type === "sell" ? PALETTE.successBg : PALETTE.infoBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{selectedPeer.icon}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: PALETTE.text }}>{selectedPeer.label}</div>
                <div style={{ fontSize: 11, color: PALETTE.textMuted }}>Peer #{selectedPeer.id} · {selectedPeer.time}</div>
              </div>
            </div>
            <div style={{ background: selectedPeer.type === "sell" ? PALETTE.successBg : PALETTE.infoBg, color: selectedPeer.type === "sell" ? PALETTE.success : PALETTE.info, borderRadius: 8, padding: "4px 10px", fontSize: 12, fontWeight: 800 }}>{selectedPeer.type === "sell" ? "SELL" : "BUY"}</div>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
            {[
              { label: "Amount", val: selectedPeer.amount },
              { label: "Price", val: selectedPeer.price },
              { label: "Rating", val: "⭐ " + selectedPeer.rating },
              { label: "Trades", val: "" + selectedPeer.trades },
            ].map((s, i) => (
              <div key={i} style={{ flex: 1, background: PALETTE.cardAlt, borderRadius: 10, padding: "8px 6px", textAlign: "center" }}>
                <div style={{ fontSize: 8, color: PALETTE.textMuted, textTransform: "uppercase", letterSpacing: 0.5 }}>{s.label}</div>
                <div style={{ fontSize: 12, fontWeight: 800, color: PALETTE.text, marginTop: 2 }}>{s.val}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <button style={{ flex: 1, background: selectedPeer.type === "sell" ? PALETTE.success : PALETTE.info, color: "white", border: "none", borderRadius: 10, padding: "10px 0", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
              {selectedPeer.type === "sell" ? "Buy This Energy →" : "Offer Your Energy →"}
            </button>
            <button onClick={() => setSelectedPeer(null)} style={{ width: 42, background: PALETTE.cardAlt, border: "1px solid "+PALETTE.border, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 16 }}>✕</button>
          </div>
        </div>
      )}

      {/* Nearby Offers List */}
      <div style={{ fontSize: 14, fontWeight: 700, color: PALETTE.text, marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
        <span>Nearby Offers</span>
        <span style={{ fontSize: 10, color: PALETTE.textMuted, fontWeight: 500 }}>· tap map pins for details</span>
      </div>
      {filteredPeers.slice(0, 4).map((p, i) => (
        <div key={p.id} onClick={() => setSelectedPeer(p)} style={{
          display: "flex", alignItems: "center", gap: 12, padding: "11px 14px",
          background: selectedPeer && selectedPeer.id === p.id ? (p.type === "sell" ? PALETTE.successBg+"80" : PALETTE.infoBg+"80") : PALETTE.card,
          border: "1px solid "+(selectedPeer && selectedPeer.id === p.id ? (p.type === "sell" ? PALETTE.success+"40" : PALETTE.info+"40") : PALETTE.border),
          borderRadius: 14, marginBottom: 8, cursor: "pointer", transition: "all 0.2s",
        }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: p.type === "sell" ? PALETTE.successBg : PALETTE.infoBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{p.icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: PALETTE.text }}>#{p.id} · {p.label}</div>
            <div style={{ fontSize: 11, color: PALETTE.textMuted }}>{p.amount} · {p.time}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: p.type === "sell" ? PALETTE.success : PALETTE.info }}>{p.price}</div>
            <div style={{ fontSize: 10, color: PALETTE.textMuted }}>⭐ {p.rating}</div>
          </div>
        </div>
      ))}

      {/* Create Offer CTA */}
      <div style={{ background: "linear-gradient(135deg, "+AMBER[100]+", "+AMBER[50]+")", border: "1.5px solid "+AMBER[200], borderRadius: 16, padding: 16, marginTop: 4, display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 44, height: 44, borderRadius: 14, background: "linear-gradient(135deg, "+AMBER[400]+", "+AMBER[500]+")", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>➕</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: PALETTE.text }}>Create Your Offer</div>
          <div style={{ fontSize: 11, color: PALETTE.textMuted }}>Sell surplus energy or request from neighbors</div>
        </div>
        <div style={{ color: PALETTE.accent, fontWeight: 700, fontSize: 11 }}>Start →</div>
      </div>
    </div>
  );
}

/* ── Main Market Tab with subtab toggle ── */
function BiddingTab() {
  const [subTab, setSubTab] = useState("flex");

  return (
    <div style={{ padding: "0 16px 24px" }}>
      {/* Subtab Toggle */}
      <div style={{ display: "flex", background: PALETTE.cardAlt, borderRadius: 14, padding: 3, marginBottom: 16, border: "1px solid "+PALETTE.border }}>
        {[{ k: "flex", l: "⚡ Flex Market" }, { k: "p2p", l: "🤝 P2P Market" }].map(t => (
          <button key={t.k} onClick={() => setSubTab(t.k)} style={{
            flex: 1, padding: "10px 0", borderRadius: 11, border: "none", cursor: "pointer",
            background: subTab === t.k ? PALETTE.card : "transparent",
            color: subTab === t.k ? PALETTE.text : PALETTE.textMuted,
            fontSize: 13, fontWeight: subTab === t.k ? 700 : 500,
            fontFamily: "inherit",
            boxShadow: subTab === t.k ? "0 2px 8px "+PALETTE.shadow : "none",
            transition: "all 0.2s ease",
          }}>{t.l}</button>
        ))}
      </div>

      {subTab === "flex" ? <FlexMarketContent /> : <P2PMarketContent />}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   LEAGUE TAB
   ═══════════════════════════════════════════════ */
function LeagueTab() {
  const leaderboard = [
    { rank: 1, name: "GridMaster_Mike", avatar: "🦒", points: 12450, zone: "Zone J", streak: 34, change: 0 },
    { rank: 2, name: "EcoSarah_NYC", avatar: "🌿", points: 11280, zone: "Zone J", streak: 28, change: 1 },
    { rank: 3, name: "VoltVicky", avatar: "⚡", points: 10990, zone: "Zone J", streak: 22, change: -1 },
    { rank: 4, name: "WattWizard", avatar: "🧙", points: 9870, zone: "Zone K", streak: 19, change: 2 },
    { rank: 5, name: "PowerPete", avatar: "💪", points: 9340, zone: "Zone J", streak: 15, change: 0 },
    { rank: 6, name: "FlexQueen", avatar: "👑", points: 8920, zone: "Zone G", streak: 12, change: 3 },
    { rank: 7, name: "SolarSteve", avatar: "☀️", points: 8100, zone: "Zone K", streak: 11, change: -2 },
    { rank: 8, name: "GridGuru99", avatar: "🔮", points: 7650, zone: "Zone J", streak: 8, change: 1 },
  ];
  const me = { rank: 23, name: "You", avatar: "🦊", points: 2340, zone: "Zone J", streak: 7, change: 4 };

  const getRankStyle = (rank) => {
    if (rank === 1) return { bg: "linear-gradient(135deg, #FFD700, #FFA500)", color: "white", medal: "🥇" };
    if (rank === 2) return { bg: "linear-gradient(135deg, #C0C0C0, #A8A8A8)", color: "white", medal: "🥈" };
    if (rank === 3) return { bg: "linear-gradient(135deg, #CD7F32, #B87333)", color: "white", medal: "🥉" };
    return { bg: PALETTE.card, color: PALETTE.text, medal: null };
  };

  return (
    <div style={{ padding: "0 16px 24px" }}>
      {/* League Header */}
      <div style={{ background: "linear-gradient(135deg, "+AMBER[400]+", "+AMBER[600]+")", borderRadius: 20, padding: 20, color: "white", marginBottom: 16, textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: -20, bottom: -20, width: 80, height: 80, borderRadius: "50%", background: "rgba(255,255,255,0.1)" }} />
        <div style={{ position: "absolute", right: -10, top: -10, width: 50, height: 50, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 1.5, opacity: 0.8 }}>NYISO Zone J League</div>
          <div style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>⚡ Gold Division</div>
          <div style={{ fontSize: 12, opacity: 0.8, marginTop: 4 }}>Season ends in 18 days</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 14 }}>
            {[{ val: "#23", label: "Your rank" }, { val: "↑ 4", label: "This week" }, { val: "7 🔥", label: "Day streak" }].map((s, i) => (
              <div key={i}>
                <div style={{ fontSize: 20, fontWeight: 800 }}>{s.val}</div>
                <div style={{ fontSize: 10, opacity: 0.7 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Promotion Zone */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10, padding: "0 4px" }}>
        <div style={{ height: 1, flex: 1, background: PALETTE.success + "40" }} />
        <span style={{ fontSize: 10, color: PALETTE.success, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>↑ Promotion Zone</span>
        <div style={{ height: 1, flex: 1, background: PALETTE.success + "40" }} />
      </div>

      {/* Leaderboard */}
      {leaderboard.map((user, i) => {
        const rs = getRankStyle(user.rank);
        return (
          <div key={i} style={{ background: rs.medal ? rs.bg : PALETTE.card, borderRadius: 14, padding: "12px 14px", marginBottom: 8, display: "flex", alignItems: "center", gap: 12, border: rs.medal ? "none" : "1px solid "+PALETTE.border, color: rs.color }}>
            <div style={{ width: 28, fontSize: rs.medal ? 20 : 14, fontWeight: 800, textAlign: "center", color: rs.medal ? undefined : PALETTE.textMuted }}>{rs.medal || user.rank}</div>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: rs.medal ? "rgba(255,255,255,0.25)" : PALETTE.cardAlt, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{user.avatar}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{user.name}</div>
              <div style={{ fontSize: 10, opacity: 0.7 }}>{user.zone} · {user.streak}🔥 streak</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 15, fontWeight: 800 }}>{user.points.toLocaleString()}</div>
              <div style={{ fontSize: 10, opacity: 0.7, color: user.change > 0 ? (rs.medal ? "#AAFFAA" : PALETTE.success) : user.change < 0 ? PALETTE.danger : undefined }}>
                {user.change > 0 ? "↑"+user.change : user.change < 0 ? "↓"+Math.abs(user.change) : "—"}
              </div>
            </div>
          </div>
        );
      })}

      <div style={{ textAlign: "center", padding: "8px 0", color: PALETTE.textMuted, fontSize: 11 }}>· · ·</div>

      {/* You */}
      <div style={{ background: PALETTE.cardAlt, borderRadius: 14, padding: "12px 14px", display: "flex", alignItems: "center", gap: 12, border: "2px solid "+PALETTE.accent }}>
        <div style={{ width: 28, fontSize: 14, fontWeight: 800, color: PALETTE.accent, textAlign: "center" }}>{me.rank}</div>
        <div style={{ width: 40, height: 40, borderRadius: 12, background: AMBER[200], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{me.avatar}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: PALETTE.text }}>{me.name}</div>
          <div style={{ fontSize: 10, color: PALETTE.textMuted }}>{me.zone} · {me.streak}🔥 streak</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: PALETTE.accent }}>{me.points.toLocaleString()}</div>
          <div style={{ fontSize: 10, color: PALETTE.success, fontWeight: 600 }}>↑{me.change}</div>
        </div>
      </div>

      {/* Prize */}
      <div style={{ background: "linear-gradient(135deg, "+AMBER[100]+", "+AMBER[50]+")", borderRadius: 16, padding: 16, marginTop: 16, border: "1px solid "+AMBER[200], display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ fontSize: 32 }}>🏆</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: PALETTE.text }}>Weekly Prize Pool</div>
          <div style={{ fontSize: 11, color: PALETTE.textMuted }}>Top 3 split $150 in bill credits</div>
        </div>
        <div style={{ fontSize: 11, color: PALETTE.accent, fontWeight: 700 }}>Details →</div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   GAMES TAB
   ═══════════════════════════════════════════════ */
function GamesTab() {
  const [scratchRevealed, setScratchRevealed] = useState(false);

  return (
    <div style={{ padding: "0 16px 24px" }}>
      {/* Tokens */}
      <div style={{ background: "linear-gradient(135deg, "+PALETTE.purple+", #7B4FD0)", borderRadius: 20, padding: 20, color: "white", marginBottom: 16, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: 10, top: 10, fontSize: 60, opacity: 0.15 }}>🎮</div>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1, opacity: 0.7 }}>Game Tokens</div>
        <div style={{ fontSize: 36, fontWeight: 800, marginTop: 4 }}>🎟️ 14</div>
        <div style={{ fontSize: 12, opacity: 0.8, marginTop: 4 }}>Earn tokens by participating in DR events</div>
        <div style={{ display: "inline-block", background: "rgba(255,255,255,0.2)", borderRadius: 8, padding: "6px 14px", marginTop: 10, fontSize: 12, fontWeight: 600 }}>1 DR event = 2 tokens</div>
      </div>

      {/* Scratch Card */}
      <div style={{ background: PALETTE.card, borderRadius: 16, padding: 16, marginBottom: 12, border: "1px solid "+PALETTE.border }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: PALETTE.text }}>Daily Scratch Card</div>
            <div style={{ fontSize: 11, color: PALETTE.textMuted }}>You earned this from yesterday's peak event!</div>
          </div>
          <div style={{ fontSize: 10, color: PALETTE.success, fontWeight: 600, background: PALETTE.successBg, padding: "3px 8px", borderRadius: 6 }}>FREE</div>
        </div>
        <div onClick={() => setScratchRevealed(true)} style={{
          height: 80, borderRadius: 12, cursor: "pointer",
          background: scratchRevealed ? "linear-gradient(135deg, "+PALETTE.successBg+", #d4fde0)" : "repeating-linear-gradient(45deg, "+AMBER[200]+", "+AMBER[200]+" 10px, "+AMBER[300]+" 10px, "+AMBER[300]+" 20px)",
          display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s ease",
        }}>
          {scratchRevealed ? (
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 28 }}>🎉</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: PALETTE.success }}>$0.50 Bill Credit!</div>
            </div>
          ) : (
            <div style={{ textAlign: "center", color: AMBER[700] }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>Tap to scratch!</div>
              <div style={{ fontSize: 11, opacity: 0.7 }}>Win up to $5.00 in credits</div>
            </div>
          )}
        </div>
      </div>

      {/* Games Grid */}
      <div style={{ fontSize: 15, fontWeight: 700, color: PALETTE.text, marginBottom: 12 }}>Mini Games</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {[
          { icon: "🎡", title: "Spin the Wheel", desc: "Spin for bill credits", cost: "2 tokens", color: "linear-gradient(135deg, #FF9A56, #FF6B6B)" },
          { icon: "🧩", title: "Grid Trivia", desc: "Test your energy IQ", cost: "1 token", color: "linear-gradient(135deg, #56B4FF, #5B7FED)" },
          { icon: "⏱️", title: "Peak or Off-Peak", desc: "Guess the price!", cost: "1 token", color: "linear-gradient(135deg, #56D4A5, #34C759)" },
          { icon: "🎰", title: "Lucky Load", desc: "Match 3 appliances", cost: "3 tokens", color: "linear-gradient(135deg, "+AMBER[400]+", "+AMBER[600]+")" },
        ].map((game, i) => (
          <div key={i} style={{ borderRadius: 16, padding: 16, color: "white", background: game.color, cursor: "pointer", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", right: -5, bottom: -5, fontSize: 50, opacity: 0.15 }}>{game.icon}</div>
            <div style={{ fontSize: 30, marginBottom: 8 }}>{game.icon}</div>
            <div style={{ fontSize: 14, fontWeight: 800 }}>{game.title}</div>
            <div style={{ fontSize: 11, opacity: 0.85, marginTop: 2 }}>{game.desc}</div>
            <div style={{ display: "inline-block", marginTop: 8, background: "rgba(255,255,255,0.25)", borderRadius: 6, padding: "3px 8px", fontSize: 10, fontWeight: 700 }}>🎟️ {game.cost}</div>
          </div>
        ))}
      </div>

      {/* Recent Wins */}
      <div style={{ marginTop: 20 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: PALETTE.text, marginBottom: 12 }}>Recent Wins</div>
        {[
          { game: "Spin the Wheel", prize: "$1.00 credit", time: "2h ago", icon: "🎡" },
          { game: "Grid Trivia", prize: "50 bonus pts", time: "Yesterday", icon: "🧩" },
          { game: "Daily Scratch", prize: "$0.25 credit", time: "2 days ago", icon: "🎟️" },
        ].map((w, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < 2 ? "1px solid "+PALETTE.border : "none" }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: PALETTE.cardAlt, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{w.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: PALETTE.text }}>{w.game}</div>
              <div style={{ fontSize: 11, color: PALETTE.textMuted }}>{w.time}</div>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: PALETTE.success }}>{w.prize}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   SETTINGS TAB
   ═══════════════════════════════════════════════ */
function SettingsTab() {
  return (
    <div style={{ padding: "0 16px 24px" }}>
      {/* Profile */}
      <div style={{ background: PALETTE.card, borderRadius: 20, padding: 24, border: "1px solid "+PALETTE.border, textAlign: "center", marginBottom: 20 }}>
        <div style={{ width: 72, height: 72, borderRadius: 20, margin: "0 auto 12px", background: "linear-gradient(135deg, "+AMBER[300]+", "+AMBER[400]+")", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, boxShadow: "0 4px 20px "+AMBER[300]+"50" }}>🦊</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: PALETTE.text }}>Sarah Johnson</div>
        <div style={{ fontSize: 12, color: PALETTE.textMuted, marginTop: 2 }}>NYISO Zone J · NYC, Manhattan</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 16 }}>
          {[{ label: "Member since", val: "Mar 2025" }, { label: "DR events", val: "47" }, { label: "Total saved", val: "$312" }].map((s, i) => (
            <div key={i}>
              <div style={{ fontSize: 16, fontWeight: 800, color: PALETTE.accent }}>{s.val}</div>
              <div style={{ fontSize: 10, color: PALETTE.textMuted }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Settings Groups */}
      {[
        { title: "Account", items: [
          { icon: "👤", label: "Personal Information" },
          { icon: "🏠", label: "Utility Account", sub: "ConEd · Acct #****4821" },
          { icon: "📍", label: "Service Address", sub: "142 W 57th St, Apt 12B" },
        ]},
        { title: "Preferences", items: [
          { icon: "🔔", label: "Notifications", sub: "DR events, rewards, league" },
          { icon: "🤖", label: "Auto-Response", sub: "Auto-bid on qualifying events" },
          { icon: "🌡️", label: "Comfort Limits", sub: "Min 68°F / Max 78°F" },
          { icon: "🔌", label: "Device Settings", sub: "4 devices connected" },
        ]},
        { title: "Rewards", items: [
          { icon: "💳", label: "Payout Method", sub: "Bill credit (automatic)" },
          { icon: "📊", label: "Earnings History" },
          { icon: "🎁", label: "Referral Program", sub: "Earn $25 per referral" },
        ]},
      ].map((group, gi) => (
        <div key={gi} style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: PALETTE.textMuted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8, paddingLeft: 4 }}>{group.title}</div>
          <div style={{ background: PALETTE.card, borderRadius: 16, border: "1px solid "+PALETTE.border, overflow: "hidden" }}>
            {group.items.map((item, ii) => (
              <div key={ii} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderBottom: ii < group.items.length - 1 ? "1px solid "+PALETTE.border : "none", cursor: "pointer" }}>
                <span style={{ fontSize: 20 }}>{item.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: PALETTE.text }}>{item.label}</div>
                  {item.sub && <div style={{ fontSize: 11, color: PALETTE.textMuted, marginTop: 1 }}>{item.sub}</div>}
                </div>
                <span style={{ color: PALETTE.textMuted }}>{Icons.chevron}</span>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div style={{ textAlign: "center", padding: "10px 0 20px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginBottom: 8 }}>
          <GiraffeLogo size={20} />
          <span style={{ fontSize: 12, color: PALETTE.textMuted }}>Gridaffe v1.0.0</span>
        </div>
        <span style={{ fontSize: 11, color: PALETTE.textMuted, cursor: "pointer" }}>Log Out</span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════════ */
export default function GridaffeApp() {
  const [activeTab, setActiveTab] = useState(0);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [activeTab]);

  const tabs = [
    { icon: Icons.home, label: "Home" },
    { icon: Icons.bid, label: "Market" },
    { icon: Icons.trophy, label: "League" },
    { icon: Icons.game, label: "Games" },
    { icon: Icons.settings, label: "Settings" },
  ];
  const tabContent = [<HomeTab />, <BiddingTab />, <LeagueTab />, <GamesTab />, <SettingsTab />];
  const tabTitles = ["Dashboard", "Flexibility Market", "Community League", "Play & Earn", "Settings"];

  return (
    <div style={{ maxWidth: 390, margin: "0 auto", height: "100vh", background: PALETTE.bg, fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif", display: "flex", flexDirection: "column", overflow: "hidden", boxShadow: "0 0 60px rgba(0,0,0,0.12)" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      <style>{`
        * { -webkit-tap-highlight-color: transparent; }
        ::-webkit-scrollbar { width: 0; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
      `}</style>
      {/* Status Bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 20px 6px", fontSize: 12, fontWeight: 600, color: PALETTE.text }}>
        <span>9:41</span>
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          <svg width="16" height="12" viewBox="0 0 16 12"><rect x="0" y="6" width="3" height="6" rx="1" fill={PALETTE.text}/><rect x="4.5" y="4" width="3" height="8" rx="1" fill={PALETTE.text}/><rect x="9" y="1.5" width="3" height="10.5" rx="1" fill={PALETTE.text}/><rect x="13" y="0" width="3" height="12" rx="1" fill={PALETTE.text}/></svg>
          <svg width="24" height="12" viewBox="0 0 24 12"><rect x="0" y="0" width="21" height="12" rx="3" stroke={PALETTE.text} strokeWidth="1.5" fill="none"/><rect x="22" y="4" width="2" height="5" rx="1" fill={PALETTE.text}/><rect x="2" y="2" width="15" height="8" rx="1.5" fill={PALETTE.success}/></svg>
        </div>
      </div>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 16px 12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <GiraffeLogo size={32} />
          <div style={{ fontSize: 18, fontWeight: 900, color: PALETTE.text, letterSpacing: -0.5 }}>{tabTitles[activeTab]}</div>
        </div>
        <div style={{ width: 36, height: 36, borderRadius: 12, background: PALETTE.cardAlt, border: "1px solid "+PALETTE.border, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={PALETTE.text} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 01-3.46 0" /></svg>
          <div style={{ position: "absolute", top: -2, right: -2, width: 10, height: 10, borderRadius: "50%", background: PALETTE.danger, border: "2px solid "+PALETTE.bg }} />
        </div>
      </div>

      {/* Content */}
      <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", overflowX: "hidden" }}>
        {tabContent[activeTab]}
      </div>

      {/* Tab Bar */}
      <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", padding: "8px 8px 24px", background: PALETTE.card, borderTop: "1px solid "+PALETTE.border }}>
        {tabs.map((tab, i) => (
          <button key={i} onClick={() => setActiveTab(i)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, background: "none", border: "none", cursor: "pointer", padding: "4px 12px", color: activeTab === i ? PALETTE.accent : PALETTE.textMuted, transition: "all 0.2s ease", transform: activeTab === i ? "scale(1.08)" : "scale(1)" }}>
            <div style={{ position: "relative" }}>
              {tab.icon}
              {i === 3 && <div style={{ position: "absolute", top: -4, right: -8, background: PALETTE.danger, color: "white", fontSize: 8, fontWeight: 800, borderRadius: 6, padding: "1px 4px", minWidth: 14, textAlign: "center" }}>3</div>}
            </div>
            <span style={{ fontSize: 10, fontWeight: activeTab === i ? 700 : 500 }}>{tab.label}</span>
            {activeTab === i && <div style={{ width: 4, height: 4, borderRadius: 2, background: PALETTE.accent, marginTop: -1 }} />}
          </button>
        ))}
      </div>
    </div>
  );
}

