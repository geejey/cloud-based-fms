// frontend/pages/inventory.tsx
import { useState, useEffect } from "react";
import axios from "../utils/axios";

const Inventory = () => {
  const [product, setProduct] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(0);
  const [price, setPrice] = useState<number>(0);
  const [inventory, setInventory] = useState<any[]>([]);

  useEffect(() => {
    // Fetch inventory once when page loads
    const fetchInventory = async () => {
      try {
        const res = await axios.get("/addons/inventory");
        setInventory(res.data);
      } catch (err) {
        console.error("Error fetching inventory:", err);
      }
    };

    fetchInventory();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await axios.post("/addons/inventory/add", {
        product,
        quantity,
        price,
      });

      setInventory((prev) => [...prev, res.data]); // Update inventory list
      setProduct("");
      setQuantity(0);
      setPrice(0);
    } catch (err) {
      console.error("Error adding inventory:", err);
    }
  };

  return (
    <div>
      <h1>Inventory Management</h1>
      <form onSubmit={handleSubmit}>
        <h2>Add/Update Product</h2>
        <input
          type="text"
          placeholder="Product"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          required
        />
        <button type="submit">Add/Update Inventory</button>
      </form>

      <h2>Current Inventory</h2>
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Quantity</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {inventory.map((item) => (
            <tr key={item.id}>
              <td>{item.product}</td>
              <td>{item.quantity}</td>
              <td>{item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Inventory;
