// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../services/api";
// // import { i } from "vite/dist/node/chunks/moduleRunnerTransport";
// import React from "react";
// export default function Signup(){

//   const navigate = useNavigate();

//   const [name,setName] = useState("");
//   const [email,setEmail] = useState("");
//   const [password,setPassword] = useState("");

//   const handleSignup = async ()=>{

//     try{
  
//       await api.post("/auth/signup",{
//         name,
//         email,
//         password
//       });
  
//       alert("Account created successfully");
  
//       navigate("/");
  
//     }catch(err){
//       console.error(err);
//       alert("Signup failed");
//     }
  
//   };

//   return(

//     <div className="flex items-center justify-center h-screen bg-gray-100">

//       <div className="bg-white p-6 rounded shadow w-80">

//         <h2 className="text-xl font-bold mb-4">Signup</h2>

//         <input
//           className="border p-2 w-full mb-3"
//           placeholder="Name"
//           onChange={(e)=>setName(e.target.value)}
//         />

//         <input
//           className="border p-2 w-full mb-3"
//           placeholder="Email"
//           onChange={(e)=>setEmail(e.target.value)}
//         />

//         <input
//           type="password"
//           className="border p-2 w-full mb-3"
//           placeholder="Password"
//           onChange={(e)=>setPassword(e.target.value)}
//         />

//         <button
//           onClick={handleSignup}
//           className="bg-green-500 text-white w-full py-2 rounded"
//         >
//           Signup
//         </button>

//         <p
//           onClick={()=>navigate("/")}
//           className="text-blue-500 mt-3 cursor-pointer"
//         >
//           Already have account? Login
//         </p>

//       </div>

//     </div>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import React from "react";

