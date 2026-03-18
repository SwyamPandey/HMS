// import { useEffect, useState } from "react";
// import api from "../services/api";
// import React from "react";
// import { jwtDecode } from "jwt-decode";

// export default function DoctorAppointments() {
//   const [appointments, setAppointments] = useState([]);
//   const [form, setForm] = useState({});
//   const [submitting, setSubmitting] = useState({});
//   const [completing, setCompleting] = useState({});

//   // Read logged-in doctor's name from JWT token
//   const doctorName = (() => {
//     try {
//       const token = localStorage.getItem("token");
//       if (!token) return "Doctor";
//       const decoded = jwtDecode(token);
//       return decoded.name || decoded.sub || "Doctor";
//     } catch { return "Doctor"; }
//   })();

//   useEffect(() => {
//     fetchAppointments();
//   }, []);

//   const fetchAppointments = async () => {
//     const res = await api.get("/appointments/my");
//     setAppointments(res.data);
//   };

//   const completeAppointment = async (id) => {
//     setCompleting(p => ({ ...p, [id]: true }));
//     await api.patch(`/appointments/${id}/complete`);
//     setCompleting(p => ({ ...p, [id]: false }));
//     fetchAppointments();
//   };

//   const handleChange = (id, field, value) => {
//     setForm({ ...form, [id]: { ...form[id], [field]: value } });
//   };

//   const submitPrescription = async (id) => {
//     const data = form[id] || {};
//     setSubmitting(p => ({ ...p, [id]: true }));
//     try {
//       await api.post("/prescriptions", {
//         appointmentId: id,
//         medicine: data.medicine,
//         dosage: data.dosage,
//         notes: data.notes,
//       });
//       alert("Prescription saved successfully!");
//     } catch (err) {
//       alert(err.response?.data?.message || "Prescription already exists");
//     } finally {
//       setSubmitting(p => ({ ...p, [id]: false }));
//     }
//   };

//   const booked = appointments.filter(a => a.status === "BOOKED");
//   const completed = appointments.filter(a => a.status === "COMPLETED");

//   const formatTime = (t) => {
//     try {
//       return new Date(t).toLocaleString("en-US", {
//         weekday: "short", month: "short", day: "numeric",
//         hour: "2-digit", minute: "2-digit",
//       });
//     } catch { return t; }
//   };

//   return (
//     <div style={{
//       minHeight: "100vh",
//       width: "100%",
//       background: "linear-gradient(135deg, #0a0f1e 0%, #0d1b2e 50%, #0a1628 100%)",
//       fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
//       color: "#fff",
//       boxSizing: "border-box",
//     }}>
//       <style>{`
//         * { box-sizing: border-box; }
//         @keyframes fadeUp {
//           from { opacity: 0; transform: translateY(14px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes spin {
//           to { transform: rotate(360deg); }
//         }
//         .appt-card { transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease; }
//         .appt-card:hover {
//           transform: translateY(-3px);
//           box-shadow: 0 16px 40px rgba(0,0,0,0.35) !important;
//           border-color: rgba(56,189,248,0.25) !important;
//         }
//         .hms-input {
//           width: 100%;
//           padding: 11px 14px;
//           borderRadius: 10px;
//           background: rgba(255,255,255,0.05);
//           border: 1px solid rgba(255,255,255,0.1);
//           color: #fff;
//           fontSize: 13px;
//           outline: none;
//           transition: border-color 0.2s, background 0.2s;
//           fontFamily: inherit;
//         }
//         .hms-input::placeholder { color: #475569; }
//         .hms-input:focus {
//           border-color: rgba(99,102,241,0.5);
//           background: rgba(99,102,241,0.06);
//         }
//         .hms-btn-green {
//           display: inline-flex; align-items: center; gap: 7px;
//           padding: 10px 20px; border-radius: 10px; border: none;
//           background: rgba(52,211,153,0.15); border: 1px solid rgba(52,211,153,0.3);
//           color: #34d399; font-weight: 600; font-size: 13px;
//           cursor: pointer; transition: all 0.2s; font-family: inherit;
//         }
//         .hms-btn-green:hover { background: rgba(52,211,153,0.25); border-color: rgba(52,211,153,0.5); }
//         .hms-btn-green:disabled { opacity: 0.5; cursor: not-allowed; }
//         .hms-btn-blue {
//           display: inline-flex; align-items: center; gap: 7px;
//           padding: 10px 20px; border-radius: 10px;
//           background: rgba(99,102,241,0.15); border: 1px solid rgba(99,102,241,0.3);
//           color: #818cf8; font-weight: 600; font-size: 13px;
//           cursor: pointer; transition: all 0.2s; font-family: inherit;
//         }
//         .hms-btn-blue:hover { background: rgba(99,102,241,0.25); border-color: rgba(99,102,241,0.5); }
//         .hms-btn-blue:disabled { opacity: 0.5; cursor: not-allowed; }
//         .section-fadeup { animation: fadeUp 0.45s ease both; }
//         .section-fadeup-1 { animation: fadeUp 0.45s 0.1s ease both; }
//         .section-fadeup-2 { animation: fadeUp 0.45s 0.2s ease both; }
//       `}</style>

