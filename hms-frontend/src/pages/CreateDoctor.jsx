// import { useState } from "react";
// import api from "../services/api";
// import React from "react";
// export default function CreateDoctor(){

//   const [name,setName] = useState("");
//   const [email,setEmail] = useState("");
//   const [password,setPassword] = useState("");

//   const createDoctor = async ()=>{

//     try{

//       await api.post("/users/doctor",{
//         name,
//         email,
//         password
//       });

//       alert("Doctor created successfully");

//     }catch(err){
//       alert("Failed to create doctor");
//     }

//   };

//   return(

//     <div className="p-8">

//       <h1 className="text-2xl font-bold mb-6">
//         Create Doctor
//       </h1>

//       <div className="space-y-3 max-w-md">

//         <input
//           placeholder="Doctor Name"
//           className="border p-2 w-full"
//           onChange={(e)=>setName(e.target.value)}
//         />

//         <input
//           placeholder="Email"
//           className="border p-2 w-full"
//           onChange={(e)=>setEmail(e.target.value)}
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           className="border p-2 w-full"
//           onChange={(e)=>setPassword(e.target.value)}
//         />

//         <button
//           onClick={createDoctor}
//           className="bg-green-500 text-white px-4 py-2 rounded"
//         >
//           Create Doctor
//         </button>

//       </div>

//     </div>
//   );
// }

import { useState } from "react";
import api from "../services/api";
import React from "react";

