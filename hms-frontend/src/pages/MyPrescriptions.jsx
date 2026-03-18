// import { useEffect, useState } from "react";
// import api from "../services/api";
// import React from "react";
// export default function MyPrescriptions(){

//   const [prescriptions,setPrescriptions] = useState([]);

//   useEffect(()=>{
//     fetchPrescriptions();
//   },[]);

//   const fetchPrescriptions = async ()=>{

//     try{

//       const res = await api.get("/prescriptions/my");

//       setPrescriptions(res.data);

//     }catch(err){
//       console.error(err);
//       alert("Failed to load prescriptions");
//     }

//   };

//   return(

//     <div className="p-8">

//       <h1 className="text-2xl font-bold mb-6">
//         My Prescriptions
//       </h1>

//       <div className="space-y-4">

//         {prescriptions.map((p)=>(

//           <div
//             key={p.id}
//             className="border rounded p-4 shadow"
//           >

//             <p><b>Medicine:</b> {p.medicine}</p>

//             <p><b>Dosage:</b> {p.dosage}</p>

//             <p><b>Notes:</b> {p.notes}</p>

//             <p><b>Doctor:</b> {p.appointment.doctor.name}</p>

//             <p><b>Date:</b> {p.appointment.appointmentTime}</p>

//           </div>

//         ))}

//       </div>

//     </div>
//   );
// }

import { useEffect, useState } from "react";
import api from "../services/api";
import React from "react";

