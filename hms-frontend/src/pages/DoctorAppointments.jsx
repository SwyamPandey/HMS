// import { useEffect, useState } from "react";
// import api from "../services/api";
// import React from "react";
// export default function DoctorAppointments(){

//   const [appointments,setAppointments] = useState([]);
//   const [form,setForm] = useState({});

//   useEffect(()=>{
//     fetchAppointments();
//   },[]);

//   const fetchAppointments = async ()=>{

//     const res = await api.get("/appointments/doctor");
//     setAppointments(res.data);

//   };

//   const completeAppointment = async (id)=>{

//     await api.patch(`/appointments/${id}/complete`);

//     fetchAppointments();
//   };

//   const handleChange = (id,field,value)=>{

//     setForm({
//       ...form,
//       [id]:{
//         ...form[id],
//         [field]:value
//       }
//     });

//   };

//   const submitPrescription = async (id)=>{

//     const data = form[id];
//     try{
//     await api.post("/prescriptions",{
//       appointmentId:id,
//       medicine:data.medicine,
//       dosage:data.dosage,
//       notes:data.notes
//     });

//     alert("Prescription saved");
//   }catch(err){
   

//       if(err.response){
//         alert(err.response.data.message || "Prescription already exists");
//       }else{
//         alert("Something went wrong");
//       }
    
    
//   }
//   };

//   return(

//     <div className="p-8">

//       <h1 className="text-2xl font-bold mb-6">
//         Doctor Appointments
//       </h1>

//       <div className="space-y-6">

//         {appointments.map((a)=>(

//           <div key={a.id} className="border p-4 rounded shadow">

//             <p><b>Patient:</b> {a.patient.name}</p>
//             <p><b>Time:</b> {a.appointmentTime}</p>
//             <p><b>Status:</b> {a.status}</p>

//             {a.status === "BOOKED" && (

//               <button
//                 onClick={()=>completeAppointment(a.id)}
//                 className="mt-2 bg-green-500 text-white px-4 py-2 rounded"
//               >
//                 Complete Appointment
//               </button>

//             )}

//             {a.status === "COMPLETED" && (

//               <div className="mt-4 space-y-2">

//                 <input
//                   placeholder="Medicine"
//                   className="border p-2 w-full"
//                   onChange={(e)=>handleChange(a.id,"medicine",e.target.value)}
//                 />

//                 <input
//                   placeholder="Dosage"
//                   className="border p-2 w-full"
//                   onChange={(e)=>handleChange(a.id,"dosage",e.target.value)}
//                 />

//                 <input
//                   placeholder="Notes"
//                   className="border p-2 w-full"
//                   onChange={(e)=>handleChange(a.id,"notes",e.target.value)}
//                 />

//                 <button
//                   onClick={()=>submitPrescription(a.id)}
//                   className="bg-blue-500 text-white px-4 py-2 rounded"
//                 >
//                   Save Prescription
//                 </button>

//               </div>

//             )}

//           </div>

//         ))}

//       </div>

//     </div>
//   );
// }

import { useEffect, useState } from "react";
import api from "../services/api";
import React from "react";

