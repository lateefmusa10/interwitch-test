import { useState } from "react";
import { submitTransaction } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function TransactionForm() {
  const [amount, setAmount] = useState("");
  const [customer, setCustomer] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await submitTransaction({ amount, customer });

      if (res.success) {
        alert("✅ Transaction successful!");
        navigate("/");
      } else {
        setError(res.message);
      }
    } catch (err) {
      console.error("Transaction error:", err);
      setError("Something went wrong");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <input
        placeholder="Customer Name"
        value={customer}
        onChange={(e) => setCustomer(e.target.value)}
      />

      <button type="submit">Submit</button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}