import { useEffect, useState } from "react";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch("http://localhost:8080/summary");
        if (!res.ok) {
          throw new Error("Failed to load summary");
        }
        const data = await res.json();
        console.log("Summary from API:", data);
        setStats(data);
      } catch (err) {
        console.error(err);
        setError("Summary API not working");
        // fallback dummy data
        setStats({
          totalUsers: 0,
          activeSubscriptions: 0,
          todayOrders: 0,
          todayRevenue: 0,
        });
      }
    }

    fetchStats();
  }, []);

  if (!stats) {
    return <div>Loading dashboard…</div>;
  }

  return (
    <>
      <h1>Dashboard</h1>
      {error && <p className="error-text">{error}</p>}
      <div className="cards">
        <div className="card">
          <h3>Total Users</h3>
          <p>{stats.totalUsers}</p>
        </div>
        <div className="card">
          <h3>Active Subscriptions</h3>
          <p>{stats.activeSubscriptions}</p>
        </div>
        <div className="card">
          <h3>Today Orders</h3>
          <p>{stats.todayOrders}</p>
        </div>
        <div className="card">
          <h3>Today Revenue</h3>
          <p>₹{stats.todayRevenue}</p>
        </div>
      </div>
    </>
  );
}
