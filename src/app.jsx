import React from "react";

function App() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#0b1120",
      color: "white",
      fontFamily: "Arial",
      textAlign: "center",
      padding: "30px"
    }}>
      <h1>🎓 College Event Management</h1>
      <p>Welcome to Our College Events Platform!</p>
      <h2>Discover Events. Register. Participate.</h2>
      <button style={{
        padding: "12px 25px",
        background: "#6366f1",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer"
      }}>
        Explore Events
      </button>
    </div>
  );
}

export default App;
