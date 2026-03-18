// import { useNavigate } from "react-router-dom";
// import React from "react";
// export default function AdminDashboard(){

//   const navigate = useNavigate();

//   return(

//     <div className="p-8">

//       <h1 className="text-2xl font-bold mb-6">
//         Admin Dashboard
//       </h1>

//       <div className="space-y-4">

//         <button
//           onClick={()=>navigate("/admin/create-doctor")}
//           className="bg-blue-500 text-white px-4 py-2 rounded"
//         >
//           Add Doctor
//         </button>

//       </div>

//     </div>

//   );
// }

import { useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [time, setTime] = useState(new Date());
  const [hovered, setHovered] = useState(null);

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

  const actions = [
    {
      id: "create-doctor",
      title: "Add Doctor",
      desc: "Register a new doctor account to the system.",
      route: "/admin/create-doctor",
      emoji: "👨‍⚕️",
      accent: "#38bdf8",
      rgb: "56,189,248",
      stat: "Manage Staff",
    },
    {
      id: "appointments",
      title: "All Appointments",
      desc: "View and oversee every appointment in the system.",
      route: "/admin/appointments",
      emoji: "📋",
      accent: "#34d399",
      rgb: "52,211,153",
      stat: "View Records",
    },
    {
      id: "patients",
      title: "Patients",
      desc: "Browse registered patients and their records.",
      route: "/admin/patients",
      emoji: "🧑‍🤝‍🧑",
      accent: "#a78bfa",
      rgb: "167,139,250",
      stat: "View All",
    },
    {
      id: "reports",
      title: "Reports",
      desc: "Access system analytics and activity reports.",
      route: "/admin/reports",
      emoji: "📊",
      accent: "#fb923c",
      rgb: "251,146,60",
      stat: "Analytics",
    },
  ];

  const stats = [
    { label: "Total Doctors", val: "—", icon: "👨‍⚕️", color: "#38bdf8", rgb: "56,189,248" },
    { label: "Patients", val: "—", icon: "🧑‍🤝‍🧑", color: "#a78bfa", rgb: "167,139,250" },
    { label: "Appointments", val: "—", icon: "📋", color: "#34d399", rgb: "52,211,153" },
    { label: "Prescriptions", val: "—", icon: "💊", color: "#fb923c", rgb: "251,146,60" },
  ];

  return (
    <div style={{
      minHeight: "100vh", width: "100%",
      background: "linear-gradient(135deg, #0a0f1e 0%, #0d1b2e 50%, #0a1628 100%)",
      fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
      color: "#fff", boxSizing: "border-box",
      display: "flex", flexDirection: "column",
    }}>
      <style>{`
        * { box-sizing: border-box; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          0%,100%{opacity:1;transform:scale(1)}
          50%{opacity:0.4;transform:scale(1.4)}
        }
        .adm-card {
          transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease, background 0.22s ease;
        }
        .adm-card:hover { transform: translateY(-6px); }
        .fu  { animation: fadeUp 0.4s ease both; }
        .fu1 { animation: fadeUp 0.4s 0.08s ease both; }
        .fu2 { animation: fadeUp 0.4s 0.16s ease both; }
        .fu3 { animation: fadeUp 0.4s 0.24s ease both; }
        .fu4 { animation: fadeUp 0.4s 0.32s ease both; }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{
        width: "100%", padding: "0 40px", height: "66px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(10,15,30,0.85)", backdropFilter: "blur(12px)",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "38px", height: "38px", borderRadius: "10px",
            background: "linear-gradient(135deg, #fbbf24, #f59e0b)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "17px",
          }}>🛡️</div>
          <div>
            <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#fbbf24" }}>
              MediCare HMS
            </div>
            <div style={{ fontSize: "15px", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
              Admin Dashboard
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          {/* clock */}
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: "monospace", fontSize: "17px", fontWeight: 700, color: "#fbbf24", letterSpacing: "0.04em" }}>
              {time.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
            </div>
            <div style={{ fontSize: "11px", color: "#475569" }}>
              {time.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
            </div>
          </div>
          {/* admin badge */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{
              width: "36px", height: "36px", borderRadius: "50%",
              background: "linear-gradient(135deg, #fbbf24, #f59e0b)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px",
              border: "2px solid rgba(251,191,36,0.4)",
            }}>👤</div>
            <div>
              <div style={{ fontSize: "13px", fontWeight: 600 }}>Administrator</div>
              <div style={{ fontSize: "10px", color: "#fbbf24" }}>Full Access</div>
            </div>
          </div>
          {/* logout */}
          <button
            onClick={logout}
            style={{
              display: "flex", alignItems: "center", gap: "7px",
              padding: "9px 16px", borderRadius: "9px",
              background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)",
              color: "#f87171", fontWeight: 600, fontSize: "13px",
              cursor: "pointer", fontFamily: "inherit",
            }}
            onMouseEnter={e => Object.assign(e.currentTarget.style, { background: "rgba(239,68,68,0.2)", borderColor: "rgba(239,68,68,0.5)" })}
            onMouseLeave={e => Object.assign(e.currentTarget.style, { background: "rgba(239,68,68,0.1)", borderColor: "rgba(239,68,68,0.25)" })}
          >
            ⏻ Sign Out
          </button>
        </div>
      </nav>

      <main style={{ flex: 1, padding: "36px 40px", display: "flex", flexDirection: "column", gap: "24px" }}>

        {/* ── WELCOME BANNER ── */}
        <div className="fu" style={{
          borderRadius: "18px", padding: "30px 36px",
          background: "linear-gradient(120deg, rgba(251,191,36,0.1), rgba(245,158,11,0.06))",
          border: "1px solid rgba(251,191,36,0.2)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          position: "relative", overflow: "hidden", gap: "16px",
        }}>
          <div style={{ position: "absolute", right: "-30px", top: "-30px", width: "160px", height: "160px", borderRadius: "50%", background: "radial-gradient(circle, rgba(251,191,36,0.15), transparent)", pointerEvents: "none" }} />
          <div>
            <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#fbbf24", marginBottom: "8px" }}>
              🛡️ Admin Control Center
            </div>
            <div style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "6px" }}>
              {greeting}
            </div>
            <div style={{ fontSize: "13px", color: "#64748b" }}>
              You have full administrative access. Manage doctors, patients, and system settings below.
            </div>
            <div style={{ display: "flex", gap: "20px", marginTop: "18px", flexWrap: "wrap" }}>
              {[
                { label: "System Status", val: "Online", color: "#34d399" },
                { label: "Access Level", val: "Admin", color: "#fbbf24" },
                { label: "Session", val: "Active", color: "#38bdf8" },
              ].map(s => (
                <div key={s.label}>
                  <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#475569" }}>{s.label}</div>
                  <div style={{ fontSize: "14px", fontWeight: 700, color: s.color, marginTop: "3px" }}>{s.val}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", flexShrink: 0, zIndex: 1 }}>
            <div style={{
              width: "76px", height: "76px", borderRadius: "50%",
              background: "rgba(251,191,36,0.12)", border: "2px solid rgba(251,191,36,0.35)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "32px", position: "relative",
            }}>
              🛡️
              <span style={{
                position: "absolute", top: "2px", right: "2px",
                width: "14px", height: "14px", borderRadius: "50%",
                background: "#34d399", animation: "blink 2s ease-in-out infinite",
              }} />
            </div>
            <div style={{ fontSize: "11px", fontWeight: 700, color: "#34d399" }}>All Systems OK</div>
          </div>
        </div>

        {/* ── STATS ROW ── */}
        <div className="fu1" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "14px" }}>
          {stats.map(s => (
            <div key={s.label} style={{
              borderRadius: "14px", padding: "18px 20px",
              background: `rgba(${s.rgb},0.06)`, border: `1px solid rgba(${s.rgb},0.15)`,
              display: "flex", alignItems: "center", gap: "12px",
            }}>
              <div style={{
                width: "42px", height: "42px", borderRadius: "11px", flexShrink: 0,
                background: `rgba(${s.rgb},0.12)`, border: `1px solid rgba(${s.rgb},0.2)`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px",
              }}>{s.icon}</div>
              <div>
                <div style={{ fontSize: "22px", fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.val}</div>
                <div style={{ fontSize: "11px", color: "#475569", marginTop: "3px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em" }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── ACTION CARDS ── */}
        <div className="fu2">
          <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#475569", marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#fbbf24" }} />
            Quick Actions
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "16px" }}>
            {actions.map((action, idx) => {
              const isH = hovered === action.id;
              return (
                <div
                  key={action.id}
                  className="adm-card"
                  onClick={() => navigate(action.route)}
                  onMouseEnter={() => setHovered(action.id)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    borderRadius: "18px", padding: "26px",
                    background: isH ? `rgba(${action.rgb},0.1)` : "rgba(255,255,255,0.035)",
                    border: `1px solid ${isH ? `rgba(${action.rgb},0.38)` : "rgba(255,255,255,0.07)"}`,
                    boxShadow: isH ? `0 22px 44px rgba(${action.rgb},0.14)` : "0 2px 12px rgba(0,0,0,0.2)",
                    cursor: "pointer", display: "flex", flexDirection: "column",
                    position: "relative", overflow: "hidden",
                    animation: `fadeUp 0.4s ${0.2 + idx * 0.07}s ease both`,
                    minHeight: "185px",
                  }}
                >
                  {/* glow orb */}
                  <div style={{
                    position: "absolute", top: "-14px", right: "-14px",
                    width: "90px", height: "90px", borderRadius: "50%",
                    background: action.accent, opacity: isH ? 0.14 : 0.04,
                    filter: "blur(28px)", pointerEvents: "none", transition: "opacity 0.25s",
                  }} />

                  {/* top: icon + arrow */}
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "16px" }}>
                    <div style={{
                      width: "50px", height: "50px", borderRadius: "13px",
                      background: `rgba(${action.rgb},0.12)`, border: `1px solid rgba(${action.rgb},0.22)`,
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px",
                    }}>{action.emoji}</div>
                    <div style={{
                      width: "28px", height: "28px", borderRadius: "50%",
                      background: isH ? action.accent : "rgba(255,255,255,0.06)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "13px", color: "#fff",
                      transform: isH ? "translateX(3px)" : "none",
                      transition: "all 0.22s",
                    }}>→</div>
                  </div>

                  <div style={{ fontSize: "16px", fontWeight: 700, color: "#fff", marginBottom: "7px", letterSpacing: "-0.01em" }}>
                    {action.title}
                  </div>
                  <div style={{ fontSize: "13px", color: "#64748b", lineHeight: 1.55, flex: 1 }}>
                    {action.desc}
                  </div>

                  <div style={{
                    marginTop: "18px", paddingTop: "14px",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    display: "flex", alignItems: "center", gap: "6px",
                  }}>
                    <span style={{
                      fontSize: "11px", fontWeight: 700, padding: "3px 10px", borderRadius: "999px",
                      background: `rgba(${action.rgb},0.1)`, color: action.accent,
                      border: `1px solid rgba(${action.rgb},0.18)`,
                    }}>{action.stat}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── BOTTOM INFO BAR ── */}
        <div className="fu3" style={{
          borderRadius: "14px", padding: "16px 24px",
          background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
          display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "24px", flexWrap: "wrap" }}>
            {[
              { label: "Hospital", val: "City Medical Center", color: "#94a3b8" },
              { label: "Admin Since", val: "Jan 2024", color: "#94a3b8" },
              { label: "Last Login", val: "Today", color: "#34d399" },
            ].map((item, i, arr) => (
              <React.Fragment key={item.label}>
                <div>
                  <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#334155" }}>{item.label}</div>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: item.color, marginTop: "2px" }}>{item.val}</div>
                </div>
                {i < arr.length - 1 && <div style={{ width: "1px", height: "28px", background: "rgba(255,255,255,0.06)" }} />}
              </React.Fragment>
            ))}
          </div>
          <div style={{ fontSize: "12px", color: "#1e293b", fontStyle: "italic" }}>
            MediCare HMS v1.0 ✓
          </div>
        </div>

      </main>
    </div>
  );
}