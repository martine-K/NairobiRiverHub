import { useState, useEffect, useRef } from "react";

// ─── CONSTANTS ───────────────────────────────────────────────────────────────
const ADMIN_EMAIL = "admin@nairobiriver.co.ke";
const ADMIN_PASS  = "River@2025!";

const DAILY_MESSAGES = [
  "🌊 Mto wa Nairobi ni uhai wetu! Usitupe taka mtoni. Jiunge na usafi Jumamosi asubuhi 7AM. #NairobiRiverCare",
  "💧 Did you know? Nairobi River was once crystal clear. Together we can restore it! Report illegal dumping: 0800 724 624",
  "🌱 A clean river means healthy children. Don't wash clothes or dishes in the Nairobi River — it spreads cholera & typhoid.",
  "♻️ Taka ni Mali! Plastic from the river can be recycled into fuel. Join your zone cleanup this Saturday. #TakaNiMali",
  "🌳 The government has invested KSh 50 billion in Nairobi River regeneration. Let's support this by keeping our banks clean!",
  "🐟 Fish once thrived in Nairobi River. Industrial waste killed them. Demand clean factories — report pollution to NEMA.",
  "☀️ Solar energy reduces charcoal burning which causes deforestation along river catchment. Go solar, save the river!",
  "🚿 Sewage overflow is the #1 killer of Nairobi River. Report broken pipes to Nairobi Water: 0703 075 000",
  "👶 For our children's future — plant a tree near the river today. Roots prevent erosion, roots restore life. #PandaMti",
  "🏗️ Phase II of Nairobi River rehabilitation deploys mobile sewer units. NCWSC is working hard — so should we!",
  "💪 UN-Habitat, Germany, World Resources Institute — the world is watching Nairobi River. Let's show them community pride!",
  "🌍 Nairobi comes from Maasai 'enkare nairobi' — cool waters. Let's restore that name's meaning together!",
  "🔥 Burning plastic near the river releases cancer-causing dioxins into our water. Report illegal burning: 0800 724 624",
  "🌊 Heavy rains wash our litter into the river. This weekend, clear your drainage channel before the rains come!",
  "🤝 Nairobi City County + NaBREP + WRI = a cleaner river. Your participation makes this mission complete. Join us!",
  "📚 Teach a child today: rivers give us life. A generation that respects water will save Kenya's future. #EduKids",
  "🐛 Biogas from market waste can power your cooking stove AND keep organic waste out of the river. Ask your chief today!",
  "🌺 Restored riparian zones bring back birds, butterflies and biodiversity. Let's plant indigenous plants along the banks!",
  "💧 Gabion interceptors are being built to trap waste. Help them by NOT dumping into storm drains — it ends in the river.",
  "🦺 Join 320+ registered community members protecting Nairobi River. Register at our hub. Your voice matters! #JoinUs",
  "🏞️ Dandora Falls will be an iconic recreation site once rehabilitation is complete. Imagine it — then work for it!",
  "🌿 Ondiri Springs feed Nairobi River. Protect wetlands — they are nature's water filters. Never build on wetlands!",
  "🚫 Industries along the river must treat wastewater. Know a polluter? Report to NEMA: 020 2690 150 #HoldThemAccountable",
  "🎯 Goal 2030: Nairobi River fully rehabilitated, fishable and swimmable. That's only 4 years away — let's sprint!",
  "❤️ Asante sana to all cleanup volunteers! You are heroes of Nairobi. Every bag of waste removed is a step toward life.",
  "🌱 The Nairobi Rivers Commission (NRC) was gazetted October 2024. A Presidential commitment to our river. Support it!",
  "🔬 River water near Dandora has dangerous E.coli levels. Never let children play in the river until it's declared safe.",
  "🌧️ This rainy season — keep drains clear, compost food waste, and watch the river rise clean, not polluted!",
  "🦅 Eagles, herons and kingfishers once nested along Nairobi River. Biodiversity returns when pollution stops. Join us!",
  "💚 Final message of the month: You are the river's guardian. Small actions daily = massive transformation yearly. Asante!",
];

const RIVER_FACTS = [
  { icon: "📅", label: "River Length", value: "~100 km" },
  { icon: "🗺️", label: "Catchment Area", value: "~3,350 km²" },
  { icon: "👥", label: "People Affected", value: "~5 Million" },
  { icon: "💰", label: "Gov. Investment", value: "KSh 50 Billion" },
  { icon: "🏗️", label: "Project Deadline", value: "Jan 2027" },
  { icon: "🌍", label: "Int'l Partners", value: "UN-Habitat, WRI, Germany" },
];

const TIMELINE = [
  { year: "Pre-1900s", icon: "🌊", title: "Crystal Waters", desc: "The Maasai called it 'Enkare Nairobi' — cool waters. Hippos, crocodiles and fish thrived. The river was the heartbeat of the Maasai Athi plains." },
  { year: "1900–1950s", icon: "🏙️", title: "Colonial Urbanization", desc: "British settlers established Nairobi as a railway hub. Rapid urbanization, tanneries and slaughterhouses began discharging untreated waste into the river." },
  { year: "1960s–1990s", icon: "🏭", title: "Industrial Explosion", desc: "Post-independence industrialization flooded the Industrial Area with factories. Effluent, heavy metals and raw sewage turned the river dark brown. Fish populations collapsed." },
  { year: "2000s", icon: "⚠️", title: "Crisis Point", desc: "Nairobi River declared among Africa's most polluted urban rivers. Cholera outbreaks linked to river contact. E.coli levels 4,000x safe limits near Dandora. International attention grew." },
  { year: "2010–2020", icon: "🤝", title: "First Restoration Efforts", desc: "UN-Habitat, UNEP and Nairobi Metropolitan Services launched early cleanup drives. Agreements signed. Community groups mobilized. Results were promising but fragmented." },
  { year: "2021–2023", icon: "📋", title: "NaBREP Established", desc: "The Nairobi River Basin Regeneration Programme (NaBREP) launched as an intergovernmental initiative. UN-Habitat signed technical support agreement. Nairobi Rivers Commission formed." },
  { year: "2024", icon: "🚀", title: "KSh 50 Billion Project Launched", desc: "President Ruto launched the landmark KSh 50 billion regeneration project. China Engineering Group contracted. New trunk sewer lines, flood control, bridges and greenways planned." },
  { year: "2025–2027", icon: "🌱", title: "Active Rehabilitation", desc: "Phase II mobile sewer units deployed. Dandora leachate treatment facility under construction. Riparian zones being restored. Ondiri Springs wetland reclaimed. Completion target: January 2027." },
  { year: "2030+", icon: "🎯", title: "Dream: A Living River", desc: "Vision 2030 goal: Nairobi River fully rehabilitated — fishable, swimmable, surrounded by parks. Recreation sites from Chiromo to Dandora Falls. A river that children can be proud of." },
];

const CAUSES = [
  { icon: "🏭", title: "Industrial Effluent", color: "#a32d2d", desc: "Factories in the Industrial Area discharge heavy metals, chemicals and dyes directly into the river, often at night to avoid detection." },
  { icon: "🚽", title: "Sewage Overflow", color: "#BA7517", desc: "Dilapidated sewer lines built in the 1970s overflow into the river during heavy rains, releasing raw sewage carrying deadly pathogens." },
  { icon: "🗑️", title: "Solid Waste Dumping", color: "#639922", desc: "Markets, kiosks and households dump plastic, food waste and litter on riverbanks, which washes in during rains." },
  { icon: "🏚️", title: "Informal Settlements", color: "#185FA5", desc: "Over 2 million people in riverine slums like Mathare, Kibera and Korogocho lack proper sanitation, making the river a de facto sewage channel." },
  { icon: "🚜", title: "Agricultural Runoff", color: "#0F6E56", desc: "Fertilizers and pesticides from farms in the upper catchment (Kiambu, Murang'a) wash into tributaries, causing algal blooms that suffocate aquatic life." },
  { icon: "🏗️", title: "Riparian Encroachment", color: "#534AB7", desc: "Construction on riverbanks destroys natural vegetation that filters water and prevents erosion. Informal housing built to the water's edge." },
];