//       {/* ── NAVBAR ── */}
//       <nav style={{
//         width: "100%", padding: "0 40px", height: "66px",
//         display: "flex", alignItems: "center", justifyContent: "space-between",
//         borderBottom: "1px solid rgba(255,255,255,0.06)",
//         background: "rgba(10,15,30,0.8)", backdropFilter: "blur(12px)",
//         position: "sticky", top: 0, zIndex: 100,
//       }}>
//         <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
//           <div style={{
//             width: "38px", height: "38px", borderRadius: "10px",
//             background: "linear-gradient(135deg, #38bdf8, #6366f1)",
//             display: "flex", alignItems: "center", justifyContent: "center", fontSize: "17px",
//           }}>🏥</div>
//           <div>
//             <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#38bdf8" }}>MediCare HMS</div>
//             <div style={{ fontSize: "15px", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1 }}>Doctor Portal</div>
//           </div>
//         </div>
//         <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//           <div style={{
//             width: "34px", height: "34px", borderRadius: "50%",
//             background: "linear-gradient(135deg, #6366f1, #a78bfa)",
//             display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px",
//             border: "2px solid rgba(99,102,241,0.4)",
//           }}>👨‍⚕️</div>
//           <div>
//             <div style={{ fontSize: "13px", fontWeight: 600, color: "#fff" }}>Doctor</div>
//             <div style={{ fontSize: "10px", color: "#475569" }}>On Duty</div>
//           </div>
//         </div>
//       </nav>

//       {/* ── MAIN ── */}
//       <main style={{ padding: "36px 40px", display: "flex", flexDirection: "column", gap: "28px" }}>

//         {/* Page header */}
//         <div className="section-fadeup" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
//           <div>
//             <h1 style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "4px" }}>
//               📋 Doctor Appointments
//             </h1>
//             <p style={{ fontSize: "13px", color: "#64748b" }}>
//               Manage your scheduled appointments and issue prescriptions
//             </p>
//           </div>
//           {/* Summary chips */}
//           <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
//             <div style={{
//               padding: "8px 16px", borderRadius: "999px",
//               background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.25)",
//               fontSize: "13px", fontWeight: 600, color: "#34d399",
//               display: "flex", alignItems: "center", gap: "6px",
//             }}>
//               🟢 {booked.length} Booked
//             </div>
//             <div style={{
//               padding: "8px 16px", borderRadius: "999px",
//               background: "rgba(56,189,248,0.1)", border: "1px solid rgba(56,189,248,0.25)",
//               fontSize: "13px", fontWeight: 600, color: "#38bdf8",
//               display: "flex", alignItems: "center", gap: "6px",
//             }}>
//               ✅ {completed.length} Completed
//             </div>
//             <div style={{
//               padding: "8px 16px", borderRadius: "999px",
//               background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
//               fontSize: "13px", fontWeight: 600, color: "#94a3b8",
//               display: "flex", alignItems: "center", gap: "6px",
//             }}>
//               📊 {appointments.length} Total
//             </div>
//           </div>
//         </div>

