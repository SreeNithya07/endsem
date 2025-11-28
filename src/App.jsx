import React from "react";
import Endem from "./endsem"; // <-- relative path to your file

export default function App() {
  return (
    <div>
      <header style={{ padding: 20, borderBottom: "1px solid #eee" }}>
        <h1>Student List Demo</h1>
      </header>

      <main>
        <Endem />
      </main>
    </div>
  );
}
