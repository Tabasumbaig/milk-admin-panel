import { useEffect, useState } from "react";
import api from "../api/client";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function load() {
      const res = await api.get("/admin/users");
      setUsers(res.data);
    }
    load();
  }, []);

  return (
    <>
      <h1>Users</h1>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Pincode</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.user_id}>
              <td>{u.name}</td>
              <td>{u.phone}</td>
              <td>{u.pincode}</td>
              <td>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
