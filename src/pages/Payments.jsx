import { useEffect, useState } from "react";

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [filterMonth, setFilterMonth] = useState("");

  const loadPayments = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/payments");
      const data = await res.json();
      setPayments(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPayments();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    const payment = payments.find((p) => p.id === id);
    if (!payment) return;

    const body = { ...payment, status: newStatus };

    await fetch(`http://localhost:8080/payments/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    loadPayments();
  };

  const filteredPayments = payments.filter((p) => {
    let ok = true;
    if (filterStatus !== "ALL") {
      ok = ok && p.status === filterStatus;
    }
    if (filterMonth.trim() !== "") {
      ok = ok && p.month === filterMonth.trim();
    }
    return ok;
  });

  return (
    <>
      <h1>Payments</h1>

      {/* Filters */}
      <div
        style={{
          marginBottom: 12,
          display: "flex",
          gap: 8,
          flexWrap: "wrap",
        }}
      >
        <select
          className="input"
          style={{ maxWidth: 200 }}
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="ALL">All statuses</option>
          <option value="PAID">Paid</option>
          <option value="PENDING">Pending</option>
        </select>

        <input
          className="input"
          style={{ maxWidth: 200 }}
          placeholder="Month (e.g. 2024-12)"
          value={filterMonth}
          onChange={(e) => setFilterMonth(e.target.value)}
        />

        <button className="button secondary" type="button" onClick={loadPayments}>
          Refresh
        </button>
      </div>

      {loading ? (
        <div>Loading payments…</div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>User</th>
              <th>Month</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Status</th>
              <th>Update</th>
            </tr>
          </thead>
          <tbody>
            {filteredPayments.map((p) => (
              <tr key={p.id}>
                <td>{p.userName}</td>
                <td>{p.month}</td>
                <td>{p.date}</td>
                <td>₹{p.amount}</td>
                <td>{p.method}</td>
                <td>{p.status}</td>
                <td>
                  <select
                    className="input"
                    style={{ maxWidth: 140 }}
                    value={p.status}
                    onChange={(e) =>
                      handleStatusChange(p.id, e.target.value)
                    }
                  >
                    <option value="PAID">Paid</option>
                    <option value="PENDING">Pending</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