export default function MyPrescriptions() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const fetchPrescriptions = async () => {
    setLoading(true);
    try {
      const res = await api.get("/prescriptions/my");
      setPrescriptions(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load prescriptions");
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (t) => {
    try {
      return new Date(t).toLocaleString("en-US", {
        weekday: "short", month: "short", day: "numeric",
        year: "numeric", hour: "2-digit", minute: "2-digit",
      });
    } catch { return t; }
  };

  const filtered = prescriptions.filter(p =>
    !search ||
    p.medicine?.toLowerCase().includes(search.toLowerCase()) ||
    p.appointment?.doctor?.name?.toLowerCase().includes(search.toLowerCase())
  );

  // pill colors cycling
  const pillColors = [
    { color: "#38bdf8", rgb: "56,189,248" },
    { color: "#a78bfa", rgb: "167,139,250" },
    { color: "#34d399", rgb: "52,211,153" },
    { color: "#fb923c", rgb: "251,146,60" },
    { color: "#f472b6", rgb: "244,114,182" },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      width: "100%",
      background: "linear-gradient(135deg, #0a0f1e 0%, #0d1b2e 50%, #0a1628 100%)",
      fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
      color: "#fff",
      boxSizing: "border-box",
    }}>
      <style>{`
        * { box-sizing: border-box; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -600px 0; }
          100% { background-position: 600px 0; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        .rx-card {
          transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
        }
        .rx-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 24px 48px rgba(0,0,0,0.4) !important;
        }
        .skeleton {
          border-radius: 16px;
          background: linear-gradient(90deg,
            rgba(255,255,255,0.04) 25%,
            rgba(255,255,255,0.08) 50%,
            rgba(255,255,255,0.04) 75%);
          background-size: 600px 100%;
          animation: shimmer 1.4s infinite linear;
        }
        .search-input {
          width: 100%;
          padding: 11px 16px 11px 42px;
          border-radius: 12px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: #fff;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
          font-family: inherit;
        }
        .search-input::placeholder { color: #334155; }
        .search-input:focus {
          border-color: rgba(167,139,250,0.5);
          background: rgba(167,139,250,0.05);
        }
        .fu  { animation: fadeUp 0.4s ease both; }
        .fu1 { animation: fadeUp 0.4s 0.08s ease both; }
        .fu2 { animation: fadeUp 0.4s 0.16s ease both; }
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
            background: "linear-gradient(135deg, #38bdf8, #6366f1)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "17px",
          }}>🏥</div>
          <div>
            <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#38bdf8" }}>
              MediCare HMS
            </div>
            <div style={{ fontSize: "15px", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
              My Prescriptions
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "34px", height: "34px", borderRadius: "50%",
            background: "linear-gradient(135deg, #6366f1, #a78bfa)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "15px",
            border: "2px solid rgba(99,102,241,0.4)",
          }}>👤</div>
          <div>
            <div style={{ fontSize: "13px", fontWeight: 600 }}>Patient</div>
            <div style={{ fontSize: "10px", color: "#475569" }}>Your Records</div>
          </div>
        </div>
      </nav>

      <main style={{ padding: "36px 40px", display: "flex", flexDirection: "column", gap: "24px" }}>

        {/* ── HEADER ── */}
        <div className="fu" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <h1 style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "4px" }}>
              💊 My Prescriptions
            </h1>
            <p style={{ fontSize: "13px", color: "#64748b" }}>
              All medications prescribed by your doctors
            </p>
          </div>
          <button
            onClick={fetchPrescriptions}
            style={{
              display: "flex", alignItems: "center", gap: "7px",
              padding: "9px 18px", borderRadius: "10px",
              background: "rgba(167,139,250,0.08)", border: "1px solid rgba(167,139,250,0.2)",
              color: "#a78bfa", fontSize: "13px", fontWeight: 600,
              cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s",
            }}
            onMouseEnter={e => Object.assign(e.currentTarget.style, { background: "rgba(167,139,250,0.16)", borderColor: "rgba(167,139,250,0.4)" })}
            onMouseLeave={e => Object.assign(e.currentTarget.style, { background: "rgba(167,139,250,0.08)", borderColor: "rgba(167,139,250,0.2)" })}
          >
            🔄 Refresh
          </button>
        </div>

        {/* ── STATS + SEARCH ROW ── */}
        <div className="fu1" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr auto", gap: "14px", alignItems: "stretch" }}>
          {/* stat cards */}
          {[
            { label: "Total Rx", val: prescriptions.length, color: "#a78bfa", rgb: "167,139,250", icon: "💊" },
            { label: "Doctors", val: [...new Set(prescriptions.map(p => p.appointment?.doctor?.name))].filter(Boolean).length, color: "#38bdf8", rgb: "56,189,248", icon: "👨‍⚕️" },
            { label: "This Month", val: prescriptions.filter(p => { try { const d = new Date(p.appointment?.appointmentTime); return d.getMonth() === new Date().getMonth(); } catch { return false; } }).length, color: "#34d399", rgb: "52,211,153", icon: "📅" },
          ].map(s => (
            <div key={s.label} style={{
              borderRadius: "14px", padding: "16px 20px",
              background: `rgba(${s.rgb},0.06)`, border: `1px solid rgba(${s.rgb},0.15)`,
              display: "flex", alignItems: "center", gap: "12px",
            }}>
              <div style={{
                width: "40px", height: "40px", borderRadius: "10px", flexShrink: 0,
                background: `rgba(${s.rgb},0.12)`, border: `1px solid rgba(${s.rgb},0.2)`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px",
              }}>{s.icon}</div>
              <div>
                <div style={{ fontSize: "22px", fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.val}</div>
                <div style={{ fontSize: "11px", color: "#475569", marginTop: "3px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em" }}>{s.label}</div>
              </div>
            </div>
          ))}

          {/* Search */}
          <div style={{ position: "relative", minWidth: "220px" }}>
            <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", fontSize: "15px", pointerEvents: "none" }}>🔍</span>
            <input
              className="search-input"
              placeholder="Search medicine or doctor..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ height: "100%" }}
            />
          </div>
        </div>

        {/* ── LOADING ── */}
        {loading && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "16px" }}>
            {[1, 2, 3].map(i => <div key={i} className="skeleton" style={{ height: "200px" }} />)}
          </div>
        )}

        {/* ── EMPTY STATE ── */}
        {!loading && filtered.length === 0 && (
          <div style={{
            borderRadius: "18px", padding: "64px 40px", textAlign: "center",
            background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
          }}>
            <div style={{ fontSize: "52px", marginBottom: "16px", animation: "float 3s ease-in-out infinite" }}>💊</div>
            <div style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>No prescriptions found</div>
            <div style={{ fontSize: "13px", color: "#475569" }}>
              {search ? `No results for "${search}"` : "Your prescriptions will appear here after a completed appointment."}
            </div>
          </div>
        )}

        {/* ── PRESCRIPTION CARDS GRID ── */}
        {!loading && filtered.length > 0 && (
          <div className="fu2" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "18px" }}>
            {filtered.map((p, idx) => {
              const pill = pillColors[idx % pillColors.length];
              return (
                <div
                  key={p.id}
                  className="rx-card"
                  style={{
                    borderRadius: "18px",
                    background: "rgba(255,255,255,0.03)",
                    border: `1px solid rgba(${pill.rgb},0.2)`,
                    boxShadow: "0 2px 12px rgba(0,0,0,0.22)",
                    overflow: "hidden",
                    animation: `fadeUp 0.4s ${idx * 0.06}s ease both`,
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  {/* Card top accent bar */}
                  <div style={{
                    height: "4px",
                    background: `linear-gradient(90deg, ${pill.color}, transparent)`,
                  }} />

                  <div style={{ padding: "22px 24px", display: "flex", flexDirection: "column", gap: "16px", flex: 1 }}>

                    {/* Medicine header */}
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <div style={{
                          width: "48px", height: "48px", borderRadius: "13px", flexShrink: 0,
                          background: `rgba(${pill.rgb},0.12)`, border: `1px solid rgba(${pill.rgb},0.25)`,
                          display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px",
                        }}>💊</div>
                        <div>
                          <div style={{ fontSize: "16px", fontWeight: 800, color: "#fff", letterSpacing: "-0.01em" }}>
                            {p.medicine || "—"}
                          </div>
                          <div style={{ fontSize: "11px", color: "#475569", marginTop: "2px" }}>Prescribed Medicine</div>
                        </div>
                      </div>
                      <span style={{
                        padding: "4px 10px", borderRadius: "999px", fontSize: "11px", fontWeight: 700,
                        background: `rgba(${pill.rgb},0.1)`, color: pill.color,
                        border: `1px solid rgba(${pill.rgb},0.2)`, flexShrink: 0,
                      }}>Rx #{idx + 1}</span>
                    </div>

                    {/* Divider */}
                    <div style={{ height: "1px", background: "rgba(255,255,255,0.06)" }} />

                    {/* Details grid */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                      <div style={{
                        borderRadius: "10px", padding: "12px 14px",
                        background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
                      }}>
                        <div style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#475569", marginBottom: "5px" }}>
                          💉 Dosage
                        </div>
                        <div style={{ fontSize: "13px", fontWeight: 600, color: "#e2e8f0" }}>
                          {p.dosage || "—"}
                        </div>
                      </div>
                      <div style={{
                        borderRadius: "10px", padding: "12px 14px",
                        background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
                      }}>
                        <div style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#475569", marginBottom: "5px" }}>
                          👨‍⚕️ Doctor
                        </div>
                        <div style={{ fontSize: "13px", fontWeight: 600, color: "#38bdf8" }}>
                          Dr. {p.appointment?.doctor?.name || "—"}
                        </div>
                      </div>
                    </div>

                    {/* Notes */}
                    {p.notes && (
                      <div style={{
                        borderRadius: "10px", padding: "12px 14px",
                        background: `rgba(${pill.rgb},0.05)`, border: `1px solid rgba(${pill.rgb},0.12)`,
                      }}>
                        <div style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#475569", marginBottom: "5px" }}>
                          📝 Notes
                        </div>
                        <div style={{ fontSize: "13px", color: "#94a3b8", lineHeight: 1.55 }}>
                          {p.notes}
                        </div>
                      </div>
                    )}

                    {/* Footer: date */}
                    <div style={{
                      display: "flex", alignItems: "center", gap: "6px",
                      paddingTop: "10px", borderTop: "1px solid rgba(255,255,255,0.05)",
                      marginTop: "auto",
                    }}>
                      <span style={{ fontSize: "12px" }}>🕐</span>
                      <span style={{ fontSize: "12px", color: "#475569" }}>
                        {formatTime(p.appointment?.appointmentTime)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}