export default function CreateDoctor() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Doctor name is required";
    if (!email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Enter a valid email";
    if (!password) e.password = "Password is required";
    else if (password.length < 6) e.password = "Min 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const createDoctor = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      await api.post("/users/doctor", { name, email, password });
      setSuccess(true);
      setName(""); setEmail(""); setPassword("");
      setErrors({});
      setTimeout(() => setSuccess(false), 4000);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create doctor");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = (field) => ({
    width: "100%",
    padding: "12px 16px",
    borderRadius: "12px",
    background: errors[field] ? "rgba(248,113,113,0.07)" : "rgba(255,255,255,0.05)",
    border: `1px solid ${errors[field] ? "rgba(248,113,113,0.5)" : "rgba(255,255,255,0.1)"}`,
    color: "#fff",
    fontSize: "14px",
    outline: "none",
    fontFamily: "inherit",
    transition: "border-color 0.2s, background 0.2s",
    boxSizing: "border-box",
  });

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
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes checkPop {
          0%   { transform: scale(0); opacity: 0; }
          70%  { transform: scale(1.15); }
          100% { transform: scale(1); opacity: 1; }
        }
        .hms-field:focus-within label { color: #38bdf8 !important; }
        .hms-field input:focus {
          border-color: rgba(56,189,248,0.5) !important;
          background: rgba(56,189,248,0.05) !important;
        }
        .hms-field input::placeholder { color: #334155; }
        .fu  { animation: fadeUp 0.4s ease both; }
        .fu1 { animation: fadeUp 0.4s 0.08s ease both; }
        .fu2 { animation: fadeUp 0.4s 0.16s ease both; }
        .success-toast { animation: slideDown 0.35s ease both; }
        .check-icon { animation: checkPop 0.4s 0.1s ease both; }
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
            <div style={{ fontSize: "15px", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1 }}>Admin Panel</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px",
          padding: "7px 14px", borderRadius: "999px",
          background: "rgba(251,191,36,0.1)", border: "1px solid rgba(251,191,36,0.2)",
        }}>
          <span style={{ fontSize: "13px" }}>🛡️</span>
          <span style={{ fontSize: "12px", fontWeight: 700, color: "#fbbf24" }}>Admin</span>
        </div>
      </nav>

      <main style={{ padding: "48px 40px", display: "flex", justifyContent: "center" }}>
        <div style={{ width: "100%", maxWidth: "520px", display: "flex", flexDirection: "column", gap: "24px" }}>

          {/* ── PAGE HEADER ── */}
          <div className="fu">
            <h1 style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "4px" }}>
              👨‍⚕️ Create Doctor
            </h1>
            <p style={{ fontSize: "13px", color: "#64748b" }}>
              Register a new doctor account to the system
            </p>
          </div>

          {/* ── SUCCESS TOAST ── */}
          {success && (
            <div className="success-toast" style={{
              borderRadius: "14px", padding: "16px 20px",
              background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.3)",
              display: "flex", alignItems: "center", gap: "12px",
            }}>
              <div className="check-icon" style={{
                width: "32px", height: "32px", borderRadius: "50%", flexShrink: 0,
                background: "rgba(52,211,153,0.2)", border: "1px solid rgba(52,211,153,0.4)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px",
              }}>✅</div>
              <div>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "#34d399" }}>Doctor created successfully!</div>
                <div style={{ fontSize: "12px", color: "#475569", marginTop: "2px" }}>The new doctor can now log in and manage appointments.</div>
              </div>
            </div>
          )}

          {/* ── FORM CARD ── */}
          <div className="fu1" style={{
            borderRadius: "20px", overflow: "hidden",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          }}>
            {/* top accent */}
            <div style={{ height: "4px", background: "linear-gradient(90deg, #38bdf8, #6366f1, #a78bfa)" }} />

            <div style={{ padding: "32px" }}>

              {/* Doctor preview card */}
              <div style={{
                borderRadius: "14px", padding: "18px 20px", marginBottom: "28px",
                background: "rgba(56,189,248,0.06)", border: "1px solid rgba(56,189,248,0.15)",
                display: "flex", alignItems: "center", gap: "14px",
              }}>
                <div style={{
                  width: "52px", height: "52px", borderRadius: "50%", flexShrink: 0,
                  background: "linear-gradient(135deg, #38bdf8, #6366f1)",
                  border: "2px solid rgba(56,189,248,0.4)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px",
                }}>👨‍⚕️</div>
                <div>
                  <div style={{ fontSize: "16px", fontWeight: 700, color: name ? "#fff" : "#334155", transition: "color 0.2s" }}>
                    {name ? `Dr. ${name}` : "Dr. Full Name"}
                  </div>
                  <div style={{ fontSize: "12px", color: email ? "#64748b" : "#1e293b", marginTop: "3px", transition: "color 0.2s" }}>
                    {email || "doctor@hospital.com"}
                  </div>
                </div>
                <div style={{
                  marginLeft: "auto", padding: "4px 10px", borderRadius: "999px",
                  background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.25)",
                  fontSize: "11px", fontWeight: 700, color: "#34d399",
                }}>Doctor</div>
              </div>

              {/* Fields */}
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>

                {/* Name */}
                <div className="hms-field">
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 700, letterSpacing: "0.09em", textTransform: "uppercase", color: "#475569", marginBottom: "7px", transition: "color 0.2s" }}>
                    Full Name
                  </label>
                  <input
                    placeholder="e.g. Ahmed Khan"
                    value={name}
                    style={inputStyle("name")}
                    onChange={e => { setName(e.target.value); setErrors(p => ({ ...p, name: "" })); }}
                  />
                  {errors.name && <div style={{ fontSize: "12px", color: "#f87171", marginTop: "5px" }}>⚠ {errors.name}</div>}
                </div>

                {/* Email */}
                <div className="hms-field">
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 700, letterSpacing: "0.09em", textTransform: "uppercase", color: "#475569", marginBottom: "7px", transition: "color 0.2s" }}>
                    Email Address
                  </label>
                  <input
                    placeholder="doctor@hospital.com"
                    value={email}
                    style={inputStyle("email")}
                    onChange={e => { setEmail(e.target.value); setErrors(p => ({ ...p, email: "" })); }}
                  />
                  {errors.email && <div style={{ fontSize: "12px", color: "#f87171", marginTop: "5px" }}>⚠ {errors.email}</div>}
                </div>

                {/* Password */}
                <div className="hms-field">
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 700, letterSpacing: "0.09em", textTransform: "uppercase", color: "#475569", marginBottom: "7px", transition: "color 0.2s" }}>
                    Password
                  </label>
                  <div style={{ position: "relative" }}>
                    <input
                      type={showPass ? "text" : "password"}
                      placeholder="Min. 6 characters"
                      value={password}
                      style={{ ...inputStyle("password"), paddingRight: "48px" }}
                      onChange={e => { setPassword(e.target.value); setErrors(p => ({ ...p, password: "" })); }}
                    />
                    <button
                      onClick={() => setShowPass(p => !p)}
                      style={{
                        position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)",
                        background: "none", border: "none", cursor: "pointer",
                        fontSize: "16px", color: "#475569", padding: "4px",
                      }}
                    >{showPass ? "🙈" : "👁️"}</button>
                  </div>
                  {errors.password && <div style={{ fontSize: "12px", color: "#f87171", marginTop: "5px" }}>⚠ {errors.password}</div>}
                  {/* strength bar */}
                  {password && (
                    <div style={{ marginTop: "8px", display: "flex", gap: "4px" }}>
                      {[1,2,3,4].map(i => (
                        <div key={i} style={{
                          flex: 1, height: "3px", borderRadius: "999px",
                          background: password.length >= i * 3
                            ? (password.length < 6 ? "#f87171" : password.length < 10 ? "#fbbf24" : "#34d399")
                            : "rgba(255,255,255,0.08)",
                          transition: "background 0.3s",
                        }} />
                      ))}
                      <span style={{
                        fontSize: "10px", fontWeight: 700, marginLeft: "6px",
                        color: password.length < 6 ? "#f87171" : password.length < 10 ? "#fbbf24" : "#34d399",
                      }}>
                        {password.length < 6 ? "Weak" : password.length < 10 ? "Good" : "Strong"}
                      </span>
                    </div>
                  )}
                </div>

                {/* Submit */}
                <button
                  onClick={createDoctor}
                  disabled={loading}
                  style={{
                    width: "100%", padding: "13px",
                    borderRadius: "12px", border: "none",
                    background: loading ? "rgba(56,189,248,0.2)" : "linear-gradient(135deg, #38bdf8, #6366f1)",
                    color: "#fff", fontWeight: 700, fontSize: "15px",
                    cursor: loading ? "not-allowed" : "pointer",
                    fontFamily: "inherit", letterSpacing: "0.01em",
                    transition: "opacity 0.2s, transform 0.15s",
                    opacity: loading ? 0.7 : 1,
                    marginTop: "6px",
                  }}
                  onMouseEnter={e => { if (!loading) e.currentTarget.style.opacity = "0.88"; }}
                  onMouseLeave={e => { e.currentTarget.style.opacity = loading ? "0.7" : "1"; }}
                >
                  {loading ? "Creating Doctor..." : "✚ Create Doctor Account"}
                </button>
              </div>
            </div>
          </div>

          {/* ── INFO BOX ── */}
          <div className="fu2" style={{
            borderRadius: "14px", padding: "16px 20px",
            background: "rgba(251,191,36,0.06)", border: "1px solid rgba(251,191,36,0.15)",
            display: "flex", gap: "12px", alignItems: "flex-start",
          }}>
            <span style={{ fontSize: "18px", flexShrink: 0, marginTop: "1px" }}>💡</span>
            <div style={{ fontSize: "13px", color: "#94a3b8", lineHeight: 1.6 }}>
              The doctor will receive login credentials and will be able to view appointments, mark them complete, and issue prescriptions from their portal.
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}