//         {/* Empty state */}
//         {appointments.length === 0 && (
//           <div className="section-fadeup-1" style={{
//             borderRadius: "18px", padding: "60px 40px", textAlign: "center",
//             background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
//           }}>
//             <div style={{ fontSize: "48px", marginBottom: "16px" }}>🗓️</div>
//             <div style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>No appointments yet</div>
//             <div style={{ fontSize: "13px", color: "#64748b" }}>Your scheduled appointments will appear here.</div>
//           </div>
//         )}

//         {/* ── BOOKED SECTION ── */}
//         {booked.length > 0 && (
//           <div className="section-fadeup-1">
//             <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
//               <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#34d399" }} />
//               <h2 style={{ fontSize: "14px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#34d399" }}>
//                 Upcoming — Booked
//               </h2>
//             </div>
//             <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "16px" }}>
//               {booked.map(a => (
//                 <div key={a.id} className="appt-card" style={{
//                   borderRadius: "16px", padding: "24px",
//                   background: "rgba(255,255,255,0.035)",
//                   border: "1px solid rgba(52,211,153,0.15)",
//                   boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
//                 }}>
//                   {/* card top */}
//                   <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "16px" }}>
//                     <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
//                       <div style={{
//                         width: "44px", height: "44px", borderRadius: "50%",
//                         background: "linear-gradient(135deg, rgba(52,211,153,0.2), rgba(56,189,248,0.15))",
//                         border: "1px solid rgba(52,211,153,0.3)",
//                         display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px",
//                       }}>👤</div>
//                       <div>
//                         <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff" }}>{a.patient?.name || "Patient"}</div>
//                         <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>Patient</div>
//                       </div>
//                     </div>
//                     <span style={{
//                       padding: "4px 10px", borderRadius: "999px", fontSize: "11px", fontWeight: 700,
//                       background: "rgba(52,211,153,0.12)", color: "#34d399", border: "1px solid rgba(52,211,153,0.22)",
//                     }}>BOOKED</span>
//                   </div>

//                   {/* time */}
//                   <div style={{
//                     display: "flex", alignItems: "center", gap: "8px",
//                     padding: "10px 14px", borderRadius: "10px",
//                     background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)",
//                     marginBottom: "16px",
//                   }}>
//                     <span style={{ fontSize: "14px" }}>🕐</span>
//                     <span style={{ fontSize: "13px", color: "#94a3b8" }}>{formatTime(a.appointmentTime)}</span>
//                   </div>

//                   <button
//                     className="hms-btn-green"
//                     onClick={() => completeAppointment(a.id)}
//                     disabled={completing[a.id]}
//                     style={{ width: "100%", justifyContent: "center" }}
//                   >
//                     {completing[a.id] ? "Completing..." : "✓ Mark as Complete"}
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* ── COMPLETED SECTION ── */}
//         {completed.length > 0 && (
//           <div className="section-fadeup-2">
//             <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
//               <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#818cf8" }} />
//               <h2 style={{ fontSize: "14px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#818cf8" }}>
//                 Completed — Write Prescription
//               </h2>
//             </div>
//             <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
//               {completed.map(a => (
//                 <div key={a.id} className="appt-card" style={{
//                   borderRadius: "16px", padding: "28px",
//                   background: "rgba(255,255,255,0.035)",
//                   border: "1px solid rgba(99,102,241,0.18)",
//                   boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
//                 }}>
//                   {/* top row */}
//                   <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px", flexWrap: "wrap", gap: "10px" }}>
//                     <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
//                       <div style={{
//                         width: "44px", height: "44px", borderRadius: "50%",
//                         background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(167,139,250,0.15))",
//                         border: "1px solid rgba(99,102,241,0.3)",
//                         display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px",
//                       }}>👤</div>
//                       <div>
//                         <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff" }}>{a.patient?.name || "Patient"}</div>
//                         <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px", display: "flex", alignItems: "center", gap: "5px" }}>
//                           <span>🕐</span> {formatTime(a.appointmentTime)}
//                         </div>
//                       </div>
//                     </div>
//                     <span style={{
//                       padding: "4px 10px", borderRadius: "999px", fontSize: "11px", fontWeight: 700,
//                       background: "rgba(99,102,241,0.12)", color: "#818cf8", border: "1px solid rgba(99,102,241,0.22)",
//                     }}>✓ COMPLETED</span>
//                   </div>

