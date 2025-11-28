import React, { useEffect, useState } from "react";

/**
 * Component name: Endem
 * This fetches students from a dummy API and displays them in cards.
 */
export default function Endem() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Replace the URL below with your dummy API endpoint if needed
    const url = "https://jsonplaceholder.typicode.com/users";

    let didCancel = false; // cleanup flag

    async function fetchStudents() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status} - ${res.statusText}`);

        const data = await res.json();
        if (!didCancel) setStudents(data);
      } catch (err) {
        if (!didCancel) setError(err.message || "Unknown error");
      } finally {
        if (!didCancel) setLoading(false);
      }
    }

    fetchStudents();

    // cleanup if component unmounts before fetch completes
    return () => {
      didCancel = true;
    };
  }, []);

  if (loading) {
    return <div style={{ padding: 20 }}>Loading student data…</div>;
  }

  if (error) {
    return (
      <div style={{ padding: 20 }}>
        <p style={{ color: "red" }}>Error loading students: {error}</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Students</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: 16,
        marginTop: 12
      }}>
        {students.map(s => (
          <div key={s.id} style={{
            border: "1px solid #e0e0e0",
            borderRadius: 10,
            padding: 12,
            boxShadow: "0 2px 6px rgba(0,0,0,0.06)"
          }}>
            <h3 style={{ margin: "0 0 8px 0" }}>{s.name}</h3>
            <p style={{ margin: "4px 0" }}><strong>Email:</strong> {s.email}</p>
            <p style={{ margin: "4px 0" }}><strong>Phone:</strong> {s.phone}</p>
            <p style={{ margin: "4px 0", fontSize: 13, color: "#555" }}>
              <strong>Company:</strong> {s.company?.name || "—"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
