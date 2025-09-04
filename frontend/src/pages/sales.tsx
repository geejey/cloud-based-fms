// frontend/pages/sales.tsx
import { useState, useEffect } from "react";
import axios from "../utils/axios";

const Sales = () => {
  const [product, setProduct] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(0);
  const [price, setPrice] = useState<number>(0);
  const [total, setTotal] = useState<number>(0);
  const [inventory, setInventory] = useState<any[]>([]);
  const [report, setReport] = useState<any[]>([]); // Define report state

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

  const handleProductChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedProduct = e.target.value;
    setProduct(selectedProduct);

    // Find the product in inventory to get the price
    const foundProduct = inventory.find((item) => item.product === selectedProduct);
    if (foundProduct) {
      setPrice(foundProduct.price);  // Auto-fill the price based on selected product
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Calculate total price for sale
    const totalAmount = quantity * price;
    setTotal(totalAmount);

    try {
      const res = await axios.post("/addons/sales/record", {
        product,
        quantity,
        price,
      });

      setTotal(res.data.total); // Show total sale amount after recording
    } catch (err) {
      console.error("Error recording sale:", err);
    }
  };

  // Fetch sales report (e.g., for today's sales)
  const fetchReport = async () => {
    try {
      const res = await axios.get("/addons/sales/report");
      setReport(res.data.sales); // Update the report with fetched data
    } catch (err) {
      console.error("Error fetching report:", err);
    }
  };

  return (
    <div>
      <h1>Sales Recording</h1>
      <form onSubmit={handleSubmit}>
        <h2>Record a Sale</h2>
        
        {/* Dropdown for product selection */}
        <label htmlFor="product">Select Product:</label>
        <select
          id="product"
          value={product}
          onChange={handleProductChange}
          required
        >
          <option value="">Select a product</option>
          {inventory.map((item) => (
            <option key={item.id} value={item.product}>
              {item.product}
            </option>
          ))}
        </select>

        {/* Display price for the selected product */}
        <div>
          <label htmlFor="price">Price: ${price}</label>
        </div>

        {/* Quantity input */}
        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          required
        />
        <button type="submit">Record Sale</button>
      </form>

      {total > 0 && <p>Total Sale Amount: ${total}</p>}

      <h2>Today's Sales Report</h2>
      <button onClick={fetchReport}>View Report</button>

      {/* Render sales report */}
      <ul>
        {report.map((sale) => (
          <li key={sale.id}>
            {sale.product}: {sale.quantity} units sold, ${sale.total} total
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sales;