//                   {/* prescription form */}
//                   <div style={{
//                     borderRadius: "12px", padding: "20px",
//                     background: "rgba(99,102,241,0.05)", border: "1px solid rgba(99,102,241,0.12)",
//                   }}>
//                     <div style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#818cf8", marginBottom: "14px" }}>
//                       💊 Write Prescription
//                     </div>
//                     <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "10px" }}>
//                       <div>
//                         <label style={{ display: "block", fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#475569", marginBottom: "6px" }}>
//                           Medicine
//                         </label>
//                         <input
//                           className="hms-input"
//                           placeholder="e.g. Paracetamol 500mg"
//                           onChange={e => handleChange(a.id, "medicine", e.target.value)}
//                           style={{ width: "100%", padding: "11px 14px", borderRadius: "10px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", fontSize: "13px", outline: "none", fontFamily: "inherit" }}
//                         />
//                       </div>
//                       <div>
//                         <label style={{ display: "block", fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#475569", marginBottom: "6px" }}>
//                           Dosage
//                         </label>
//                         <input
//                           className="hms-input"
//                           placeholder="e.g. Twice daily"
//                           onChange={e => handleChange(a.id, "dosage", e.target.value)}
//                           style={{ width: "100%", padding: "11px 14px", borderRadius: "10px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", fontSize: "13px", outline: "none", fontFamily: "inherit" }}
//                         />
//                       </div>
//                     </div>
//                     <div style={{ marginBottom: "14px" }}>
//                       <label style={{ display: "block", fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#475569", marginBottom: "6px" }}>
//                         Notes
//                       </label>
//                       <input
//                         className="hms-input"
//                         placeholder="Additional notes for the patient..."
//                         onChange={e => handleChange(a.id, "notes", e.target.value)}
//                         style={{ width: "100%", padding: "11px 14px", borderRadius: "10px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", fontSize: "13px", outline: "none", fontFamily: "inherit" }}
//                       />
//                     </div>
//                     <button
//                       className="hms-btn-blue"
//                       onClick={() => submitPrescription(a.id)}
//                       disabled={submitting[a.id]}
//                       style={{ width: "100%", justifyContent: "center" }}
//                     >
//                       {submitting[a.id] ? "Saving..." : "💾 Save Prescription"}
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }





