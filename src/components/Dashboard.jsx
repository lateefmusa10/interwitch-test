import { useEffect, useState } from "react";
import ProgressChecklist from "./ProgressChecklist";
import StatusBanner from "./StatusBanner";
import { getDashboard } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getDashboard().then(setData);
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <h2>Welcome, {data.name}</h2>

      <StatusBanner ready={data.is_ready} />

      <h3>Setup Progress: {data.progress}%</h3>

      <ProgressChecklist steps={data.steps} />

      {data.is_ready ? (
        <button onClick={() => navigate("/transaction")}>
          Make Your First Transaction
        </button>
      ) : (
        <p>Complete setup to continue</p>
      )}
    </div>
  );
}