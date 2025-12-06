import { useEffect, useState } from "react";

export default function Subscriptions() {
  const [subs, setSubs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/subscriptions")
      .then((res) => res.json())
      .then((data) => setSubs(data));
  }, []);

  return (
    <>
      <h1>Subscriptions</h1>
      <table className="table">
        <thead>
          <tr>
            <th>User</th>
            <th>Product</th>
            <th>Plan Type</th>
            <th>Units / Day</th>
            <th>Days</th>
            <th>Start</th>
            <th>End</th>
          </tr>
        </thead>
        <tbody>
          {subs.map((s) => (
            <tr key={s.id}>
              <td>{s.userName}</td>
              <td>{s.productName}</td>
              <td>{s.planType}</td>
              <td>{s.unitsPerDay || "-"}</td>
              <td>{s.days ? s.days.join(", ") : "-"}</td>
              <td>{s.startDate}</td>
              <td>{s.endDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