import { useEffect, useState } from "react";
import api from "../services/api";
import React from "react";

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    setLoading(true);
    const res = await api.get("/appointments/my");
    setAppointments(res.data);
    setLoading(false);
  };

  const formatTime = (t) => {
    try {
      return new Date(t).toLocaleString("en-US", {
        weekday: "short", month: "short", day: "numeric",
        hour: "2-digit", minute: "2-digit",
      });
    } catch { return t; }
  };

  const statusConfig = {
    BOOKED: { color: "#34d399", rgb: "52,211,153", bg: "rgba(52,211,153,0.1)", border: "rgba(52,211,153,0.25)", label: "Booked", icon: "🟢" },
    COMPLETED: { color: "#38bdf8", rgb: "56,189,248", bg: "rgba(56,189,248,0.1)", border: "rgba(56,189,248,0.25)", label: "Completed", icon: "✅" },
    CANCELLED: { color: "#f87171", rgb: "248,113,113", bg: "rgba(248,113,113,0.1)", border: "rgba(248,113,113,0.25)", label: "Cancelled", icon: "❌" },
  };

  const filters = ["ALL", "BOOKED", "COMPLETED", "CANCELLED"];
  const filtered = filter === "ALL" ? appointments : appointments.filter(a => a.status === filter);

  const counts = {
    ALL: appointments.length,
    BOOKED: appointments.filter(a => a.status === "BOOKED").length,
    COMPLETED: appointments.filter(a => a.status === "COMPLETED").length,
    CANCELLED: appointments.filter(a => a.status === "CANCELLED").length,
  };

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
        .appt-card {
          transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
        }
        .appt-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 44px rgba(0,0,0,0.4) !important;
        }
        .filter-btn {
          padding: 8px 18px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          font-family: inherit;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.04);
          color: #64748b;
        }
        .filter-btn:hover { color: #fff; border-color: rgba(255,255,255,0.2); }
        .filter-btn.active {
          background: rgba(56,189,248,0.12);
          border-color: rgba(56,189,248,0.35);
          color: #38bdf8;
        }
        .skeleton {
          border-radius: 16px;
          background: linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 75%);
          background-size: 600px 100%;
          animation: shimmer 1.4s infinite linear;
        }
        .fu { animation: fadeUp 0.4s ease both; }
        .fu1 { animation: fadeUp 0.4s 0.05s ease both; }
        .fu2 { animation: fadeUp 0.4s 0.1s ease both; }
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
              My Appointments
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

        {/* ── PAGE HEADER ── */}
        <div className="fu" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <h1 style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "4px" }}>
              📋 My Appointments
            </h1>
            <p style={{ fontSize: "13px", color: "#64748b" }}>
              Track and review all your scheduled visits
            </p>
          </div>
          <button
            onClick={fetchAppointments}
            style={{
              display: "flex", alignItems: "center", gap: "7px",
              padding: "9px 18px", borderRadius: "10px",
              background: "rgba(56,189,248,0.08)", border: "1px solid rgba(56,189,248,0.2)",
              color: "#38bdf8", fontSize: "13px", fontWeight: 600,
              cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s",
            }}
            onMouseEnter={e => Object.assign(e.currentTarget.style, { background: "rgba(56,189,248,0.16)", borderColor: "rgba(56,189,248,0.4)" })}
            onMouseLeave={e => Object.assign(e.currentTarget.style, { background: "rgba(56,189,248,0.08)", borderColor: "rgba(56,189,248,0.2)" })}
          >
            🔄 Refresh
          </button>
        </div>

        {/* ── STATS ROW ── */}
        <div className="fu1" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "14px" }}>
          {[
            { label: "Total", count: counts.ALL, color: "#94a3b8", rgb: "148,163,184", icon: "📊" },
            { label: "Booked", count: counts.BOOKED, color: "#34d399", rgb: "52,211,153", icon: "🟢" },
            { label: "Completed", count: counts.COMPLETED, color: "#38bdf8", rgb: "56,189,248", icon: "✅" },
            { label: "Cancelled", count: counts.CANCELLED, color: "#f87171", rgb: "248,113,113", icon: "❌" },
          ].map(s => (
            <div key={s.label} style={{
              borderRadius: "14px", padding: "18px 20px",
              background: `rgba(${s.rgb},0.06)`,
              border: `1px solid rgba(${s.rgb},0.15)`,
              display: "flex", alignItems: "center", gap: "12px",
            }}>
              <div style={{
                width: "40px", height: "40px", borderRadius: "10px", flexShrink: 0,
                background: `rgba(${s.rgb},0.12)`, border: `1px solid rgba(${s.rgb},0.2)`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px",
              }}>{s.icon}</div>
              <div>
                <div style={{ fontSize: "22px", fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.count}</div>
                <div style={{ fontSize: "11px", color: "#475569", marginTop: "3px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em" }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── FILTER TABS ── */}
        <div className="fu2" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {filters.map(f => (
            <button
              key={f}
              className={`filter-btn${filter === f ? " active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f === "ALL" ? `All (${counts.ALL})` : `${statusConfig[f]?.icon || ""} ${f[0] + f.slice(1).toLowerCase()} (${counts[f]})`}
            </button>
          ))}
        </div>

        {/* ── LOADING SKELETONS ── */}
        {loading && (
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {[1, 2, 3].map(i => (
              <div key={i} className="skeleton" style={{ height: "110px" }} />
            ))}
          </div>
        )}

        {/* ── EMPTY STATE ── */}
        {!loading && filtered.length === 0 && (
          <div style={{
            borderRadius: "18px", padding: "64px 40px", textAlign: "center",
            background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
          }}>
            <div style={{ fontSize: "52px", marginBottom: "16px" }}>🗓️</div>
            <div style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>No appointments found</div>
            <div style={{ fontSize: "13px", color: "#475569" }}>
              {filter === "ALL" ? "You have no appointments yet." : `No ${filter.toLowerCase()} appointments.`}
            </div>
          </div>
        )}

        {/* ── APPOINTMENT CARDS ── */}
        {!loading && filtered.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {filtered.map((a, idx) => {
              const st = statusConfig[a.status] || statusConfig.BOOKED;
              return (
                <div
                  key={a.id}
                  className="appt-card"
                  style={{
                    borderRadius: "16px",
                    padding: "22px 26px",
                    background: "rgba(255,255,255,0.03)",
                    border: `1px solid rgba(${st.rgb},0.18)`,
                    boxShadow: "0 2px 12px rgba(0,0,0,0.22)",
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                    flexWrap: "wrap",
                    animation: `fadeUp 0.4s ${idx * 0.05}s ease both`,
                  }}
                >
                  {/* Index number */}
                  <div style={{
                    width: "36px", height: "36px", borderRadius: "50%", flexShrink: 0,
                    background: `rgba(${st.rgb},0.1)`, border: `1px solid rgba(${st.rgb},0.2)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "13px", fontWeight: 700, color: st.color,
                  }}>
                    {idx + 1}
                  </div>

                  {/* Doctor info */}
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: "1", minWidth: "160px" }}>
                    <div style={{
                      width: "44px", height: "44px", borderRadius: "12px", flexShrink: 0,
                      background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(167,139,250,0.15))",
                      border: "1px solid rgba(99,102,241,0.25)",
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px",
                    }}>👨‍⚕️</div>
                    <div>
                      <div style={{ fontSize: "14px", fontWeight: 700, color: "#fff" }}>
                        Dr. {a.doctor?.name || "Unknown"}
                      </div>
                      <div style={{ fontSize: "11px", color: "#475569", marginTop: "2px" }}>Your Doctor</div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div style={{ width: "1px", height: "40px", background: "rgba(255,255,255,0.06)", flexShrink: 0 }} />

                  {/* Time */}
                  <div style={{ flex: "1", minWidth: "160px" }}>
                    <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#475569", marginBottom: "4px" }}>
                      Appointment Time
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <span style={{ fontSize: "14px" }}>🕐</span>
                      <span style={{ fontSize: "13px", fontWeight: 600, color: "#94a3b8" }}>
                        {formatTime(a.appointmentTime)}
                      </span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div style={{ width: "1px", height: "40px", background: "rgba(255,255,255,0.06)", flexShrink: 0 }} />

                  {/* Status badge */}
                  <div style={{ flexShrink: 0 }}>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: "6px",
                      padding: "6px 14px", borderRadius: "999px",
                      background: st.bg, border: `1px solid ${st.border}`,
                      fontSize: "12px", fontWeight: 700, color: st.color,
                    }}>
                      {st.icon} {st.label}
                    </span>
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