"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type UserRow = {
  id: string | number;
  email: string;
  full_name: string;
  plan: string;
};

export default function Home() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data: userRows, error: usersError } = await supabase
        .from("users")
        .select("*");

      // profiles is referenced too (RLS returns 0 anon rows — fine)
      await supabase.from("profiles").select("*");

      if (usersError) {
        setError(usersError.message);
      } else {
        setUsers((userRows as UserRow[]) ?? []);
      }
      setLoading(false);
    }
    load();
  }, []);

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 24, fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Acme Notes — Admin</h1>
      <p style={{ color: "#666", marginBottom: 24 }}>User management</p>

      {loading && <p>Loading users…</p>}
      {error && <p style={{ color: "crimson" }}>Error: {error}</p>}

      {!loading && !error && (
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ textAlign: "left", borderBottom: "2px solid #ddd" }}>
              <th style={{ padding: "8px 12px" }}>Email</th>
              <th style={{ padding: "8px 12px" }}>Full Name</th>
              <th style={{ padding: "8px 12px" }}>Plan</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "8px 12px" }}>{u.email}</td>
                <td style={{ padding: "8px 12px" }}>{u.full_name}</td>
                <td style={{ padding: "8px 12px" }}>{u.plan}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {!loading && !error && users.length === 0 && <p>No users found.</p>}
    </main>
  );
}
