import { Link } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/users", label: "Users" },
  { to: "/products", label: "Products" },
  { to: "/subscriptions", label: "Subscriptions" },
  { to: "/orders", label: "Orders" },
  { to: "/payments", label: "Payments" },
];

export default function Sidebar({ currentPath }) {
  return (
    <div className="sidebar">
      <h2>Milk Admin</h2>
      <ul>
        {links.map((link) => (
          <li
            key={link.to}
            className={currentPath === link.to ? "active" : ""}
          >
            <Link to={link.to}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