export default function DoctorAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({});
  const [submitting, setSubmitting] = useState({});
  const [completing, setCompleting] = useState({});

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    const res = await api.get("/appointments/doctor");
    setAppointments(res.data);
  };

  const completeAppointment = async (id) => {
    setCompleting(p => ({ ...p, [id]: true }));
    await api.patch(`/appointments/${id}/complete`);
    setCompleting(p => ({ ...p, [id]: false }));
    fetchAppointments();
  };

  const handleChange = (id, field, value) => {
    setForm({ ...form, [id]: { ...form[id], [field]: value } });
  };

  const submitPrescription = async (id) => {
    const data = form[id] || {};
    setSubmitting(p => ({ ...p, [id]: true }));
    try {
      await api.post("/prescriptions", {
        appointmentId: id,
        medicine: data.medicine,
        dosage: data.dosage,
        notes: data.notes,
      });
      alert("Prescription saved successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Prescription already exists");
    } finally {
      setSubmitting(p => ({ ...p, [id]: false }));
    }
  };

  const booked = appointments.filter(a => a.status === "BOOKED");
  const completed = appointments.filter(a => a.status === "COMPLETED");

  const formatTime = (t) => {
    try {
      return new Date(t).toLocaleString("en-US", {
        weekday: "short", month: "short", day: "numeric",
        hour: "2-digit", minute: "2-digit",
      });
    } catch { return t; }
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
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .appt-card { transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease; }
        .appt-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 40px rgba(0,0,0,0.35) !important;
          border-color: rgba(56,189,248,0.25) !important;
        }
        .hms-input {
          width: 100%;
          padding: 11px 14px;
          borderRadius: 10px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: #fff;
          fontSize: 13px;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
          fontFamily: inherit;
        }
        .hms-input::placeholder { color: #475569; }
        .hms-input:focus {
          border-color: rgba(99,102,241,0.5);
          background: rgba(99,102,241,0.06);
        }
        .hms-btn-green {
          display: inline-flex; align-items: center; gap: 7px;
          padding: 10px 20px; border-radius: 10px; border: none;
          background: rgba(52,211,153,0.15); border: 1px solid rgba(52,211,153,0.3);
          color: #34d399; font-weight: 600; font-size: 13px;
          cursor: pointer; transition: all 0.2s; font-family: inherit;
        }
        .hms-btn-green:hover { background: rgba(52,211,153,0.25); border-color: rgba(52,211,153,0.5); }
        .hms-btn-green:disabled { opacity: 0.5; cursor: not-allowed; }
        .hms-btn-blue {
          display: inline-flex; align-items: center; gap: 7px;
          padding: 10px 20px; border-radius: 10px;
          background: rgba(99,102,241,0.15); border: 1px solid rgba(99,102,241,0.3);
          color: #818cf8; font-weight: 600; font-size: 13px;
          cursor: pointer; transition: all 0.2s; font-family: inherit;
        }
        .hms-btn-blue:hover { background: rgba(99,102,241,0.25); border-color: rgba(99,102,241,0.5); }
        .hms-btn-blue:disabled { opacity: 0.5; cursor: not-allowed; }
        .section-fadeup { animation: fadeUp 0.45s ease both; }
        .section-fadeup-1 { animation: fadeUp 0.45s 0.1s ease both; }
        .section-fadeup-2 { animation: fadeUp 0.45s 0.2s ease both; }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{
        width: "100%", padding: "0 40px", height: "66px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(10,15,30,0.8)", backdropFilter: "blur(12px)",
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
            <div style={{ fontSize: "15px", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1 }}>Doctor Portal</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "34px", height: "34px", borderRadius: "50%",
            background: "linear-gradient(135deg, #6366f1, #a78bfa)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px",
            border: "2px solid rgba(99,102,241,0.4)",
          }}>👨‍⚕️</div>
          <div>
            <div style={{ fontSize: "13px", fontWeight: 600, color: "#fff" }}>Dr. Ahmed</div>
            <div style={{ fontSize: "10px", color: "#475569" }}>On Duty</div>
          </div>
        </div>
      </nav>

      {/* ── MAIN ── */}
      <main style={{ padding: "36px 40px", display: "flex", flexDirection: "column", gap: "28px" }}>

        {/* Page header */}
        <div className="section-fadeup" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <h1 style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "4px" }}>
              📋 Doctor Appointments
            </h1>
            <p style={{ fontSize: "13px", color: "#64748b" }}>
              Manage your scheduled appointments and issue prescriptions
            </p>
          </div>
          {/* Summary chips */}
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <div style={{
              padding: "8px 16px", borderRadius: "999px",
              background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.25)",
              fontSize: "13px", fontWeight: 600, color: "#34d399",
              display: "flex", alignItems: "center", gap: "6px",
            }}>
              🟢 {booked.length} Booked
            </div>
            <div style={{
              padding: "8px 16px", borderRadius: "999px",
              background: "rgba(56,189,248,0.1)", border: "1px solid rgba(56,189,248,0.25)",
              fontSize: "13px", fontWeight: 600, color: "#38bdf8",
              display: "flex", alignItems: "center", gap: "6px",
            }}>
              ✅ {completed.length} Completed
            </div>
            <div style={{
              padding: "8px 16px", borderRadius: "999px",
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
              fontSize: "13px", fontWeight: 600, color: "#94a3b8",
              display: "flex", alignItems: "center", gap: "6px",
            }}>
              📊 {appointments.length} Total
            </div>
          </div>
        </div>

        {/* Empty state */}
        {appointments.length === 0 && (
          <div className="section-fadeup-1" style={{
            borderRadius: "18px", padding: "60px 40px", textAlign: "center",
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
          }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🗓️</div>
            <div style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>No appointments yet</div>
            <div style={{ fontSize: "13px", color: "#64748b" }}>Your scheduled appointments will appear here.</div>
          </div>
        )}

        {/* ── BOOKED SECTION ── */}
        {booked.length > 0 && (
          <div className="section-fadeup-1">
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#34d399" }} />
              <h2 style={{ fontSize: "14px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#34d399" }}>
                Upcoming — Booked
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "16px" }}>
              {booked.map(a => (
                <div key={a.id} className="appt-card" style={{
                  borderRadius: "16px", padding: "24px",
                  background: "rgba(255,255,255,0.035)",
                  border: "1px solid rgba(52,211,153,0.15)",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
                }}>
                  {/* card top */}
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{
                        width: "44px", height: "44px", borderRadius: "50%",
                        background: "linear-gradient(135deg, rgba(52,211,153,0.2), rgba(56,189,248,0.15))",
                        border: "1px solid rgba(52,211,153,0.3)",
                        display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px",
                      }}>👤</div>
                      <div>
                        <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff" }}>{a.patient?.name || "Patient"}</div>
                        <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>Patient</div>
                      </div>
                    </div>
                    <span style={{
                      padding: "4px 10px", borderRadius: "999px", fontSize: "11px", fontWeight: 700,
                      background: "rgba(52,211,153,0.12)", color: "#34d399", border: "1px solid rgba(52,211,153,0.22)",
                    }}>BOOKED</span>
                  </div>

                  {/* time */}
                  <div style={{
                    display: "flex", alignItems: "center", gap: "8px",
                    padding: "10px 14px", borderRadius: "10px",
                    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)",
                    marginBottom: "16px",
                  }}>
                    <span style={{ fontSize: "14px" }}>🕐</span>
                    <span style={{ fontSize: "13px", color: "#94a3b8" }}>{formatTime(a.appointmentTime)}</span>
                  </div>

                  <button
                    className="hms-btn-green"
                    onClick={() => completeAppointment(a.id)}
                    disabled={completing[a.id]}
                    style={{ width: "100%", justifyContent: "center" }}
                  >
                    {completing[a.id] ? "Completing..." : "✓ Mark as Complete"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── COMPLETED SECTION ── */}
        {completed.length > 0 && (
          <div className="section-fadeup-2">
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#818cf8" }} />
              <h2 style={{ fontSize: "14px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#818cf8" }}>
                Completed — Write Prescription
              </h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {completed.map(a => (
                <div key={a.id} className="appt-card" style={{
                  borderRadius: "16px", padding: "28px",
                  background: "rgba(255,255,255,0.035)",
                  border: "1px solid rgba(99,102,241,0.18)",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
                }}>
                  {/* top row */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px", flexWrap: "wrap", gap: "10px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{
                        width: "44px", height: "44px", borderRadius: "50%",
                        background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(167,139,250,0.15))",
                        border: "1px solid rgba(99,102,241,0.3)",
                        display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px",
                      }}>👤</div>
                      <div>
                        <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff" }}>{a.patient?.name || "Patient"}</div>
                        <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px", display: "flex", alignItems: "center", gap: "5px" }}>
                          <span>🕐</span> {formatTime(a.appointmentTime)}
                        </div>
                      </div>
                    </div>
                    <span style={{
                      padding: "4px 10px", borderRadius: "999px", fontSize: "11px", fontWeight: 700,
                      background: "rgba(99,102,241,0.12)", color: "#818cf8", border: "1px solid rgba(99,102,241,0.22)",
                    }}>✓ COMPLETED</span>
                  </div>

                  {/* prescription form */}
                  <div style={{
                    borderRadius: "12px", padding: "20px",
                    background: "rgba(99,102,241,0.05)", border: "1px solid rgba(99,102,241,0.12)",
                  }}>
                    <div style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#818cf8", marginBottom: "14px" }}>
                      💊 Write Prescription
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "10px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#475569", marginBottom: "6px" }}>
                          Medicine
                        </label>
                        <input
                          className="hms-input"
                          placeholder="e.g. Paracetamol 500mg"
                          onChange={e => handleChange(a.id, "medicine", e.target.value)}
                          style={{ width: "100%", padding: "11px 14px", borderRadius: "10px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", fontSize: "13px", outline: "none", fontFamily: "inherit" }}
                        />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#475569", marginBottom: "6px" }}>
                          Dosage
                        </label>
                        <input
                          className="hms-input"
                          placeholder="e.g. Twice daily"
                          onChange={e => handleChange(a.id, "dosage", e.target.value)}
                          style={{ width: "100%", padding: "11px 14px", borderRadius: "10px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", fontSize: "13px", outline: "none", fontFamily: "inherit" }}
                        />
                      </div>
                    </div>
                    <div style={{ marginBottom: "14px" }}>
                      <label style={{ display: "block", fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#475569", marginBottom: "6px" }}>
                        Notes
                      </label>
                      <input
                        className="hms-input"
                        placeholder="Additional notes for the patient..."
                        onChange={e => handleChange(a.id, "notes", e.target.value)}
                        style={{ width: "100%", padding: "11px 14px", borderRadius: "10px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", fontSize: "13px", outline: "none", fontFamily: "inherit" }}
                      />
                    </div>
                    <button
                      className="hms-btn-blue"
                      onClick={() => submitPrescription(a.id)}
                      disabled={submitting[a.id]}
                      style={{ width: "100%", justifyContent: "center" }}
                    >
                      {submitting[a.id] ? "Saving..." : "💾 Save Prescription"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}