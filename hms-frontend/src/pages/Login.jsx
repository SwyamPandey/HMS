// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../services/api";
// import React from "react";
// import { jwtDecode } from "jwt-decode";
// export default function Login() {

//   const navigate = useNavigate();

//   const [email,setEmail] = useState("");
//   const [password,setPassword] = useState("");

//   const handleLogin = async () => {

//     try{

//         const res = await api.post("/auth/login",{
//             email,
//             password
//           });
          
//           localStorage.setItem("token", res.data);
          
//           const decoded = jwtDecode(res.data);

//           const role = decoded.role;
          
//           if(role === "PATIENT"){
//             navigate("/dashboard");
//           }
//           else if(role === "DOCTOR"){
//             navigate("/doctor/appointments");
//           }
//           else if(role === "ADMIN"){
//             navigate("/admin");
//           }
//     }catch(err){
//       alert("Login failed");
//     }
//   };

//   return (

//     <div className="flex items-center justify-center h-screen bg-gray-100">

//       <div className="bg-white p-6 rounded-lg shadow w-80">

//         <h2 className="text-xl font-bold mb-4">Login</h2>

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
//           onClick={handleLogin}
//           className="bg-blue-500 text-white w-full py-2 rounded"
//         >
//           Login
//         </button>
//         <p
//   onClick={()=>navigate("/signup")}
//   className="text-blue-500 mt-3 cursor-pointer"
// >
//   Don't have an account? Signup
// </p>
//       </div>

//     </div>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import React from "react";
import { jwtDecode } from "jwt-decode";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [shake, setShake] = useState(false);

  const validate = () => {
    const e = {};
    if (!email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Enter a valid email";
    if (!password) e.password = "Password is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data);
      const decoded = jwtDecode(res.data);
      const role = decoded.role;
      if (role === "PATIENT") navigate("/dashboard");
      else if (role === "DOCTOR") navigate("/doctor/appointments");
      else if (role === "ADMIN") navigate("/admin");
    } catch (err) {
      setShake(true);
      setErrors({ general: "Invalid email or password. Please try again." });
      setTimeout(() => setShake(false), 600);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => { if (e.key === "Enter") handleLogin(); };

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

        /* ambient blobs */
        .blob1 {
          position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none;
          width: 400px; height: 400px; top: -100px; left: -100px;
          background: radial-gradient(circle, rgba(56,189,248,0.18), transparent);
        }
        .blob2 {
          position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none;
          width: 350px; height: 350px; bottom: -80px; right: -80px;
          background: radial-gradient(circle, rgba(167,139,250,0.14), transparent);
        }
        .blob3 {
          position: absolute; border-radius: 50%; filter: blur(100px); pointer-events: none;
          width: 300px; height: 300px; top: 50%; left: 50%; transform: translate(-50%,-50%);
          background: radial-gradient(circle, rgba(52,211,153,0.06), transparent);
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

        .login-card {
          animation: fadeUp 0.5s ease both;
        }
        .login-card.shake {
          animation: shake 0.5s ease both;
        }

        .hms-field input {
          width: 100%;
          padding: 13px 16px;
          border-radius: 12px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: #fff;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
          font-family: inherit;
        }
        .hms-field input::placeholder { color: #334155; }
        .hms-field input:focus {
          border-color: rgba(56,189,248,0.5);
          background: rgba(56,189,248,0.05);
        }
        .hms-field input.error {
          border-color: rgba(248,113,113,0.5);
          background: rgba(248,113,113,0.06);
        }
        .hms-field:focus-within label { color: #38bdf8; }

        .login-btn {
          width: 100%; padding: 13px;
          border-radius: 12px; border: none;
          background: linear-gradient(135deg, #38bdf8, #6366f1);
          color: #fff; font-weight: 700; font-size: 15px;
          cursor: pointer; font-family: inherit;
          transition: opacity 0.2s, transform 0.15s;
          display: flex; align-items: center; justify-content: center; gap: 8px;
        }
        .login-btn:hover:not(:disabled) { opacity: 0.88; transform: translateY(-1px); }
        .login-btn:disabled { opacity: 0.6; cursor: not-allowed; }

        .spinner {
          width: 16px; height: 16px; border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          animation: spin 0.7s linear infinite;
        }
        .signup-link {
          color: #38bdf8; cursor: pointer; font-weight: 600;
          transition: color 0.2s;
        }
        .signup-link:hover { color: #7dd3fc; }
      `}</style>

      {/* Background effects */}
      <div className="blob1" />
      <div className="blob2" />
      <div className="blob3" />
      <div className="grid-overlay" />

      {/* Card */}
      <div
        className={`login-card${shake ? " shake" : ""}`}
        style={{
          width: "100%", maxWidth: "420px",
          borderRadius: "24px", overflow: "hidden",
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.09)",
          boxShadow: "0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)",
          position: "relative", zIndex: 1,
        }}
      >
        {/* Top gradient bar */}
        <div style={{ height: "4px", background: "linear-gradient(90deg, #38bdf8, #6366f1, #a78bfa)" }} />

        <div style={{ padding: "36px 36px 32px" }}>

          {/* Logo + branding */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", marginBottom: "32px" }}>
            <div style={{
              width: "60px", height: "60px", borderRadius: "16px",
              background: "linear-gradient(135deg, #38bdf8, #6366f1)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "26px",
              boxShadow: "0 8px 24px rgba(56,189,248,0.3)",
            }}>🏥</div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#38bdf8", marginBottom: "4px" }}>
                MediCare HMS
              </div>
              <h1 style={{ fontSize: "22px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "4px" }}>
                Welcome Back
              </h1>
              <p style={{ fontSize: "13px", color: "#475569" }}>
                Sign in to access your portal
              </p>
            </div>
          </div>

          {/* Role hint chips */}
          <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginBottom: "28px", flexWrap: "wrap" }}>
            {[
              { label: "Patient", icon: "👤", color: "#38bdf8", rgb: "56,189,248" },
              { label: "Doctor", icon: "👨‍⚕️", color: "#34d399", rgb: "52,211,153" },
              { label: "Admin", icon: "🛡️", color: "#fbbf24", rgb: "251,191,36" },
            ].map(r => (
              <span key={r.label} style={{
                display: "inline-flex", alignItems: "center", gap: "5px",
                padding: "4px 12px", borderRadius: "999px", fontSize: "11px", fontWeight: 600,
                background: `rgba(${r.rgb},0.08)`, color: r.color,
                border: `1px solid rgba(${r.rgb},0.2)`,
              }}>
                {r.icon} {r.label}
              </span>
            ))}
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

            {/* Email */}
            <div className="hms-field">
              <label style={{
                display: "block", fontSize: "11px", fontWeight: 700,
                letterSpacing: "0.09em", textTransform: "uppercase",
                color: "#475569", marginBottom: "7px", transition: "color 0.2s",
              }}>Email Address</label>
              <input
                placeholder="you@hospital.com"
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
                  placeholder="Enter your password"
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
            </div>
          </div>

          {/* Login button */}
          <button className="login-btn" onClick={handleLogin} disabled={loading}>
            {loading ? <><div className="spinner" /> Signing in...</> : "→ Sign In"}
          </button>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "22px 0" }}>
            <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.07)" }} />
            <span style={{ fontSize: "12px", color: "#334155" }}>or</span>
            <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.07)" }} />
          </div>

          {/* Signup link */}
          <p style={{ textAlign: "center", fontSize: "13px", color: "#475569", margin: 0 }}>
            Don't have an account?{" "}
            <span className="signup-link" onClick={() => navigate("/signup")}>
              Create account →
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}