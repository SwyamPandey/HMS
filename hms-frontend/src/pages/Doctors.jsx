// import { useEffect, useState } from "react";
// import api from "../services/api";
// import React from "react";
// export default function Doctors() {

//   const [doctors,setDoctors] = useState([]);
//   const [time,setTime] = useState("");

//   useEffect(()=>{
//     fetchDoctors();
//   },[]);

//   const fetchDoctors = async () => {

//     const res = await api.get("/appointments/doctors");
//     setDoctors(res.data);

//   };

//   const bookAppointment = async (doctorId) => {

//     if(!time){
//       alert("Please select date and time");
//       return;
//     }

//     try{

//       await api.post("/appointments",{
//         doctorId: doctorId,
//         appointmentTime: time
//       });

//       alert("Appointment booked successfully");

//     }catch(err){
//       console.error(err);
//       alert("Booking failed");

//     }

//   };

//   return (

//     <div className="p-8">

//       <h1 className="text-2xl font-bold mb-6">
//         Available Doctors
//       </h1>

//       <div className="mb-6">

//         <label className="block mb-2">Select Time</label>

//         <input
//           type="datetime-local"
//           className="border p-2 rounded"
//           onChange={(e)=>setTime(e.target.value)}
//         />

//       </div>

//       <div className="grid grid-cols-3 gap-4">

//         {doctors.map((doctor)=>(

//           <div
//             key={doctor.id}
//             className="border rounded p-4 shadow"
//           >

//             <h2 className="text-lg font-semibold mb-2">
//               {doctor.name}
//             </h2>

//             <button
//               onClick={()=>bookAppointment(doctor.id)}
//               className="bg-blue-500 text-white px-4 py-2 rounded"
//             >
//               Book Appointment
//             </button>

//           </div>

//         ))}

//       </div>

//     </div>

//   );
// }

import { useEffect, useState } from "react";
import api from "../services/api";
import React from "react";

