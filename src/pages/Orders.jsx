import { useEffect, useState } from "react";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("ALL");

  const loadOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/orders");
      const data = await res.json();
      setOrders(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    const order = orders.find((o) => o.id === id);
    if (!order) return;

    const body = { ...order, status: newStatus };

    await fetch(`http://localhost:8080/orders/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    loadOrders();
  };

  const filteredOrders =
    filterStatus === "ALL"
      ? orders
      : orders.filter((o) => o.status === filterStatus);

  return (
    <>
      <h1>Orders</h1>

      {/* Filters */}
      <div style={{ marginBottom: 12, display: "flex", gap: 8 }}>
        <select
          className="input"
          style={{ maxWidth: 200 }}
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="ALL">All statuses</option>
          <option value="PENDING">Pending</option>
          <option value="DELIVERED">Delivered</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
        <button className="button secondary" type="button" onClick={loadOrders}>
          Refresh
        </button>
      </div>

      {loading ? (
        <div>Loading orders…</div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>User</th>
              <th>Date</th>
              <th>Slot</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Update</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((o) => (
              <tr key={o.id}>
                <td>{o.userName}</td>
                <td>{o.date}</td>
                <td>{o.slot}</td>
                <td>{o.items}</td>
                <td>₹{o.totalAmount}</td>
                <td>{o.status}</td>
                <td>
                  <select
                    className="input"
                    style={{ maxWidth: 140 }}
                    value={o.status}
                    onChange={(e) =>
                      handleStatusChange(o.id, e.target.value)
                    }
                  >
                    <option value="PENDING">Pending</option>
                    <option value="DELIVERED">Delivered</option>
                    <option value="CANCELLED">Cancelled</option>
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
