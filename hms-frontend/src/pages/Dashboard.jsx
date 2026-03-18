// import { useNavigate } from "react-router-dom";
// import React from "react";
// export default function Dashboard() {

//   const navigate = useNavigate();
//   const logout = () => {
//     localStorage.removeItem("token");
//     navigate("/");
//   };
//   return (
    

//     <div className="p-8">

//       <h1 className="text-2xl font-bold mb-6">
//         Hospital Dashboard
//       </h1>

//       <div className="grid grid-cols-3 gap-4">

//         <div
//           onClick={()=>navigate("/doctors")}
//           className="bg-blue-500 text-white p-6 rounded cursor-pointer"
//         >
//           Book Appointment
//         </div>

//         <div
//                 onClick={()=>navigate("/appointments")}
//                 className="bg-green-500 text-white p-6 rounded cursor-pointer"
//                 >
//                 My Appointments
//         </div>

//         <div
//             onClick={()=>navigate("/prescriptions")}
//             className="bg-purple-500 text-white p-6 rounded cursor-pointer"
//             >
//             My Prescriptions
//         </div>
//         {/* <div
//             onClick={()=>navigate("/doctor/appointments")}
//             className="bg-yellow-500 text-white p-6 rounded cursor-pointer"
//                 >
//                 Doctor Appointments

// </div> */}
// <button
//   onClick={logout}
//   className="bg-red-500 text-white px-4 py-2 rounded"
// >
//   Logout
// </button>
//       </div>

//     </div>

//   );
// }

import { useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";

const CARDS = [
  {
    id: "doctors",
    title: "Book Appointment",
    desc: "Schedule appointments with available doctors.",
    route: "/doctors",
    emoji: "🗓️",
    accent: "#38bdf8",
    rgb: "56,189,248",
    stat: "24 Available",
    statIcon: "👨‍⚕️",
  },
  {
    id: "appointments",
    title: "My Appointments",
    desc: "View and manage your scheduled appointments.",
    route: "/appointments",
    emoji: "📋",
    accent: "#34d399",
    rgb: "52,211,153",
    stat: "3 Upcoming",
    statIcon: "📅",
  },
  {
    id: "prescriptions",
    title: "My Prescriptions",
    desc: "Access prescriptions provided by your doctors.",
    route: "/prescriptions",
    emoji: "💊",
    accent: "#a78bfa",
    rgb: "167,139,250",
    stat: "2 Active",
    statIcon: "📄",
  },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const h = time.getHours();
  const greeting = h < 12 ? "Good Morning ☀️" : h < 18 ? "Good Afternoon 🌤️" : "Good Evening 🌙";

  return (
    <div style={{
      minHeight: "100vh",
      width: "100%",
      background: "linear-gradient(135deg, #0a0f1e 0%, #0d1b2e 50%, #0a1628 100%)",
      fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
      color: "#fff",
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
    }}>
      <style>{`
        * { box-sizing: border-box; }
        @keyframes blink {
          0%,100%{opacity:1;transform:scale(1)}
          50%{opacity:0.45;transform:scale(1.4)}
        }
        @keyframes fadeUp {
          from{opacity:0;transform:translateY(16px)}
          to{opacity:1;transform:translateY(0)}
        }
        .hms-fadeup { animation: fadeUp 0.5s ease both; }
        .hms-fadeup-1 { animation: fadeUp 0.5s 0.1s ease both; }
        .hms-fadeup-2 { animation: fadeUp 0.5s 0.2s ease both; }
        .hms-fadeup-3 { animation: fadeUp 0.5s 0.3s ease both; }
        .hms-fadeup-4 { animation: fadeUp 0.5s 0.4s ease both; }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{
        width: "100%",
        padding: "0 40px",
        height: "70px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(10,15,30,0.7)",
        backdropFilter: "blur(12px)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "40px", height: "40px", borderRadius: "10px",
            background: "linear-gradient(135deg, #38bdf8, #6366f1)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px",
          }}>🏥</div>
          <div>
            <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#38bdf8" }}>
              MediCare HMS
            </div>
            <div style={{ fontSize: "16px", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
              Patient Dashboard
            </div>
          </div>
        </div>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          {/* Clock */}
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: "monospace", fontSize: "18px", fontWeight: 700, color: "#38bdf8", letterSpacing: "0.04em" }}>
              {time.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
            </div>
            <div style={{ fontSize: "11px", color: "#475569", marginTop: "1px" }}>
              {time.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
            </div>
          </div>

          {/* Avatar */}
          <div style={{
            width: "38px", height: "38px", borderRadius: "50%",
            background: "linear-gradient(135deg, #6366f1, #a78bfa)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "16px", border: "2px solid rgba(99,102,241,0.4)",
          }}>👤</div>

          {/* Logout */}
          <button
            onClick={logout}
            style={{
              display: "flex", alignItems: "center", gap: "7px",
              padding: "9px 18px", borderRadius: "9px",
              background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)",
              color: "#f87171", fontWeight: 600, fontSize: "13px", cursor: "pointer",
            }}
            onMouseEnter={e => Object.assign(e.currentTarget.style, { background: "rgba(239,68,68,0.2)", borderColor: "rgba(239,68,68,0.5)" })}
            onMouseLeave={e => Object.assign(e.currentTarget.style, { background: "rgba(239,68,68,0.1)", borderColor: "rgba(239,68,68,0.25)" })}
          >
            ⏻ Sign Out
          </button>
        </div>
      </nav>

      {/* ── MAIN CONTENT ── */}
      <main style={{ flex: 1, padding: "36px 40px 40px", display: "flex", flexDirection: "column", gap: "24px" }}>

        {/* ── WELCOME BANNER ── */}
        <div className="hms-fadeup" style={{
          borderRadius: "18px",
          padding: "32px 40px",
          background: "linear-gradient(120deg, rgba(56,189,248,0.1) 0%, rgba(99,102,241,0.08) 60%, rgba(167,139,250,0.06) 100%)",
          border: "1px solid rgba(56,189,248,0.18)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
        }}>
          {/* decorative circles */}
          <div style={{ position:"absolute", right:"-40px", top:"-40px", width:"180px", height:"180px", borderRadius:"50%", background:"radial-gradient(circle, rgba(56,189,248,0.15), transparent)", pointerEvents:"none" }} />
          <div style={{ position:"absolute", right:"120px", bottom:"-60px", width:"140px", height:"140px", borderRadius:"50%", background:"radial-gradient(circle, rgba(167,139,250,0.12), transparent)", pointerEvents:"none" }} />

          <div>
            <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#38bdf8", marginBottom: "8px" }}>
              Welcome back 👋
            </div>
            <div style={{ fontSize: "32px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "6px" }}>
              {greeting}
            </div>
            <div style={{ fontSize: "14px", color: "#94a3b8" }}>
              Your health records are up to date. Here's your overview.
            </div>

            {/* mini stats row */}
            <div style={{ display: "flex", gap: "24px", marginTop: "20px" }}>
              {[
                { label: "Next Visit", val: "Mar 15", color: "#38bdf8" },
                { label: "Active Rx", val: "2 meds", color: "#a78bfa" },
                { label: "Status", val: "Healthy", color: "#34d399" },
              ].map(s => (
                <div key={s.label} style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#475569" }}>{s.label}</span>
                  <span style={{ fontSize: "14px", fontWeight: 700, color: s.color }}>{s.val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pulse badge */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", flexShrink: 0, zIndex: 1 }}>
            <div style={{
              width: "80px", height: "80px", borderRadius: "50%",
              background: "rgba(52,211,153,0.12)", border: "2px solid rgba(52,211,153,0.35)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "32px", position: "relative",
            }}>
              ❤️
              <span style={{
                position: "absolute", top: "2px", right: "2px",
                width: "14px", height: "14px", borderRadius: "50%",
                background: "#34d399", animation: "blink 1.8s ease-in-out infinite",
              }} />
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "12px", fontWeight: 700, color: "#34d399" }}>All Normal</div>
              <div style={{ fontSize: "10px", color: "#475569", marginTop: "2px" }}>Last checked today</div>
            </div>
          </div>
        </div>

        {/* ── 3 CARDS ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
          {CARDS.map((card, i) => {
            const isH = hovered === card.id;
            return (
              <div
                key={card.id}
                className={`hms-fadeup-${i + 2}`}
                onClick={() => navigate(card.route)}
                onMouseEnter={() => setHovered(card.id)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  borderRadius: "18px",
                  padding: "28px",
                  cursor: "pointer",
                  border: `1px solid ${isH ? `rgba(${card.rgb},0.4)` : "rgba(255,255,255,0.07)"}`,
                  background: isH ? `rgba(${card.rgb},0.09)` : "rgba(255,255,255,0.035)",
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                  overflow: "hidden",
                  minHeight: "210px",
                  transform: isH ? "translateY(-6px)" : "none",
                  boxShadow: isH ? `0 24px 48px rgba(${card.rgb},0.15)` : "0 2px 12px rgba(0,0,0,0.25)",
                  transition: "all 0.25s ease",
                }}
              >
                {/* glow */}
                <div style={{
                  position: "absolute", top: "-16px", right: "-16px",
                  width: "100px", height: "100px", borderRadius: "50%",
                  background: card.accent, opacity: isH ? 0.16 : 0.05,
                  filter: "blur(32px)", pointerEvents: "none", transition: "opacity 0.25s",
                }} />

                {/* top row: icon + arrow */}
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "18px" }}>
                  <div style={{
                    width: "52px", height: "52px", borderRadius: "14px",
                    background: `rgba(${card.rgb},0.12)`, border: `1px solid rgba(${card.rgb},0.22)`,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px",
                  }}>
                    {card.emoji}
                  </div>
                  <div style={{
                    width: "30px", height: "30px", borderRadius: "50%",
                    background: isH ? card.accent : "rgba(255,255,255,0.06)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "14px", color: "#fff",
                    transform: isH ? "translateX(3px)" : "none",
                    transition: "all 0.22s",
                  }}>→</div>
                </div>

                <div style={{ fontSize: "17px", fontWeight: 700, color: "#fff", marginBottom: "8px", letterSpacing: "-0.01em" }}>
                  {card.title}
                </div>
                <div style={{ fontSize: "13px", color: "#94a3b8", lineHeight: 1.6, flex: 1 }}>
                  {card.desc}
                </div>

                {/* footer */}
                <div style={{
                  marginTop: "20px", paddingTop: "16px",
                  borderTop: "1px solid rgba(255,255,255,0.06)",
                  display: "flex", alignItems: "center", gap: "8px",
                }}>
                  <span style={{ fontSize: "14px" }}>{card.statIcon}</span>
                  <span style={{
                    fontSize: "12px", fontWeight: 700,
                    color: card.accent,
                    padding: "3px 10px", borderRadius: "999px",
                    background: `rgba(${card.rgb},0.1)`,
                    border: `1px solid rgba(${card.rgb},0.18)`,
                  }}>
                    {card.stat}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── BOTTOM INFO BAR ── */}
        <div className="hms-fadeup-4" style={{
          borderRadius: "16px",
          padding: "20px 32px",
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "16px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "32px", flexWrap: "wrap" }}>
            {[
              { label: "Blood Type", val: "O+", color: "#f87171" },
              { label: "Last Visit", val: "Feb 14, 2026", color: "#94a3b8" },
              { label: "My Doctor", val: "Dr. Ahmed", color: "#38bdf8" },
              { label: "Hospital", val: "City Medical", color: "#a78bfa" },
            ].map((item, i, arr) => (
              <React.Fragment key={item.label}>
                <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                  <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#475569" }}>
                    {item.label}
                  </span>
                  <span style={{ fontSize: "15px", fontWeight: 700, color: item.color }}>
                    {item.val}
                  </span>
                </div>
                {i < arr.length - 1 && (
                  <div style={{ width: "1px", height: "32px", background: "rgba(255,255,255,0.07)", flexShrink: 0 }} />
                )}
              </React.Fragment>
            ))}
          </div>
          <div style={{ fontSize: "12px", color: "#334155", fontStyle: "italic" }}>
            Last synced: just now ✓
          </div>
        </div>

      </main>
    </div>
  );
}