const SPECIALTIES = ["General Physician", "Cardiologist", "Neurologist", "Orthopedic", "Dermatologist", "Pediatrician"];
const AVATAR_COLORS = [
  { bg: "linear-gradient(135deg, #38bdf8, #6366f1)", border: "rgba(56,189,248,0.4)" },
  { bg: "linear-gradient(135deg, #34d399, #0ea5e9)", border: "rgba(52,211,153,0.4)" },
  { bg: "linear-gradient(135deg, #a78bfa, #ec4899)", border: "rgba(167,139,250,0.4)" },
  { bg: "linear-gradient(135deg, #fb923c, #f43f5e)", border: "rgba(251,146,60,0.4)" },
  { bg: "linear-gradient(135deg, #f472b6, #a78bfa)", border: "rgba(244,114,182,0.4)" },
];

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState({});
  const [booked, setBooked] = useState({});
  const [search, setSearch] = useState("");
  const [hoveredDoc, setHoveredDoc] = useState(null);

  useEffect(() => { fetchDoctors(); }, []);

  const fetchDoctors = async () => {
    setLoading(true);
    const res = await api.get("/appointments/doctors");
    setDoctors(res.data);
    setLoading(false);
  };

  const bookAppointment = async (doctorId) => {
    if (!time) {
      // shake the datetime input instead of alert
      const el = document.getElementById("hms-time-input");
      if (el) {
        el.style.borderColor = "rgba(248,113,113,0.6)";
        el.style.background = "rgba(248,113,113,0.08)";
        setTimeout(() => {
          el.style.borderColor = "rgba(255,255,255,0.1)";
          el.style.background = "rgba(255,255,255,0.05)";
        }, 1400);
      }
      return;
    }
    setBooking(p => ({ ...p, [doctorId]: true }));
    try {
      await api.post("/appointments", { doctorId, appointmentTime: time });
      setBooked(p => ({ ...p, [doctorId]: true }));
    } catch (err) {
      console.error(err);
      alert("Booking failed. Please try again.");
    } finally {
      setBooking(p => ({ ...p, [doctorId]: false }));
    }
  };

  const filtered = doctors.filter(d =>
    !search || d.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{
      minHeight: "100vh", width: "100%",
      background: "linear-gradient(135deg, #0a0f1e 0%, #0d1b2e 50%, #0a1628 100%)",
      fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
      color: "#fff", boxSizing: "border-box",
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
        @keyframes pop {
          0%   { transform: scale(1); }
          50%  { transform: scale(1.07); }
          100% { transform: scale(1); }
        }
        .doc-card {
          transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
        }
        .doc-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 28px 56px rgba(0,0,0,0.45) !important;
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
        .book-btn {
          width: 100%; padding: 11px; border-radius: 11px;
          font-size: 13px; font-weight: 700; cursor: pointer;
          border: none; font-family: inherit;
          transition: all 0.2s; display: flex; align-items: center;
          justify-content: center; gap: 7px;
        }
        .book-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .hms-dt-input {
          padding: 11px 16px; border-radius: 12px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: #fff; font-size: 14px; outline: none;
          transition: border-color 0.2s, background 0.2s;
          font-family: inherit; cursor: pointer;
          color-scheme: dark;
        }
        .hms-dt-input:focus {
          border-color: rgba(56,189,248,0.5);
          background: rgba(56,189,248,0.06);
        }
        .hms-search {
          width: 100%; padding: 11px 16px 11px 42px;
          border-radius: 12px; background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: #fff; font-size: 14px; outline: none;
          transition: border-color 0.2s; font-family: inherit;
        }
        .hms-search::placeholder { color: #334155; }
        .hms-search:focus { border-color: rgba(56,189,248,0.4); }
        .fu  { animation: fadeUp 0.4s ease both; }
        .fu1 { animation: fadeUp 0.4s 0.08s ease both; }
        .fu2 { animation: fadeUp 0.4s 0.16s ease both; }
        .fu3 { animation: fadeUp 0.4s 0.24s ease both; }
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
            <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#38bdf8" }}>MediCare HMS</div>
            <div style={{ fontSize: "15px", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1 }}>Book Appointment</div>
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
            <div style={{ fontSize: "10px", color: "#475569" }}>Book a visit</div>
          </div>
        </div>
      </nav>

      <main style={{ padding: "36px 40px", display: "flex", flexDirection: "column", gap: "24px" }}>

        {/* ── HEADER ── */}
        <div className="fu" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <h1 style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "4px" }}>
              👨‍⚕️ Available Doctors
            </h1>
            <p style={{ fontSize: "13px", color: "#64748b" }}>
              Choose a doctor and pick your preferred date & time
            </p>
          </div>
          <div style={{
            padding: "8px 16px", borderRadius: "999px",
            background: "rgba(56,189,248,0.08)", border: "1px solid rgba(56,189,248,0.2)",
            fontSize: "13px", fontWeight: 600, color: "#38bdf8",
            display: "flex", alignItems: "center", gap: "6px",
          }}>
            🟢 {doctors.length} Doctors Online
          </div>
        </div>

        {/* ── BOOKING BAR ── */}
        <div className="fu1" style={{
          borderRadius: "18px", padding: "24px 28px",
          background: "linear-gradient(120deg, rgba(56,189,248,0.08), rgba(99,102,241,0.06))",
          border: "1px solid rgba(56,189,248,0.18)",
          display: "flex", alignItems: "flex-end", gap: "20px", flexWrap: "wrap",
        }}>
          <div style={{ flex: 1, minWidth: "220px" }}>
            <label style={{
              display: "block", fontSize: "11px", fontWeight: 700,
              letterSpacing: "0.1em", textTransform: "uppercase",
              color: "#38bdf8", marginBottom: "8px",
            }}>
              📅 Select Date & Time
            </label>
            <input
              id="hms-time-input"
              type="datetime-local"
              className="hms-dt-input"
              style={{ width: "100%" }}
              onChange={e => setTime(e.target.value)}
            />
          </div>
          <div style={{
            padding: "12px 18px", borderRadius: "12px",
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)",
            fontSize: "13px", color: "#475569", lineHeight: 1.55, maxWidth: "280px",
          }}>
            <span style={{ color: "#f59e0b", marginRight: "6px" }}>ℹ️</span>
            Pick your preferred slot first, then click <strong style={{ color: "#94a3b8" }}>Book</strong> on any doctor card below.
          </div>
        </div>

        {/* ── SEARCH + STATS ── */}
        <div className="fu2" style={{ display: "flex", gap: "14px", alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ position: "relative", flex: 1, minWidth: "200px" }}>
            <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", fontSize: "15px", pointerEvents: "none" }}>🔍</span>
            <input
              className="hms-search"
              placeholder="Search doctor by name..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div style={{
            padding: "10px 18px", borderRadius: "12px",
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)",
            fontSize: "13px", color: "#64748b", whiteSpace: "nowrap",
          }}>
            Showing <strong style={{ color: "#fff" }}>{filtered.length}</strong> of {doctors.length} doctors
          </div>
        </div>

        {/* ── SKELETON LOADING ── */}
        {loading && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "18px" }}>
            {[1,2,3,4,5,6].map(i => <div key={i} className="skeleton" style={{ height: "220px" }} />)}
          </div>
        )}

        {/* ── EMPTY STATE ── */}
        {!loading && filtered.length === 0 && (
          <div style={{
            borderRadius: "18px", padding: "64px 40px", textAlign: "center",
            background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
          }}>
            <div style={{ fontSize: "52px", marginBottom: "16px" }}>👨‍⚕️</div>
            <div style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>No doctors found</div>
            <div style={{ fontSize: "13px", color: "#475569" }}>
              {search ? `No results for "${search}"` : "No doctors available at the moment."}
            </div>
          </div>
        )}

        {/* ── DOCTOR CARDS ── */}
        {!loading && filtered.length > 0 && (
          <div className="fu3" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "18px" }}>
            {filtered.map((doctor, idx) => {
              const av = AVATAR_COLORS[idx % AVATAR_COLORS.length];
              const spec = SPECIALTIES[idx % SPECIALTIES.length];
              const isBooked = booked[doctor.id];
              const isBooking = booking[doctor.id];
              const isHovered = hoveredDoc === doctor.id;

              return (
                <div
                  key={doctor.id}
                  className="doc-card"
                  onMouseEnter={() => setHoveredDoc(doctor.id)}
                  onMouseLeave={() => setHoveredDoc(null)}
                  style={{
                    borderRadius: "18px", overflow: "hidden",
                    background: isBooked ? "rgba(52,211,153,0.06)" : "rgba(255,255,255,0.035)",
                    border: isBooked
                      ? "1px solid rgba(52,211,153,0.3)"
                      : isHovered ? "1px solid rgba(56,189,248,0.3)" : "1px solid rgba(255,255,255,0.07)",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.22)",
                    animation: `fadeUp 0.4s ${idx * 0.05}s ease both`,
                    display: "flex", flexDirection: "column",
                  }}
                >
                  {/* Card top strip */}
                  <div style={{
                    height: "5px",
                    background: isBooked
                      ? "linear-gradient(90deg, #34d399, #0ea5e9)"
                      : av.bg,
                  }} />

                  <div style={{ padding: "22px 22px 20px", display: "flex", flexDirection: "column", gap: "16px", flex: 1 }}>

                    {/* Avatar + name */}
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div style={{
                        width: "56px", height: "56px", borderRadius: "50%", flexShrink: 0,
                        background: av.bg, border: `2px solid ${av.border}`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "22px",
                      }}>👨‍⚕️</div>
                      <div>
                        <div style={{ fontSize: "16px", fontWeight: 800, color: "#fff", letterSpacing: "-0.01em" }}>
                          Dr. {doctor.name}
                        </div>
                        <div style={{ fontSize: "12px", color: "#64748b", marginTop: "3px" }}>
                          {spec}
                        </div>
                      </div>
                    </div>

                    {/* Info chips */}
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      {[
                        { icon: "⭐", label: "4.8 Rating" },
                        { icon: "🏥", label: "In-Person" },
                      ].map(chip => (
                        <span key={chip.label} style={{
                          display: "inline-flex", alignItems: "center", gap: "4px",
                          padding: "4px 10px", borderRadius: "999px", fontSize: "11px",
                          fontWeight: 600, color: "#94a3b8",
                          background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
                        }}>
                          {chip.icon} {chip.label}
                        </span>
                      ))}
                    </div>

                    {/* Divider */}
                    <div style={{ height: "1px", background: "rgba(255,255,255,0.06)" }} />

                    {/* Selected time preview */}
                    <div style={{
                      padding: "10px 14px", borderRadius: "10px",
                      background: time ? "rgba(56,189,248,0.07)" : "rgba(255,255,255,0.03)",
                      border: `1px solid ${time ? "rgba(56,189,248,0.2)" : "rgba(255,255,255,0.06)"}`,
                      display: "flex", alignItems: "center", gap: "8px",
                    }}>
                      <span style={{ fontSize: "14px" }}>🕐</span>
                      <span style={{ fontSize: "12px", color: time ? "#94a3b8" : "#334155" }}>
                        {time
                          ? new Date(time).toLocaleString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })
                          : "No time selected yet"}
                      </span>
                    </div>

                    {/* Book button */}
                    <button
                      className="book-btn"
                      onClick={() => bookAppointment(doctor.id)}
                      disabled={isBooking || isBooked}
                      style={{
                        background: isBooked
                          ? "rgba(52,211,153,0.15)"
                          : "linear-gradient(135deg, rgba(56,189,248,0.2), rgba(99,102,241,0.2))",
                        border: isBooked
                          ? "1px solid rgba(52,211,153,0.35)"
                          : "1px solid rgba(56,189,248,0.3)",
                        color: isBooked ? "#34d399" : "#fff",
                      }}
                    >
                      {isBooked ? "✅ Appointment Booked!" : isBooking ? "Booking..." : "📅 Book Appointment"}
                    </button>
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