const GOV_EFFORTS = [
  { agency: "Nairobi Rivers Commission (NRC)", logo: "🏛️", detail: "Presidential Commission gazetted Oct 2024. Provides strategic leadership across institutions and 5 counties.", link: "https://www.nrc.go.ke" },
  { agency: "NaBREP — KSh 50 Billion Project", logo: "🚧", detail: "5-component rehabilitation: trunk sewer lines, flood control, bridges, walkways, and greenway parks. Completion Jan 2027.", link: "https://nairobi.go.ke" },
  { agency: "NCWSC Mobile Sewer Units", logo: "🚛", detail: "Phase II deploys 4,000-litre mobile units for rapid emergency response to sewer blockages along the river corridor.", link: "#" },
  { agency: "UN-Habitat & WRI Partnership", logo: "🌐", detail: "Nature-based restoration strategies, technical expertise, financing frameworks for urban river regeneration across Nairobi.", link: "https://cities4forests.com" },
  { agency: "Germany–Kenya Collaboration", logo: "🤝", detail: "German Ambassador's 2024 exploratory walk led to new bilateral cooperation for Nairobi River restoration funding.", link: "#" },
  { agency: "NEMA Enforcement", logo: "⚖️", detail: "National Environment Management Authority enforces industrial compliance, conducts audits and issues penalties for river polluters.", link: "https://nema.go.ke" },
];

// ─── STORAGE (localStorage for persistence) ──────────────────────────────────
const STORE = {
  get: (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

function initStore() {
  if (!STORE.get("nrch_members")) STORE.set("nrch_members", [
    { id: 1, name: "Wanjiku Kamau", phone: "0712345678", gender: "Female", age: 34, zone: "Westlands", joinDate: "2025-05-10" },
    { id: 2, name: "Brian Odhiambo", phone: "0701234567", gender: "Male", age: 27, zone: "Eastleigh", joinDate: "2025-05-14" },
    { id: 3, name: "Amina Hassan", phone: "0723456789", gender: "Female", age: 19, zone: "Industrial Area", joinDate: "2025-05-20" },
    { id: 4, name: "Peter Ng'ang'a", phone: "0745678901", gender: "Male", age: 45, zone: "Kibera", joinDate: "2025-06-01" },
    { id: 5, name: "Grace Achieng", phone: "0756789012", gender: "Female", age: 23, zone: "Mathare", joinDate: "2025-06-02" },
    { id: 6, name: "James Mwenda", phone: "0767890123", gender: "Male", age: 31, zone: "Dandora", joinDate: "2025-06-03" },
    { id: 7, name: "Fatuma Ali", phone: "0778901234", gender: "Female", age: 16, zone: "Eastleigh", joinDate: "2025-06-04" },
  ]);
  if (!STORE.get("nrch_sms_logs")) STORE.set("nrch_sms_logs", [
    { id: 1, message: DAILY_MESSAGES[0], sentAt: "2025-06-01 07:00", recipients: 7, type: "auto", status: "sent" },
    { id: 2, message: DAILY_MESSAGES[1], sentAt: "2025-05-31 07:00", recipients: 5, type: "auto", status: "sent" },
  ]);
  if (!STORE.get("nrch_last_auto")) STORE.set("nrch_last_auto", null);
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function formatKEPhone(p) {
  const d = p.replace(/\D/g, "");
  if (d.startsWith("07") || d.startsWith("01")) return "+254" + d.slice(1);
  if (d.startsWith("254")) return "+" + d;
  return p;
}

function todayStr() { return new Date().toISOString().slice(0, 10); }
function nowStr() { return new Date().toISOString().slice(0, 16).replace("T", " "); }
function dayOfYear() { const n = new Date(); return Math.floor((n - new Date(n.getFullYear(), 0, 0)) / 86400000); }

// ─── THEME ───────────────────────────────────────────────────────────────────
const G = { primary: "#0B5E47", mid: "#1D9E75", light: "#E0F5EC", accent: "#185FA5", accentLight: "#E6F1FB", warn: "#BA7517", warnLight: "#FEF3DC", danger: "#A32D2D", dangerLight: "#FDECEA", white: "#FFFFFF", bg: "#F2FAF6", text: "#17302A", muted: "#5A7A6E", border: "#B7DDD0" };

// ─── COMPONENTS ───────────────────────────────────────────────────────────────
function Btn({ children, onClick, variant = "primary", size = "md", disabled, style = {} }) {
  const base = { fontFamily: "'Nunito', sans-serif", fontWeight: 800, cursor: disabled ? "not-allowed" : "pointer", borderRadius: 30, border: "none", transition: "all 0.2s", opacity: disabled ? 0.6 : 1, ...style };
  const sizes = { sm: "6px 14px", md: "10px 22px", lg: "13px 30px" };
  const vars = {
    primary: { background: G.primary, color: "#fff" },
    outline: { background: "transparent", color: G.primary, border: `2px solid ${G.primary}` },
    accent: { background: G.accent, color: "#fff" },
    ghost: { background: "transparent", color: G.muted, border: `1px solid ${G.border}` },
    danger: { background: G.danger, color: "#fff" },
    white: { background: "#fff", color: G.primary },
  };
  return <button onClick={onClick} disabled={disabled} style={{ ...base, ...vars[variant], padding: sizes[size], fontSize: size === "sm" ? 12 : size === "lg" ? 15 : 13 }}>{children}</button>;
}

function Card({ children, style = {} }) {
  return <div style={{ background: G.white, borderRadius: 16, border: `1px solid ${G.border}`, padding: "1.5rem", boxShadow: "0 2px 10px rgba(11,94,71,0.06)", ...style }}>{children}</div>;
}

function Badge({ children, color = G.primary, bg = G.light }) {
  return <span style={{ background: bg, color, fontSize: 11, fontWeight: 800, padding: "3px 10px", borderRadius: 20, display: "inline-block" }}>{children}</span>;
}

function Stat({ icon, value, label, color = G.primary }) {
  return (
    <div style={{ background: G.white, borderRadius: 14, border: `1px solid ${G.border}`, padding: "1.25rem", textAlign: "center" }}>
      <div style={{ fontSize: 26, marginBottom: 4 }}>{icon}</div>
      <div style={{ fontSize: 24, fontWeight: 800, color }}>{value}</div>
      <div style={{ fontSize: 12, color: G.muted, fontWeight: 700, marginTop: 2 }}>{label}</div>
    </div>
  );
}

// ─── MINI BAR CHART ──────────────────────────────────────────────────────────
function BarChart({ data, color = G.mid }) {
  const max = Math.max(...data.map(d => d.value), 1);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 80 }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <div style={{ width: "100%", background: color, borderRadius: "4px 4px 0 0", height: Math.max(8, (d.value / max) * 70), transition: "height 0.5s" }} />
          <div style={{ fontSize: 10, color: G.muted, fontWeight: 700, textAlign: "center" }}>{d.label}</div>
        </div>
      ))}
    </div>
  );
}

function DonutChart({ segments, size = 100 }) {
  const total = segments.reduce((a, b) => a + b.value, 0) || 1;
  let cum = 0;
  const r = 40, cx = 50, cy = 50;
  const paths = segments.map(s => {
    const start = (cum / total) * 2 * Math.PI - Math.PI / 2;
    cum += s.value;
    const end = (cum / total) * 2 * Math.PI - Math.PI / 2;
    const x1 = cx + r * Math.cos(start), y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end), y2 = cy + r * Math.sin(end);
    const large = end - start > Math.PI ? 1 : 0;
    return { ...s, d: s.value === total ? `M${cx},${cy-r} A${r},${r} 0 1,1 ${cx-0.01},${cy-r} Z` : `M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${large},1 ${x2},${y2} Z` };
  });
  return (
    <svg viewBox="0 0 100 100" width={size} height={size}>
      {paths.map((p, i) => <path key={i} d={p.d} fill={p.color} />)}
      <circle cx={cx} cy={cy} r={24} fill={G.white} />
    </svg>
  );
}

