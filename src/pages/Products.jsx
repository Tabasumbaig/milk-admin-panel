import { useEffect, useState } from "react";
import api from "../api/client";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // form state
  const [name, setName] = useState("");
  const [packaging, setPackaging] = useState("");
  const [price, setPrice] = useState("");
  const [type, setType] = useState("COW");
  const [outOfStock, setOutOfStock] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const resetForm = () => {
    setName("");
    setPackaging("");
    setPrice("");
    setType("COW");
    setOutOfStock(false);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const body = {
      name,
      packaging,
      price: Number(price),
      type,
      outOfStock,
    };

    try {
      if (editingId) {
        await api.put(`/products/${editingId}`, body);
      } else {
        await api.post("/products", body);
      }
      await loadProducts();
      resetForm();
    } catch (e) {
      console.error(e);
    }
  };

  const handleEdit = (p) => {
    setEditingId(p.id);
    setName(p.name);
    setPackaging(p.packaging);
    setPrice(p.price);
    setType(p.type);
    setOutOfStock(p.outOfStock);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await api.delete(`/products/${id}`);
    loadProducts();
  };

  return (
    <>
      <h1>Products</h1>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        style={{ marginBottom: 16, maxWidth: 420 }}
      >
        <input
          className="input"
          placeholder="Product name (e.g. Cow Milk)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="input"
          placeholder="Packaging (e.g. 500ml)"
          value={packaging}
          onChange={(e) => setPackaging(e.target.value)}
        />
        <input
          className="input"
          type="number"
          placeholder="Price (₹)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <select
          className="input"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="COW">Cow Milk</option>
          <option value="BUFFALO">Buffalo Milk</option>
        </select>

        <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <input
            type="checkbox"
            checked={outOfStock}
            onChange={(e) => setOutOfStock(e.target.checked)}
          />
          Out of stock
        </label>

        <button className="button" type="submit">
          {editingId ? "Update Product" : "Add Product"}
        </button>

        {editingId && (
          <button
            type="button"
            className="button secondary"
            style={{ marginLeft: 8 }}
            onClick={resetForm}
          >
            Cancel Edit
          </button>
        )}
      </form>

      {/* TABLE */}
      {loading ? (
        <div>Loading products…</div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Packaging</th>
              <th>Price</th>
              <th>Type</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.packaging}</td>
                <td>₹{p.price}</td>
                <td>{p.type}</td>
                <td>{p.outOfStock ? "Out of stock" : "Available"}</td>
                <td>
                  <button
                    className="button secondary"
                    type="button"
                    onClick={() => handleEdit(p)}
                  >
                    Edit
                  </button>
                  <button
                    className="button"
                    style={{ marginLeft: 8, background: "#ef4444" }}
                    type="button"
                    onClick={() => handleDelete(p.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