export default function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const [shake, setShake] = useState(false);

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Full name is required";
    if (!email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Enter a valid email";
    if (!password) e.password = "Password is required";
    else if (password.length < 6) e.password = "Min 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSignup = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      await api.post("/auth/signup", { name, email, password });
      setSuccess(true);
      setTimeout(() => navigate("/"), 1800);
    } catch (err) {
      console.error(err);
      setShake(true);
      setErrors({ general: err.response?.data?.message || "Signup failed. Please try again." });
      setTimeout(() => setShake(false), 600);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => { if (e.key === "Enter") handleSignup(); };

  const passStrength = password.length === 0 ? null : password.length < 6 ? "weak" : password.length < 10 ? "good" : "strong";
  const strengthColor = { weak: "#f87171", good: "#fbbf24", strong: "#34d399" };
  const strengthLabel = { weak: "Weak", good: "Good", strong: "Strong" };
  const strengthFill = { weak: 1, good: 2, strong: 4 };

  return (
    <div style={{
      minHeight: "100vh", width: "100%",
      background: "linear-gradient(135deg, #0a0f1e 0%, #0d1b2e 50%, #0a1628 100%)",
      fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
      color: "#fff", boxSizing: "border-box",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "24px", position: "relative", overflow: "hidden",
    }}>
      <style>{`
        * { box-sizing: border-box; }
        .blob1 {
          position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none;
          width: 400px; height: 400px; top: -100px; right: -100px;
          background: radial-gradient(circle, rgba(167,139,250,0.18), transparent);
        }
        .blob2 {
          position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none;
          width: 350px; height: 350px; bottom: -80px; left: -80px;
          background: radial-gradient(circle, rgba(52,211,153,0.14), transparent);
        }
        .blob3 {
          position: absolute; border-radius: 50%; filter: blur(100px); pointer-events: none;
          width: 300px; height: 300px; top: 50%; left: 50%; transform: translate(-50%,-50%);
          background: radial-gradient(circle, rgba(56,189,248,0.05), transparent);
        }
        .grid-overlay {
          position: absolute; inset: 0; pointer-events: none; opacity: 0.04;
          background-image:
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px);
          background-size: 40px 40px;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          20%     { transform: translateX(-8px); }
          40%     { transform: translateX(8px); }
          60%     { transform: translateX(-6px); }
          80%     { transform: translateX(6px); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes successPop {
          0%   { transform: scale(0.85); opacity: 0; }
          60%  { transform: scale(1.04); }
          100% { transform: scale(1); opacity: 1; }
        }
        .signup-card { animation: fadeUp 0.5s ease both; }
        .signup-card.shake { animation: shake 0.5s ease both; }
        .success-screen { animation: successPop 0.45s ease both; }

        .hms-field input {
          width: 100%; padding: 13px 16px;
          border-radius: 12px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: #fff; font-size: 14px; outline: none;
          transition: border-color 0.2s, background 0.2s;
          font-family: inherit;
        }
        .hms-field input::placeholder { color: #334155; }
        .hms-field input:focus {
          border-color: rgba(167,139,250,0.5);
          background: rgba(167,139,250,0.05);
        }
        .hms-field input.error {
          border-color: rgba(248,113,113,0.5);
          background: rgba(248,113,113,0.06);
        }
        .hms-field:focus-within label { color: #a78bfa; }

        .signup-btn {
          width: 100%; padding: 13px; border-radius: 12px; border: none;
          background: linear-gradient(135deg, #a78bfa, #6366f1);
          color: #fff; font-weight: 700; font-size: 15px;
          cursor: pointer; font-family: inherit;
          transition: opacity 0.2s, transform 0.15s;
          display: flex; align-items: center; justify-content: center; gap: 8px;
        }
        .signup-btn:hover:not(:disabled) { opacity: 0.88; transform: translateY(-1px); }
        .signup-btn:disabled { opacity: 0.6; cursor: not-allowed; }

        .spinner {
          width: 16px; height: 16px; border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          animation: spin 0.7s linear infinite;
        }
        .login-link {
          color: #a78bfa; cursor: pointer; font-weight: 600;
          transition: color 0.2s;
        }
        .login-link:hover { color: #c4b5fd; }
      `}</style>

      <div className="blob1" />
      <div className="blob2" />
      <div className="blob3" />
      <div className="grid-overlay" />

      {/* ── SUCCESS SCREEN ── */}
      {success ? (
        <div className="success-screen" style={{
          display: "flex", flexDirection: "column", alignItems: "center",
          gap: "20px", textAlign: "center", zIndex: 1,
        }}>
          <div style={{
            width: "80px", height: "80px", borderRadius: "50%",
            background: "rgba(52,211,153,0.15)", border: "2px solid rgba(52,211,153,0.4)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "36px",
          }}>✅</div>
          <div>
            <div style={{ fontSize: "24px", fontWeight: 800, marginBottom: "8px" }}>Account Created!</div>
            <div style={{ fontSize: "14px", color: "#64748b" }}>Redirecting you to login...</div>
          </div>
          <div style={{
            width: "200px", height: "3px", borderRadius: "999px",
            background: "rgba(255,255,255,0.08)", overflow: "hidden",
          }}>
            <div style={{
              height: "100%", borderRadius: "999px",
              background: "linear-gradient(90deg, #34d399, #38bdf8)",
              animation: "progressBar 1.8s linear forwards",
            }} />
          </div>
          <style>{`
            @keyframes progressBar {
              from { width: 0%; }
              to   { width: 100%; }
            }
          `}</style>
        </div>
      ) : (

        /* ── SIGNUP CARD ── */
        <div
          className={`signup-card${shake ? " shake" : ""}`}
          style={{
            width: "100%", maxWidth: "420px",
            borderRadius: "24px", overflow: "hidden",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.09)",
            boxShadow: "0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)",
            position: "relative", zIndex: 1,
          }}
        >
          {/* Accent bar — violet for signup vs cyan for login */}
          <div style={{ height: "4px", background: "linear-gradient(90deg, #a78bfa, #6366f1, #38bdf8)" }} />

          <div style={{ padding: "36px 36px 32px" }}>

            {/* Logo */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", marginBottom: "28px" }}>
              <div style={{
                width: "60px", height: "60px", borderRadius: "16px",
                background: "linear-gradient(135deg, #a78bfa, #6366f1)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px",
                boxShadow: "0 8px 24px rgba(167,139,250,0.3)",
              }}>🏥</div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#a78bfa", marginBottom: "4px" }}>
                  MediCare HMS
                </div>
                <h1 style={{ fontSize: "22px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "4px" }}>
                  Create Account
                </h1>
                <p style={{ fontSize: "13px", color: "#475569" }}>
                  Join as a patient to book appointments
                </p>
              </div>
            </div>

            {/* Error banner */}
            {errors.general && (
              <div style={{
                borderRadius: "10px", padding: "12px 14px", marginBottom: "20px",
                background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.3)",
                display: "flex", alignItems: "center", gap: "9px",
                fontSize: "13px", color: "#fca5a5",
              }}>
                <span style={{ fontSize: "15px" }}>⚠️</span>
                {errors.general}
              </div>
            )}

            {/* Fields */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "24px" }}>

              {/* Name */}
              <div className="hms-field">
                <label style={{
                  display: "block", fontSize: "11px", fontWeight: 700,
                  letterSpacing: "0.09em", textTransform: "uppercase",
                  color: "#475569", marginBottom: "7px", transition: "color 0.2s",
                }}>Full Name</label>
                <input
                  placeholder="e.g. John Doe"
                  value={name}
                  className={errors.name ? "error" : ""}
                  onChange={e => { setName(e.target.value); setErrors(p => ({ ...p, name: "", general: "" })); }}
                  onKeyDown={handleKey}
                />
                {errors.name && <div style={{ fontSize: "12px", color: "#f87171", marginTop: "5px" }}>⚠ {errors.name}</div>}
              </div>

              {/* Email */}
              <div className="hms-field">
                <label style={{
                  display: "block", fontSize: "11px", fontWeight: 700,
                  letterSpacing: "0.09em", textTransform: "uppercase",
                  color: "#475569", marginBottom: "7px", transition: "color 0.2s",
                }}>Email Address</label>
                <input
                  placeholder="you@example.com"
                  value={email}
                  className={errors.email ? "error" : ""}
                  onChange={e => { setEmail(e.target.value); setErrors(p => ({ ...p, email: "", general: "" })); }}
                  onKeyDown={handleKey}
                />
                {errors.email && <div style={{ fontSize: "12px", color: "#f87171", marginTop: "5px" }}>⚠ {errors.email}</div>}
              </div>

              {/* Password */}
              <div className="hms-field">
                <label style={{
                  display: "block", fontSize: "11px", fontWeight: 700,
                  letterSpacing: "0.09em", textTransform: "uppercase",
                  color: "#475569", marginBottom: "7px", transition: "color 0.2s",
                }}>Password</label>
                <div style={{ position: "relative" }}>
                  <input
                    type={showPass ? "text" : "password"}
                    placeholder="Min. 6 characters"
                    value={password}
                    className={errors.password ? "error" : ""}
                    style={{ paddingRight: "48px" }}
                    onChange={e => { setPassword(e.target.value); setErrors(p => ({ ...p, password: "", general: "" })); }}
                    onKeyDown={handleKey}
                  />
                  <button
                    onClick={() => setShowPass(p => !p)}
                    style={{
                      position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)",
                      background: "none", border: "none", cursor: "pointer",
                      fontSize: "16px", color: "#475569", padding: "4px", lineHeight: 1,
                    }}
                  >{showPass ? "🙈" : "👁️"}</button>
                </div>
                {errors.password && <div style={{ fontSize: "12px", color: "#f87171", marginTop: "5px" }}>⚠ {errors.password}</div>}

                {/* Strength bar */}
                {passStrength && (
                  <div style={{ marginTop: "8px" }}>
                    <div style={{ display: "flex", gap: "4px", marginBottom: "4px" }}>
                      {[1, 2, 3, 4].map(i => (
                        <div key={i} style={{
                          flex: 1, height: "3px", borderRadius: "999px",
                          background: i <= strengthFill[passStrength]
                            ? strengthColor[passStrength]
                            : "rgba(255,255,255,0.08)",
                          transition: "background 0.3s",
                        }} />
                      ))}
                    </div>
                    <div style={{ fontSize: "11px", fontWeight: 700, color: strengthColor[passStrength] }}>
                      {strengthLabel[passStrength]} password
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Submit */}
            <button className="signup-btn" onClick={handleSignup} disabled={loading}>
              {loading ? <><div className="spinner" /> Creating account...</> : "✚ Create Account"}
            </button>

            {/* Divider */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "22px 0" }}>
              <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.07)" }} />
              <span style={{ fontSize: "12px", color: "#334155" }}>or</span>
              <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.07)" }} />
            </div>

            {/* Login link */}
            <p style={{ textAlign: "center", fontSize: "13px", color: "#475569", margin: 0 }}>
              Already have an account?{" "}
              <span className="login-link" onClick={() => navigate("/")}>
                Sign in →
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}