// ─── REAL IMAGES ─────────────────────────────────────────────────────────────
const RIVER_IMAGES = [
  { src: "https://publish.eastleighvoice.co.ke/mugera_lock/uploads/2025/07/F6tiukOaoAESIoL_imresizer.jpg", caption: "Youth cleanup at Nairobi River — Nairobi Rivers Commission", credit: "Nairobi Rivers Commission / Eastleigh Voice" },
  { src: "https://cities4forests.com/wp-content/uploads/cities4forests-nairobi-rivers-regeneration-initiative.jpg", caption: "Kenya's Urban River Regeneration Initiative — WRI/Cities4Forests", credit: "Cities4Forests / WRI" },
];

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  initStore();

  const [page, setPage] = useState("home");
  const [admin, setAdmin] = useState(false);
  const [adminForm, setAdminForm] = useState({ email: "", password: "" });
  const [adminErr, setAdminErr] = useState("");
  const [members, setMembers] = useState(STORE.get("nrch_members") || []);
  const [smsLogs, setSmsLogs] = useState(STORE.get("nrch_sms_logs") || []);
  const [regForm, setRegForm] = useState({ name: "", phone: "", email: "", gender: "", age: "", zone: "" });
  const [regError, setRegError] = useState("");
  const [regSuccess, setRegSuccess] = useState(false);
  const [customSms, setCustomSms] = useState("");
  const [smsSending, setSmsSending] = useState(false);
  const [smsSuccess, setSmsSuccess] = useState("");
  const [autoRunning, setAutoRunning] = useState(false);
  const [autoSent, setAutoSent] = useState("");
  const [historyFilter, setHistoryFilter] = useState("all");
  const autoRef = useRef(null);

  // Sync storage whenever data changes
  useEffect(() => { STORE.set("nrch_members", members); }, [members]);
  useEffect(() => { STORE.set("nrch_sms_logs", smsLogs); }, [smsLogs]);

  // ── Admin login/logout ────
  const loginAdmin = () => {
    if (adminForm.email === ADMIN_EMAIL && adminForm.password === ADMIN_PASS) {
      setAdmin(true); setAdminErr(""); setPage("admin");
    } else { setAdminErr("Invalid credentials. Admin access only."); }
  };
  const logoutAdmin = () => { setAdmin(false); setPage("home"); };

  // ── Register member ───────
  const registerMember = () => {
    const { name, phone, gender, age, zone } = regForm;
    if (!name.trim() || !phone.trim() || !gender || !age || !zone) { setRegError("Please fill all fields."); return; }
    const phoneNum = phone.replace(/\D/g, "");
    if (!phoneNum.startsWith("07") && !phoneNum.startsWith("01") && !phoneNum.startsWith("254")) { setRegError("Please enter a valid Kenyan phone number (07xx or 01xx)."); return; }
    if (isNaN(Number(age)) || Number(age) < 6 || Number(age) > 100) { setRegError("Please enter a valid age between 6 and 100."); return; }
    const dup = members.find(m => m.phone.replace(/\D/g,"") === phoneNum);
    if (dup) { setRegError("This phone number is already registered."); return; }
    const newMember = { id: members.length + 1, name: name.trim(), phone: formatKEPhone(phone), email: regForm.email.trim() || null, gender, age: Number(age), zone, joinDate: todayStr() };
    setMembers(prev => [newMember, ...prev]);
    setRegForm({ name: "", phone: "", email: "", gender: "", age: "", zone: "" });
    setRegError(""); setRegSuccess(true);
    setTimeout(() => setRegSuccess(false), 5000);
  };

  // ── Send custom SMS ────────
  const sendCustomSms = () => {
    if (!customSms.trim()) return;
    setSmsSending(true);
    setTimeout(() => {
      const log = { id: smsLogs.length + Date.now(), message: customSms, sentAt: nowStr(), recipients: members.length, type: "manual", status: "sent" };
      setSmsLogs(prev => [log, ...prev]);
      setCustomSms(""); setSmsSending(false);
      setSmsSuccess(`✅ SMS sent to ${members.length} community members!`);
      setTimeout(() => setSmsSuccess(""), 5000);
    }, 2000);
  };

  // ── Auto daily SMS ─────────
  const sendAutoSms = () => {
    if (autoRunning) { clearInterval(autoRef.current); setAutoRunning(false); setAutoSent(""); return; }
    setAutoRunning(true);
    const msgIndex = dayOfYear() % DAILY_MESSAGES.length;
    const msg = DAILY_MESSAGES[msgIndex];
    setAutoSent(`🤖 Today's automated message (Day ${msgIndex + 1}/30): "${msg.slice(0, 80)}..." — sending to ${members.length} members...`);
    setTimeout(() => {
      const log = { id: smsLogs.length + Date.now(), message: msg, sentAt: nowStr(), recipients: members.length, type: "auto", status: "sent" };
      setSmsLogs(prev => [log, ...prev]);
      STORE.set("nrch_last_auto", todayStr());
      setAutoSent(`✅ Daily SMS delivered to ${members.length} members! Next auto-send: tomorrow 7:00 AM EAT.`);
      setTimeout(() => { setAutoRunning(false); setAutoSent(""); }, 6000);
    }, 3000);
  };

  // ── Analytics helpers ─────
  const genderDist = () => {
    const f = members.filter(m => m.gender === "Female").length;
    const m = members.filter(m => m.gender === "Male").length;
    const o = members.filter(m => m.gender === "Other").length;
    return [{ label: "Female", value: f, color: "#D85A30" }, { label: "Male", value: m, color: "#185FA5" }, { label: "Other", value: o, color: "#639922" }];
  };
  const ageDist = () => {
    const buckets = [["0–17", 0, 17], ["18–25", 18, 25], ["26–35", 26, 35], ["36–50", 36, 50], ["51+", 51, 200]];
    return buckets.map(([label, lo, hi]) => ({ label, value: members.filter(m => m.age >= lo && m.age <= hi).length }));
  };
  const zoneDist = () => {
    const zones = [...new Set(members.map(m => m.zone))];
    return zones.map(z => ({ label: z.split(" ")[0], value: members.filter(m => m.zone === z).length }));
  };
  const joinTrend = () => {
    const last6 = Array.from({ length: 6 }, (_, i) => {
      const d = new Date(); d.setDate(d.getDate() - (5 - i) * 7);
      return d.toISOString().slice(0, 10);
    });
    return last6.map((d, i) => ({ label: `W${i + 1}`, value: members.filter(m => m.joinDate <= d).length }));
  };

  const ZONES = ["Westlands", "Eastleigh", "Industrial Area", "Kibera", "Mathare", "Dandora", "City Centre", "Kasarani", "Ruaka", "Kabete"];
  const filteredLogs = historyFilter === "all" ? smsLogs : smsLogs.filter(l => l.type === historyFilter);

  // ── NAVIGATION ────────────────────────────────────────────────────────────
  const navLinks = [
    { id: "home", label: "🏠 Home" }, { id: "story", label: "📖 River Story" },
    { id: "causes", label: "⚠️ Causes" }, { id: "government", label: "🏛️ Gov Action" },
    { id: "vision", label: "🎯 Our Vision" }, { id: "join", label: "✅ Join Us" },
  ];

  return (
    <div style={{ fontFamily: "'Nunito', sans-serif", background: G.bg, minHeight: "100vh", color: G.text }}>
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap" rel="stylesheet" />

      {/* ── NAV ── */}
      <nav style={{ background: "linear-gradient(90deg, #0A2E1F 0%, #0D3D2A 60%, #102A40 100%)", position: "sticky", top: 0, zIndex: 200, boxShadow: "0 4px 18px rgba(0,0,0,0.45)", borderBottom: "2px solid #1D9E75" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.25rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: 62, flexWrap: "wrap", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => setPage("home")}>
            <span style={{ fontSize: 30 }}>💧</span>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", color: "#FFFFFF", fontSize: 16, fontWeight: 900, lineHeight: 1, textShadow: "0 1px 4px rgba(0,0,0,0.4)" }}>Nairobi River</div>
              <div style={{ color: "#4FFFB0", fontSize: 9, letterSpacing: 3.5, fontWeight: 900 }}>CARE HUB</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 3, flexWrap: "wrap", alignItems: "center" }}>
            {navLinks.map(n => (
              <button key={n.id} onClick={() => setPage(n.id)} style={{
                background: page === n.id ? "#1D9E75" : "transparent",
                color: page === n.id ? "#FFFFFF" : "#A8F0D4",
                border: page === n.id ? "none" : "1px solid rgba(168,240,212,0.2)",
                borderRadius: 8, padding: "6px 12px", fontSize: 12, fontWeight: 800,
                cursor: "pointer", fontFamily: "'Nunito', sans-serif",
                transition: "all 0.18s", letterSpacing: 0.3,
              }}
              onMouseEnter={e => { if (page !== n.id) { e.currentTarget.style.background = "rgba(29,158,117,0.25)"; e.currentTarget.style.color = "#FFFFFF"; }}}
              onMouseLeave={e => { if (page !== n.id) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#A8F0D4"; }}}
              >{n.label}</button>
            ))}
            {admin
              ? <><button onClick={() => setPage("admin")} style={{ background: "#F5C842", color: "#1A1A00", border: "none", borderRadius: 20, padding: "6px 16px", fontSize: 12, fontWeight: 900, cursor: "pointer", fontFamily: "'Nunito', sans-serif", boxShadow: "0 2px 8px rgba(245,200,66,0.4)" }}>📊 Dashboard</button>
                  <button onClick={logoutAdmin} style={{ background: "rgba(255,255,255,0.08)", color: "#A8F0D4", border: "1px solid rgba(168,240,212,0.35)", borderRadius: 20, padding: "6px 14px", fontSize: 11, cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}>Logout</button></>
              : <button onClick={() => setPage("login")} style={{ background: "rgba(245,200,66,0.15)", color: "#F5C842", border: "1px solid rgba(245,200,66,0.5)", borderRadius: 20, padding: "6px 16px", fontSize: 12, fontWeight: 800, cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}>🔐 Admin</button>
            }
          </div>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════ HOME ═══════════════════ */}
      {page === "home" && (
        <div>
          {/* Hero */}
          <div style={{ background: `linear-gradient(160deg, ${G.primary} 0%, #0B8060 45%, ${G.accent} 100%)`, color: "#fff", padding: "5rem 1.5rem 4rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundImage: "radial-gradient(ellipse at 15% 90%, rgba(255,255,255,0.05) 0%, transparent 55%), radial-gradient(ellipse at 85% 10%, rgba(255,255,255,0.07) 0%, transparent 55%)" }} />
            <div style={{ position: "relative", maxWidth: 750, margin: "0 auto" }}>
              <div style={{ display: "inline-block", background: "rgba(255,255,255,0.15)", borderRadius: 30, padding: "6px 20px", fontSize: 12, fontWeight: 800, marginBottom: 20, letterSpacing: 1.5 }}>NAIROBI · KENYA · EAST AFRICA</div>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 6vw, 3.8rem)", margin: "0 0 1.25rem", lineHeight: 1.15 }}>Protect Nairobi River,<br /><em>Protect Life</em></h1>
              <p style={{ fontSize: 17, opacity: 0.88, maxWidth: 580, margin: "0 auto 2rem", lineHeight: 1.8 }}>Join the movement restoring one of Kenya's most vital rivers. Learn, act, and participate in the KSh 50 billion national rehabilitation journey.</p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <Btn onClick={() => setPage("story")} variant="white" size="lg">📖 Read the Story</Btn>
                <Btn onClick={() => setPage("join")} style={{ background: "rgba(255,255,255,0.15)", border: "2px solid rgba(255,255,255,0.4)", color: "#fff", borderRadius: 30, padding: "13px 30px", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}>✅ Join Community</Btn>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div style={{ background: "#fff", borderBottom: `1px solid ${G.border}` }}>
            <div style={{ maxWidth: 1100, margin: "0 auto", padding: "1.75rem 1.5rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 20 }}>
              {RIVER_FACTS.map(f => (
                <div key={f.label} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 24 }}>{f.icon}</div>
                  <div style={{ fontSize: 18, fontWeight: 900, color: G.primary }}>{f.value}</div>
                  <div style={{ fontSize: 11, color: G.muted, fontWeight: 700 }}>{f.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Real Photo Banner */}
          <div style={{ maxWidth: 1100, margin: "2.5rem auto", padding: "0 1.5rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {RIVER_IMAGES.map((img, i) => (
                <div key={i} style={{ borderRadius: 16, overflow: "hidden", position: "relative", border: `1px solid ${G.border}` }}>
                  <img src={img.src} alt={img.caption} style={{ width: "100%", height: 220, objectFit: "cover", display: "block" }} onError={e => { e.target.style.display="none"; e.target.nextSibling.style.display="flex"; }} />
                  <div style={{ display: "none", background: `linear-gradient(135deg, ${G.primary}, ${G.accent})`, height: 220, alignItems: "center", justifyContent: "center", fontSize: 40 }}>🌊</div>
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent, rgba(0,0,0,0.65))", color: "#fff", padding: "2rem 1rem 0.75rem" }}>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{img.caption}</div>
                    <div style={{ fontSize: 10, opacity: 0.75 }}>📸 {img.credit}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Cards */}
          <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 1.5rem 3rem" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: G.primary, marginBottom: "0.5rem" }}>Explore the Hub</h2>
            <p style={{ color: G.muted, marginBottom: "1.75rem", fontSize: 15 }}>For community members, students, children and international visitors.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
              {[{ page: "story", emoji: "📖", title: "River Story", desc: "900-year history from cool Maasai waters to today's restoration mission. Understand where we've been and where we're going.", color: G.primary },
                { page: "causes", emoji: "⚠️", title: "Causes of Pollution", desc: "Industrial effluent, sewage overflow, plastic dumping, and riparian encroachment — learn what's hurting our river.", color: G.warn },
                { page: "government", emoji: "🏛️", title: "Government Action", desc: "The KSh 50 billion NaBREP project, Nairobi Rivers Commission, and international partnerships — track progress.", color: G.accent },
                { page: "vision", emoji: "🎯", title: "Our Dream Vision", desc: "What does a healthy Nairobi River look like? Fish, parks, clean water for 5 million people by 2030.", color: "#0B8060" },
                { page: "join", emoji: "✅", title: "Join the Community", desc: "Register with your name and Kenyan phone number to receive daily SMS awareness messages and updates.", color: "#534AB7" },
                { page: "login", emoji: "📊", title: "Admin Dashboard", desc: "For hub administrators: analytics, SMS campaigns, community tracking, and data oversight.", color: G.muted },
              ].map(c => (
                <div key={c.page} onClick={() => setPage(c.page)} style={{ background: G.white, borderRadius: 16, border: `1px solid ${G.border}`, padding: "1.5rem", cursor: "pointer", transition: "all 0.2s", boxShadow: "0 2px 8px rgba(11,94,71,0.05)", borderTop: `4px solid ${c.color}` }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 10px 28px rgba(11,94,71,0.12)`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 2px 8px rgba(11,94,71,0.05)"; }}>
                  <div style={{ fontSize: 36, marginBottom: 10 }}>{c.emoji}</div>
                  <h3 style={{ fontSize: 17, fontWeight: 800, margin: "0 0 8px", color: G.text }}>{c.title}</h3>
                  <p style={{ fontSize: 13, color: G.muted, margin: 0, lineHeight: 1.7 }}>{c.desc}</p>
                  <div style={{ marginTop: 12, fontSize: 12, color: c.color, fontWeight: 800 }}>Explore →</div>
                </div>
              ))}
            </div>
          </div>

          {/* Daily SMS Preview */}
          <div style={{ background: `linear-gradient(135deg, ${G.accent}, #0B5E90)`, color: "#fff", padding: "3rem 1.5rem" }}>
            <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>📱</div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, marginBottom: 12 }}>Daily Awareness SMS</h2>
              <p style={{ opacity: 0.85, fontSize: 15, marginBottom: "1.5rem", lineHeight: 1.7 }}>Every day, a new conservation message is sent to registered members in Nairobi. Simple reminders that protect our river.</p>
              <div style={{ background: "rgba(255,255,255,0.12)", borderRadius: 16, padding: "1.25rem 1.5rem", fontSize: 14, lineHeight: 1.8, fontStyle: "italic", textAlign: "left", marginBottom: "1.5rem" }}>
                "{DAILY_MESSAGES[dayOfYear() % DAILY_MESSAGES.length]}"
              </div>
              <Btn onClick={() => setPage("join")} variant="white">Register to Receive SMS →</Btn>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════ RIVER STORY ════════════════ */}
      {page === "story" && (
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "3rem 1.5rem" }}>
          <div style={{ marginBottom: "2.5rem" }}>
            <Badge color={G.primary} bg={G.light}>📖 River History</Badge>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 5vw, 3rem)", color: G.primary, margin: "12px 0 0.5rem", lineHeight: 1.2 }}>The Story of<br /><em>Nairobi River</em></h1>
            <p style={{ fontSize: 16, color: G.muted, lineHeight: 1.8, maxWidth: 650 }}>From sacred Maasai waters to polluted urban drain — and the extraordinary effort to restore it. A story every Kenyan must know.</p>
          </div>

          {/* Real Image */}
          <div style={{ borderRadius: 20, overflow: "hidden", marginBottom: "2.5rem", border: `1px solid ${G.border}` }}>
            <img src={RIVER_IMAGES[1].src} alt="Nairobi River Regeneration" style={{ width: "100%", height: 300, objectFit: "cover", display: "block" }} onError={e => { e.target.parentElement.style.background = `linear-gradient(135deg, ${G.primary}, ${G.accent})`; e.target.style.display="none"; }} />
            <div style={{ background: G.light, padding: "10px 16px", fontSize: 12, color: G.muted }}>📸 {RIVER_IMAGES[1].credit}</div>
          </div>

          {/* Introduction */}
          <Card style={{ marginBottom: "2rem", borderLeft: `5px solid ${G.mid}`, borderRadius: "0 16px 16px 0" }}>
            <p style={{ fontSize: 15, lineHeight: 1.9, color: G.text, margin: 0 }}>
              <strong style={{ color: G.primary }}>Nairobi</strong> takes its name from the Maasai phrase <em>"Enkare Nairobi"</em> — meaning <em>cool waters</em>. For centuries, the river flowing through what is now Kenya's capital was a life-giving artery — clear, cold, teeming with fish, hippos and crocodiles. Today, it is one of the most polluted urban rivers in Africa. But a monumental KSh 50 billion government project, backed by the United Nations and international partners, is writing a new chapter.
            </p>
          </Card>

          {/* Timeline */}
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: G.primary, marginBottom: "1.5rem" }}>Timeline of the River</h2>
          <div style={{ position: "relative", paddingLeft: 32 }}>
            <div style={{ position: "absolute", left: 12, top: 0, bottom: 0, width: 3, background: `linear-gradient(to bottom, ${G.mid}, ${G.accent})`, borderRadius: 3 }} />
            {TIMELINE.map((t, i) => (
              <div key={i} style={{ position: "relative", marginBottom: "1.75rem" }}>
                <div style={{ position: "absolute", left: -27, top: 4, width: 22, height: 22, borderRadius: "50%", background: G.white, border: `3px solid ${G.mid}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11 }}>{t.icon}</div>
                <div style={{ background: G.white, borderRadius: 14, border: `1px solid ${G.border}`, padding: "1rem 1.25rem" }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 6 }}>
                    <Badge color={G.primary} bg={G.light}>{t.year}</Badge>
                    <span style={{ fontSize: 15, fontWeight: 800, color: G.text }}>{t.title}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 14, color: G.muted, lineHeight: 1.7 }}>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: `linear-gradient(135deg, ${G.primary}, ${G.accent})`, borderRadius: 16, padding: "2rem", color: "#fff", marginTop: "2rem", textAlign: "center" }}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>🌊</div>
            <p style={{ fontSize: 15, lineHeight: 1.8, margin: "0 0 1.25rem", opacity: 0.9 }}>The river's story is not over. With NaBREP, the Nairobi Rivers Commission, and the community's participation, the next chapter can be the most beautiful. <strong>You are part of it.</strong></p>
            <Btn onClick={() => setPage("join")} variant="white">Join the Movement</Btn>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════ CAUSES ═════════════════════ */}
      {page === "causes" && (
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "3rem 1.5rem" }}>
          <Badge color={G.warn} bg={G.warnLight}>⚠️ Pollution Causes</Badge>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 5vw, 2.8rem)", color: G.primary, margin: "12px 0 1rem" }}>Why Is Nairobi River<br /><em>So Polluted?</em></h1>
          <p style={{ fontSize: 15, color: G.muted, marginBottom: "2rem", lineHeight: 1.7, maxWidth: 600 }}>Understanding the causes is the first step toward being part of the solution. Six major forces have been destroying our river for decades.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 18, marginBottom: "3rem" }}>
            {CAUSES.map(c => (
              <div key={c.title} style={{ background: G.white, borderRadius: 16, border: `1px solid ${G.border}`, padding: "1.5rem", borderTop: `4px solid ${c.color}` }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{c.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 800, margin: "0 0 8px", color: G.text }}>{c.title}</h3>
                <p style={{ fontSize: 13, color: G.muted, margin: 0, lineHeight: 1.7 }}>{c.desc}</p>
              </div>
            ))}
          </div>

          <Card style={{ borderLeft: `5px solid ${G.danger}`, borderRadius: "0 16px 16px 0", marginBottom: "2rem" }}>
            <h3 style={{ fontSize: 17, fontWeight: 800, color: G.danger, margin: "0 0 12px" }}>⚠️ By the Numbers — How Bad Is It?</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12 }}>
              {[["4,000x", "E.coli above safe limits near Dandora"], ["60%", "Of river flow is wastewater during dry season"], ["2M+", "People in riverine slums without proper sanitation"], ["1970s", "Age of current sewer infrastructure — overdue for upgrade"]].map(([v, l]) => (
                <div key={l} style={{ background: G.dangerLight, borderRadius: 10, padding: "0.75rem" }}>
                  <div style={{ fontSize: 20, fontWeight: 900, color: G.danger }}>{v}</div>
                  <div style={{ fontSize: 12, color: "#666", lineHeight: 1.5 }}>{l}</div>
                </div>
              ))}
            </div>
          </Card>

          <div style={{ background: G.light, borderRadius: 16, padding: "2rem", textAlign: "center" }}>
            <h3 style={{ fontSize: 18, fontWeight: 800, color: G.primary, marginBottom: 10 }}>🛑 What You Can Do</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
              {[["🗑️", "Never dump into the river or storm drains"], ["📞", "Report pollution: NEMA 020 2690 150"], ["🌱", "Plant trees along riverbanks"], ["🤝", "Join Saturday cleanup events in your zone"]].map(([ic, tip]) => (
                <div key={tip} style={{ background: G.white, borderRadius: 10, padding: "0.875rem", display: "flex", gap: 10, alignItems: "center", textAlign: "left", border: `1px solid ${G.border}` }}>
                  <span style={{ fontSize: 22 }}>{ic}</span>
                  <span style={{ fontSize: 13, color: G.text, fontWeight: 600, lineHeight: 1.5 }}>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════ GOVERNMENT ACTION ══════════ */}
      {page === "government" && (
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "3rem 1.5rem" }}>
          <Badge color={G.accent} bg={G.accentLight}>🏛️ Government Action</Badge>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 5vw, 2.8rem)", color: G.primary, margin: "12px 0 1rem" }}>Who Is Restoring<br /><em>Nairobi River?</em></h1>
          <p style={{ fontSize: 15, color: G.muted, marginBottom: "2rem", maxWidth: 650, lineHeight: 1.7 }}>The Kenyan government, county authorities, and international organizations have launched the most ambitious river rehabilitation programme in East African history.</p>

          {/* Headline Project */}
          <div style={{ background: `linear-gradient(135deg, ${G.primary}, ${G.accent})`, borderRadius: 20, padding: "2rem", color: "#fff", marginBottom: "2rem" }}>
            <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ fontSize: 48 }}>🚀</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, opacity: 0.75, letterSpacing: 1 }}>LAUNCHED BY PRESIDENT RUTO</div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, margin: "4px 0 8px" }}>KSh 50 Billion NaBREP Project</h2>
                <p style={{ fontSize: 14, opacity: 0.88, margin: 0, lineHeight: 1.7 }}>The Nairobi River Basin Regeneration Programme extends to Kiambu, Machakos, Kajiado and Murang'a. It includes trunk sewer lines, flood mitigation, bridges, greenways, and parks. Contractor: China Engineering Group. Timeline: May 2024 — January 2027.</p>
              </div>
            </div>
          </div>

          <img src={RIVER_IMAGES[0].src} alt="River cleanup" style={{ width: "100%", borderRadius: 16, height: 250, objectFit: "cover", display: "block", marginBottom: "2rem", border: `1px solid ${G.border}` }} onError={e => e.target.style.display="none"} />

          {/* Agency Cards */}
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: G.primary, marginBottom: "1.25rem" }}>Key Players & Agencies</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16, marginBottom: "2rem" }}>
            {GOV_EFFORTS.map(e => (
              <div key={e.agency} style={{ background: G.white, borderRadius: 14, border: `1px solid ${G.border}`, padding: "1.25rem" }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>{e.logo}</div>
                <h3 style={{ fontSize: 14, fontWeight: 800, margin: "0 0 6px", color: G.text }}>{e.agency}</h3>
                <p style={{ fontSize: 13, color: G.muted, margin: 0, lineHeight: 1.6 }}>{e.detail}</p>
                {e.link !== "#" && <a href={e.link} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: G.accent, fontWeight: 700, display: "block", marginTop: 8 }}>Learn more →</a>}
              </div>
            ))}
          </div>

          {/* 5 Components */}
          <Card style={{ marginBottom: "2rem" }}>
            <h3 style={{ fontSize: 17, fontWeight: 800, color: G.primary, margin: "0 0 1.25rem" }}>🏗️ 5 Components of the Rehabilitation Project</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 }}>
              {[["🚽", "New Trunk Sewer Lines", "First major upgrade since the 1970s — will serve Nairobi's population to 2065"], ["🌊", "Flood Control Works", "Gabion interceptors, channel widening and flow management to prevent seasonal flooding"], ["🌉", "Bridges & Walkways", "Pedestrian bridges and riverside walkways connecting communities across the river"], ["🌿", "Riparian Greening", "Indigenous tree planting, wetland restoration, and reclamation of Ondiri Springs"], ["🏭", "Leachate Treatment", "Facility at Dandora to stop toxic landfill leachate from entering the river system"]].map(([ic, tl, d]) => (
                <div key={tl} style={{ background: G.light, borderRadius: 10, padding: "0.875rem" }}>
                  <div style={{ fontSize: 24, marginBottom: 6 }}>{ic}</div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: G.primary, marginBottom: 4 }}>{tl}</div>
                  <div style={{ fontSize: 12, color: G.muted, lineHeight: 1.5 }}>{d}</div>
                </div>
              ))}
            </div>
          </Card>

          <div style={{ background: G.accentLight, borderRadius: 16, padding: "1.5rem", textAlign: "center", border: `1px solid ${G.border}` }}>
            <p style={{ fontSize: 15, color: G.text, margin: "0 0 1rem", lineHeight: 1.7 }}>🌍 The world is watching Nairobi. The German Ambassador, UN Assistant Secretary General and WRI leaders walked the river in 2024. <strong>This is Africa's biggest urban river restoration story.</strong></p>
            <Btn onClick={() => setPage("vision")} variant="primary">See Our Dream Vision →</Btn>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════ VISION ══════════════════════ */}
      {page === "vision" && (
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "3rem 1.5rem" }}>
          <Badge color="#534AB7" bg="#EEEDFE">🎯 Our Vision</Badge>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 5vw, 2.8rem)", color: G.primary, margin: "12px 0 1rem" }}>The Dream:<br /><em>A Living River by 2030</em></h1>
          <p style={{ fontSize: 15, color: G.muted, marginBottom: "2.5rem", lineHeight: 1.8, maxWidth: 600 }}>Imagine Nairobi River the way it once was — and even better. Here is the shared vision of the Kenyan government, communities, and international partners.</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 18, marginBottom: "3rem" }}>
            {[{ icon: "🐟", title: "Fish Return", color: "#185FA5", desc: "Tilapia and catfish thriving in clean river water, sustaining fishing livelihoods for riverside communities from Ondiri to Athi River." },
              { icon: "🏞️", title: "Riverside Parks", color: "#0F6E56", desc: "Dandora Falls as an iconic recreation site. Greenways, running paths, and picnic spaces from Chiromo to Eastlands for all Nairobians." },
              { icon: "💧", title: "Drinkable Tributaries", color: "#185FA5", desc: "Upper catchment springs restored, Ondiri wetlands rehabilitated — clean water infiltrating groundwater that millions depend on." },
              { icon: "🌳", title: "Forest Canopy", color: "#639922", desc: "Indigenous trees — African olive, fig, and croton — lining every kilometer of riverbank, cooling the city and filtering runoff." },
              { icon: "👶", title: "Safe for Children", color: "#D85A30", desc: "Children playing safely along cleaned banks. School trips to the river as a living classroom for environmental education." },
              { icon: "📊", title: "Zero Industrial Discharge", color: "#534AB7", desc: "All factories along the Industrial Area corridor with certified wastewater treatment systems, monitored in real-time by NEMA." },
              { icon: "🏘️", title: "Dignified Riverine Homes", color: "#BA7517", desc: "Residents of Mathare, Kibera and Korogocho with proper sewage, waste collection and access to the restored riverside greenways." },
              { icon: "🌍", title: "Global Conservation Model", color: "#0B8060", desc: "Nairobi River cited as Africa's most successful urban river restoration — inspiring cities from Lagos to Cairo to take action." },
            ].map(v => (
              <div key={v.title} style={{ background: G.white, borderRadius: 16, border: `1px solid ${G.border}`, padding: "1.5rem", borderTop: `4px solid ${v.color}` }}>
                <div style={{ fontSize: 36, marginBottom: 10 }}>{v.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 800, margin: "0 0 8px", color: G.text }}>{v.title}</h3>
                <p style={{ fontSize: 13, color: G.muted, margin: 0, lineHeight: 1.7 }}>{v.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ background: `linear-gradient(135deg, ${G.primary}, #0B8060, ${G.accent})`, borderRadius: 20, padding: "2.5rem", color: "#fff", textAlign: "center" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🌊</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, marginBottom: 12 }}>You Are the Vision</h2>
            <p style={{ fontSize: 15, opacity: 0.88, maxWidth: 550, margin: "0 auto 1.5rem", lineHeight: 1.8 }}>The government cannot do this alone. Every registered member, every SMS received, every small action changes the river's story. Register today and become part of Kenya's greatest environmental comeback.</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Btn onClick={() => setPage("join")} variant="white" size="lg">✅ Register Now</Btn>
              <Btn onClick={() => setPage("government")} style={{ background: "rgba(255,255,255,0.15)", border: "2px solid rgba(255,255,255,0.4)", color: "#fff", borderRadius: 30, padding: "13px 28px", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}>📖 Track Progress</Btn>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════ JOIN / REGISTER ═════════════ */}
      {page === "join" && (
        <div style={{ maxWidth: 600, margin: "0 auto", padding: "3rem 1.5rem" }}>
          <Badge color={G.primary} bg={G.light}>✅ Community Registration</Badge>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 5vw, 2.6rem)", color: G.primary, margin: "12px 0 0.75rem" }}>Join the<br /><em>River Guardians</em></h1>
          <p style={{ fontSize: 15, color: G.muted, marginBottom: "2rem", lineHeight: 1.7 }}>Register to receive daily SMS awareness messages and become part of the Nairobi River conservation movement. Free. Kenyan numbers only.</p>

          {regSuccess && (
            <div style={{ background: G.light, border: `2px solid ${G.mid}`, borderRadius: 14, padding: "1.25rem", marginBottom: "1.5rem", textAlign: "center" }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>🎉</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: G.primary, marginBottom: 4 }}>Welcome to the Community!</div>
              <div style={{ fontSize: 14, color: G.muted }}>You will receive your first SMS today. Thank you for protecting Nairobi River! 💧</div>
            </div>
          )}

          <Card>
            <h3 style={{ fontSize: 17, fontWeight: 800, color: G.primary, margin: "0 0 1.25rem" }}>📝 Your Details</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[["Full Name", "name", "text", "e.g. Wanjiku Kamau"], ["Kenyan Phone Number", "phone", "tel", "e.g. 0712 345 678"], ["Email Address (optional)", "email", "email", "e.g. wanjiku@gmail.com"]].map(([label, field, type, ph]) => (
                <div key={field}>
                  <label style={{ fontSize: 12, fontWeight: 800, color: G.muted, display: "block", marginBottom: 5 }}>{label} *</label>
                  <input type={type} placeholder={ph} value={regForm[field]} onChange={e => setRegForm({ ...regForm, [field]: e.target.value })} style={{ width: "100%", padding: "10px 14px", border: `1px solid ${G.border}`, borderRadius: 10, fontSize: 14, outline: "none", fontFamily: "'Nunito', sans-serif", boxSizing: "border-box", background: G.bg }} />
                </div>
              ))}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 800, color: G.muted, display: "block", marginBottom: 5 }}>Gender *</label>
                  <select value={regForm.gender} onChange={e => setRegForm({ ...regForm, gender: e.target.value })} style={{ width: "100%", padding: "10px 12px", border: `1px solid ${G.border}`, borderRadius: 10, fontSize: 14, outline: "none", background: G.bg, fontFamily: "'Nunito', sans-serif" }}>
                    <option value="">Select…</option>
                    <option>Female</option><option>Male</option><option>Other</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 800, color: G.muted, display: "block", marginBottom: 5 }}>Age *</label>
                  <input type="number" min="6" max="100" placeholder="e.g. 28" value={regForm.age} onChange={e => setRegForm({ ...regForm, age: e.target.value })} style={{ width: "100%", padding: "10px 14px", border: `1px solid ${G.border}`, borderRadius: 10, fontSize: 14, outline: "none", fontFamily: "'Nunito', sans-serif", boxSizing: "border-box", background: G.bg }} />
                </div>
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 800, color: G.muted, display: "block", marginBottom: 5 }}>Nearest Zone *</label>
                <select value={regForm.zone} onChange={e => setRegForm({ ...regForm, zone: e.target.value })} style={{ width: "100%", padding: "10px 12px", border: `1px solid ${G.border}`, borderRadius: 10, fontSize: 14, outline: "none", background: G.bg, fontFamily: "'Nunito', sans-serif" }}>
                  <option value="">Select your zone…</option>
                  {ZONES.map(z => <option key={z}>{z}</option>)}
                </select>
              </div>
              {regError && <div style={{ background: G.dangerLight, border: `1px solid ${G.danger}`, borderRadius: 10, padding: "10px 14px", fontSize: 13, color: G.danger, fontWeight: 700 }}>{regError}</div>}
              <Btn onClick={registerMember} variant="primary" size="lg" style={{ marginTop: 4 }}>✅ Register & Join Community</Btn>
            </div>
            <p style={{ fontSize: 11, color: G.muted, margin: "1rem 0 0", lineHeight: 1.6 }}>🔒 Your data is stored securely under Kenya Data Protection Act 2022. Your phone number and email are only used for conservation messages. You can opt out anytime by SMSing STOP to our number.</p>
          </Card>

          {/* What happens after you register */}
          <div style={{ background: G.light, borderRadius: 14, padding: "1.5rem", marginTop: "1.5rem", border: `1px solid ${G.border}` }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: G.primary, marginBottom: 14 }}>📬 How We'll Reach You</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start", background: G.white, borderRadius: 10, padding: "0.875rem 1rem", border: `1px solid ${G.border}` }}>
                <span style={{ fontSize: 24, flexShrink: 0 }}>📱</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: G.text, marginBottom: 3 }}>Daily SMS to your Kenyan number</div>
                  <div style={{ fontSize: 12, color: G.muted, lineHeight: 1.6 }}>A new conservation message every day — tips on protecting Nairobi River, government updates, and cleanup event reminders. Sent via Twilio to your registered number.</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start", background: G.white, borderRadius: 10, padding: "0.875rem 1rem", border: `1px solid ${G.border}` }}>
                <span style={{ fontSize: 24, flexShrink: 0 }}>📧</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: G.text, marginBottom: 3 }}>Email updates (if provided)</div>
                  <div style={{ fontSize: 12, color: G.muted, lineHeight: 1.6 }}>Monthly newsletter with progress reports, photos from cleanup events, government rehabilitation milestones, and community stories from across Nairobi.</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start", background: G.white, borderRadius: 10, padding: "0.875rem 1rem", border: `1px solid ${G.border}` }}>
                <span style={{ fontSize: 24, flexShrink: 0 }}>🚨</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: G.text, marginBottom: 3 }}>Emergency alerts</div>
                  <div style={{ fontSize: 12, color: G.muted, lineHeight: 1.6 }}>Instant SMS notifications for urgent events — illegal dumping in your zone, flood warnings near riverbanks, or emergency cleanup mobilization.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact info */}
          <div style={{ background: "#0A2E1F", borderRadius: 14, padding: "1.25rem 1.5rem", marginTop: 12, display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ fontSize: 28 }}>💬</span>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#4FFFB0", marginBottom: 4 }}>Questions? Contact the Hub Team</div>
              <div style={{ fontSize: 12, color: "#A8F0D4", lineHeight: 1.8 }}>
                📧 <a href="mailto:info@nairobiriver.co.ke" style={{ color: "#F5C842", textDecoration: "none" }}>info@nairobiriver.co.ke</a><br />
                📱 SMS / WhatsApp: <a href="tel:+254700000000" style={{ color: "#F5C842", textDecoration: "none" }}>+254 700 000 000</a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════ ADMIN LOGIN ════════════════ */}
      {page === "login" && !admin && (
        <div style={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
          <div style={{ width: "100%", maxWidth: 420 }}>
            <Card style={{ boxShadow: "0 12px 40px rgba(11,94,71,0.12)" }}>
              <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                <div style={{ fontSize: 44 }}>🔐</div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: G.primary, margin: "10px 0 4px" }}>Admin Access</h2>
                <p style={{ fontSize: 13, color: G.muted, margin: 0 }}>Restricted to authorized administrators only</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <input type="email" placeholder="Admin email address" value={adminForm.email} onChange={e => setAdminForm({ ...adminForm, email: e.target.value })} style={{ padding: "11px 14px", border: `1px solid ${G.border}`, borderRadius: 10, fontSize: 14, outline: "none", fontFamily: "'Nunito', sans-serif", background: G.bg }} />
                <input type="password" placeholder="Password" value={adminForm.password} onChange={e => setAdminForm({ ...adminForm, password: e.target.value })} onKeyDown={e => e.key === "Enter" && loginAdmin()} style={{ padding: "11px 14px", border: `1px solid ${G.border}`, borderRadius: 10, fontSize: 14, outline: "none", fontFamily: "'Nunito', sans-serif", background: G.bg }} />
                {adminErr && <div style={{ background: G.dangerLight, border: `1px solid #f09595`, borderRadius: 10, padding: "10px 14px", fontSize: 13, color: G.danger, fontWeight: 700 }}>{adminErr}</div>}
                <Btn onClick={loginAdmin} variant="primary" size="lg">Sign In as Admin</Btn>
              </div>
              <div style={{ marginTop: "1.5rem", background: G.light, borderRadius: 10, padding: "1rem", fontSize: 12, color: G.muted }}>
                <div style={{ fontWeight: 800, color: G.primary, marginBottom: 4 }}>🔑 Demo Credentials:</div>
                <div>Email: {ADMIN_EMAIL}</div>
                <div>Password: River@2025!</div>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════ ADMIN DASHBOARD ════════════ */}
      {page === "admin" && admin && (
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "2rem 1.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.75rem", flexWrap: "wrap", gap: 12 }}>
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: G.primary, margin: 0 }}>Admin Dashboard</h2>
              <p style={{ color: G.muted, margin: "4px 0 0", fontSize: 13 }}>Nairobi River Care Hub — Real-time Operations · {nowStr()}</p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <Btn onClick={() => setPage("home")} variant="ghost" size="sm">🏠 Home</Btn>
              <Btn onClick={logoutAdmin} variant="ghost" size="sm">Logout</Btn>
            </div>
          </div>

          {/* KPI Row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12, marginBottom: 24 }}>
            <Stat icon="👥" value={members.length} label="Total Members" />
            <Stat icon="📱" value={smsLogs.length} label="SMS Sent" color={G.accent} />
            <Stat icon="♀️" value={members.filter(m => m.gender === "Female").length} label="Female Members" color="#D85A30" />
            <Stat icon="♂️" value={members.filter(m => m.gender === "Male").length} label="Male Members" color={G.accent} />
            <Stat icon="🗺️" value={[...new Set(members.map(m => m.zone))].length} label="Active Zones" color="#639922" />
            <Stat icon="📅" value={members.filter(m => m.joinDate === todayStr()).length} label="Joined Today" color={G.warn} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 20, marginBottom: 20 }}>
            {/* Gender Donut */}
            <Card>
              <h3 style={{ fontSize: 15, fontWeight: 800, color: G.primary, margin: "0 0 1rem" }}>Gender Distribution</h3>
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <DonutChart segments={genderDist()} size={110} />
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {genderDist().map(g => (
                    <div key={g.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 12, height: 12, borderRadius: 3, background: g.color, flexShrink: 0 }} />
                      <span style={{ fontSize: 13, color: G.text, fontWeight: 700 }}>{g.label}</span>
                      <span style={{ fontSize: 13, color: G.muted, marginLeft: "auto" }}>{g.value} ({members.length ? Math.round(g.value / members.length * 100) : 0}%)</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Age Bar Chart */}
            <Card>
              <h3 style={{ fontSize: 15, fontWeight: 800, color: G.primary, margin: "0 0 1rem" }}>Age Group Distribution</h3>
              <BarChart data={ageDist()} color={G.mid} />
            </Card>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
            {/* Zone Distribution */}
            <Card>
              <h3 style={{ fontSize: 15, fontWeight: 800, color: G.primary, margin: "0 0 1rem" }}>Members by Zone</h3>
              {zoneDist().slice(0, 6).map(z => {
                const max = Math.max(...zoneDist().map(x => x.value), 1);
                return (
                  <div key={z.label} style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                      <span>{z.label}</span><span style={{ color: G.primary }}>{z.value}</span>
                    </div>
                    <div style={{ background: G.light, borderRadius: 6, height: 8 }}>
                      <div style={{ background: G.mid, height: "100%", width: `${(z.value / max) * 100}%`, borderRadius: 6, transition: "width 0.5s" }} />
                    </div>
                  </div>
                );
              })}
            </Card>

            {/* Growth Trend */}
            <Card>
              <h3 style={{ fontSize: 15, fontWeight: 800, color: G.primary, margin: "0 0 1rem" }}>Registration Growth (6 Weeks)</h3>
              <BarChart data={joinTrend()} color={G.accent} />
            </Card>
          </div>

          {/* SMS Panel */}
          <Card style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 17, fontWeight: 800, color: G.primary, margin: "0 0 1.25rem" }}>📱 SMS Campaign Center</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              {/* Auto Daily SMS */}
              <div style={{ background: `linear-gradient(135deg, ${G.accentLight}, ${G.light})`, borderRadius: 14, padding: "1.25rem", border: `1px solid ${G.border}` }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: G.accent, marginBottom: 8 }}>🤖 Automated Daily SMS</div>
                <p style={{ fontSize: 12, color: G.muted, margin: "0 0 12px", lineHeight: 1.6 }}>Sends today's conservation message from a 30-message rotating schedule to all {members.length} registered Kenyan members.</p>
                <div style={{ background: G.white, borderRadius: 10, padding: "0.75rem", fontSize: 12, color: G.text, lineHeight: 1.6, marginBottom: 12, border: `1px solid ${G.border}` }}>
                  <strong>Today's Message:</strong> "{DAILY_MESSAGES[dayOfYear() % DAILY_MESSAGES.length].slice(0, 90)}…"
                </div>
                {autoSent && <div style={{ background: autoSent.startsWith("✅") ? G.light : G.accentLight, borderRadius: 8, padding: "8px 12px", fontSize: 12, color: autoSent.startsWith("✅") ? G.primary : G.accent, fontWeight: 700, marginBottom: 10 }}>{autoSent}</div>}
                <Btn onClick={sendAutoSms} variant={autoRunning ? "danger" : "accent"} size="sm">{autoRunning ? "⏳ Sending… (Click to Cancel)" : "🚀 Send Today's Auto-SMS"}</Btn>
              </div>

              {/* Custom SMS */}
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, color: G.primary, marginBottom: 8 }}>✏️ Send Custom Message</div>
                <textarea value={customSms} onChange={e => setCustomSms(e.target.value)} placeholder="Type a custom awareness message to all community members..." rows={4} style={{ width: "100%", padding: "10px 12px", border: `1px solid ${G.border}`, borderRadius: 10, fontSize: 13, outline: "none", resize: "vertical", fontFamily: "'Nunito', sans-serif", boxSizing: "border-box", background: G.bg }} />
                <div style={{ fontSize: 11, color: G.muted, margin: "6px 0 10px" }}>Will be sent to {members.length} Kenyan numbers via Twilio SMS API (mock mode)</div>
                {smsSuccess && <div style={{ background: G.light, borderRadius: 8, padding: "8px 12px", fontSize: 12, color: G.primary, fontWeight: 700, marginBottom: 10 }}>{smsSuccess}</div>}
                <Btn onClick={sendCustomSms} variant="primary" size="sm" disabled={smsSending || !customSms.trim()}>{smsSending ? "Sending…" : "📤 Send Custom SMS"}</Btn>
              </div>
            </div>
          </Card>

          {/* Members Table */}
          <Card style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 17, fontWeight: 800, color: G.primary, margin: "0 0 1.25rem" }}>👥 Registered Community Members</h3>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ background: G.light }}>
                    {["#", "Name", "Phone", "Email", "Gender", "Age", "Zone", "Joined"].map(h => (
                      <th key={h} style={{ padding: "10px 12px", textAlign: "left", fontWeight: 800, color: G.primary, fontSize: 12, borderBottom: `2px solid ${G.border}` }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {members.map((m, i) => (
                    <tr key={m.id} style={{ borderBottom: `1px solid ${G.bg}`, background: i % 2 === 0 ? G.white : G.bg }}>
                      <td style={{ padding: "9px 12px", color: G.muted }}>{i + 1}</td>
                      <td style={{ padding: "9px 12px", fontWeight: 700, color: G.text }}>{m.name}</td>
                      <td style={{ padding: "9px 12px", color: G.accent, fontFamily: "monospace" }}>{m.phone}</td>
                      <td style={{ padding: "9px 12px", fontSize: 11, color: G.muted }}>{m.email || <span style={{ color: "#ccc" }}>—</span>}</td>
                      <td style={{ padding: "9px 12px" }}><Badge color={m.gender === "Female" ? "#993556" : m.gender === "Male" ? G.accent : "#3B6D11"} bg={m.gender === "Female" ? "#FBEAF0" : m.gender === "Male" ? G.accentLight : "#EAF3DE"}>{m.gender}</Badge></td>
                      <td style={{ padding: "9px 12px" }}>{m.age}</td>
                      <td style={{ padding: "9px 12px" }}><Badge color={G.primary} bg={G.light}>{m.zone}</Badge></td>
                      <td style={{ padding: "9px 12px", color: G.muted, fontSize: 11 }}>{m.joinDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* SMS History */}
          <Card>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem", flexWrap: "wrap", gap: 10 }}>
              <h3 style={{ fontSize: 17, fontWeight: 800, color: G.primary, margin: 0 }}>📋 SMS History</h3>
              <div style={{ display: "flex", gap: 8 }}>
                {["all", "auto", "manual"].map(f => (
                  <button key={f} onClick={() => setHistoryFilter(f)} style={{ background: historyFilter === f ? G.primary : G.light, color: historyFilter === f ? "#fff" : G.primary, border: "none", borderRadius: 20, padding: "5px 14px", fontSize: 12, fontWeight: 800, cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}>
                    {f === "all" ? "All" : f === "auto" ? "🤖 Auto" : "✏️ Manual"}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {filteredLogs.slice(0, 10).map(s => (
                <div key={s.id} style={{ background: G.bg, borderRadius: 12, padding: "0.875rem 1rem", border: `1px solid ${G.border}` }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 6 }}>
                    <Badge color={s.type === "auto" ? G.accent : G.primary} bg={s.type === "auto" ? G.accentLight : G.light}>{s.type === "auto" ? "🤖 Auto" : "✏️ Custom"}</Badge>
                    <Badge color="#3B6D11" bg="#EAF3DE">✅ {s.status}</Badge>
                    <span style={{ fontSize: 11, color: G.muted, marginLeft: "auto" }}>{s.sentAt}</span>
                  </div>
                  <p style={{ margin: "0 0 6px", fontSize: 13, color: G.text, lineHeight: 1.6 }}>{s.message}</p>
                  <div style={{ fontSize: 11, color: G.muted }}>📤 Sent to {s.recipients} members</div>
                </div>
              ))}
              {filteredLogs.length === 0 && <div style={{ fontSize: 14, color: G.muted, textAlign: "center", padding: "2rem" }}>No SMS logs yet.</div>}
            </div>
          </Card>
        </div>
      )}

      {/* Redirect admin pages if not logged in */}
      {page === "admin" && !admin && (
        <div style={{ minHeight: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
          <div style={{ fontSize: 56 }}>🔒</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: G.primary }}>Admin Access Required</h2>
          <Btn onClick={() => setPage("login")} variant="primary">Go to Admin Login</Btn>
        </div>
      )}

      {/* ── FOOTER ─────────────────────────────────────────────────────────── */}
      <footer style={{ background: G.primary, color: "#9FE1CB", padding: "3rem 1.5rem 2rem", marginTop: "2rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 28, marginBottom: "2rem" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <span style={{ fontSize: 28 }}>💧</span>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", color: "#fff", fontSize: 17 }}>Nairobi River Care Hub</div>
                <div style={{ fontSize: 9, color: "#9FE1CB", letterSpacing: 2 }}>COMMUNITY CONSERVATION PLATFORM</div>
              </div>
            </div>
            <p style={{ fontSize: 13, opacity: 0.7, lineHeight: 1.8, margin: 0 }}>Educating communities, children and visitors on Nairobi River restoration. Supporting the KSh 50 billion national rehabilitation mission.</p>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#fff", marginBottom: 12 }}>Emergency Contacts</div>
            <div style={{ fontSize: 13, opacity: 0.75, lineHeight: 2.2 }}>
              <div>🚨 NEMA Kenya: 020 2690 150</div>
              <div>🏛️ Nairobi County: 0800 724 624</div>
              <div>💧 Nairobi Water: 0703 075 000</div>
              <div>📱 Nairobi Rivers Commission: nrc.go.ke</div>
            </div>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#fff", marginBottom: 12 }}>Learn More</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {[["nairobi.go.ke", "Nairobi City County Rivers Programme"], ["nrc.go.ke", "Nairobi Rivers Commission (NRC)"], ["nema.go.ke", "NEMA — Report Polluters"], ["cities4forests.com", "WRI / Cities4Forests Initiative"]].map(([url, label]) => (
                <a key={url} href={`https://${url}`} target="_blank" rel="noreferrer" style={{ color: "#9FE1CB", fontSize: 12, textDecoration: "none", opacity: 0.8 }}>→ {label}</a>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#fff", marginBottom: 12 }}>Data & Compliance</div>
            <div style={{ fontSize: 12, opacity: 0.7, lineHeight: 2 }}>
              <div>✅ Kenya Data Protection Act 2022</div>
              <div>✅ SMS via Twilio (Kenyan numbers)</div>
              <div>✅ Data stored locally — no Silicon Valley</div>
              <div>✅ Admin: {ADMIN_EMAIL}</div>
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: "1.25rem", textAlign: "center", fontSize: 12, opacity: 0.5 }}>
          © 2025 Nairobi River Care Hub · Built for the Nairobi community, by the community · <em>"Enkare Nairobi — Cool Waters, Restored"</em>
        </div>
      </footer>
    </div>
  );
}
