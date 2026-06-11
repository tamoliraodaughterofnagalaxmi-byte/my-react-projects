import React from "react";
import { FaHome, FaUser, FaSignInAlt } from "react-icons/fa";
import { useAuth } from "./AuthContext"; // Import your global context hook

function Demo() {
  // Extracting your terms from the global context instead of local useState
  const { name, setName, user, setUser } = useAuth();

  const handleSignIn = () => {
    if (name.trim()) {
      setUser(name); // Stores the string name into user state
    }
  };

  // Condition 1: If user is signed in, show the Dashboard layout
  if (user) {
    return (
      <div>
        {/* TOP NAVIGATION HEADER */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 32px", background: "white", borderBottom: "1px solid #e0e0e0" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "6px", fontWeight: "bold", color: "#3b82f6" }}>
            <FaHome /> Auth Demo
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {/* Clicking Home clears the state and goes back to initial page */}
            <button onClick={() => { setUser(null); setName(""); }} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
              <FaHome /> Home
            </button>
            <span style={{ display: "flex", alignItems: "center", gap: "4px", color: "#555" }}>
              <FaUser /> {user}
            </span>
            {/* Clicking Logout clears the state and goes back to initial page */}
            <button onClick={() => { setUser(null); setName(""); }} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
              <FaSignInAlt /> Logout
            </button>
          </span>
        </div>

        {/* MIDDLE DASHBOARD CARD */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "90vh", background: "#f0f2f5" }}>
          <div style={{ background: "white", borderRadius: "12px", padding: "40px 48px", width: "360px", textAlign: "center", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>
            <div style={{ fontSize: "40px", color: "#3b82f6", marginBottom: "10px" }}><FaUser /></div>
            <h2 style={{ marginBottom: "20px" }}>Welcome, {user}!</h2>
            {/* Center Sign Out button */}
            <button 
              onClick={() => { setUser(null); setName(""); }} 
              style={{ padding: "12px 28px", background: "#e53e3e", color: "white", border: "none", borderRadius: "8px", cursor: "pointer" }}
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Condition 2: Default view (If user is null, show Sign In form)
  return (
    <div>
      {/* TOP NAVIGATION HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 32px", background: "white", borderBottom: "1px solid #e0e0e0" }}>
        <span style={{ display: "flex", alignItems: "center", gap: "6px", fontWeight: "bold", color: "#3b82f6" }}>
          <FaHome /> Auth Demo
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <button onClick={() => setUser(null)} style={{ background: "none", border: "none", cursor: "pointer" }}>Home</button>
          <button onClick={() => setUser(null)} style={{ background: "none", border: "none", cursor: "pointer" }}>Log In</button>
        </span>
      </div>

      {/* MIDDLE SIGN IN CARD */}
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "90vh", background: "#f0f2f5" }}>
        <div style={{ background: "white", borderRadius: "12px", padding: "40px 48px", width: "360px", textAlign: "center", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>
          <h2>Welcome Back</h2>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSignIn()}
            style={{ width: "100%", padding: "10px", marginBottom: "16px", border: "1px solid #ddd", borderRadius: "8px", boxSizing: "border-box" }}
          />
          <button
            onClick={handleSignIn}
            style={{ width: "100%", padding: "12px", background: "#3b82f6", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", display: "flex", justifyContent: "center", alignItems: "center", gap: "8px" }}
          >
            <FaSignInAlt /> Sign In
          </button>
        </div>
      </div>
    </div>
  );
}

export default Demo;





    
    




