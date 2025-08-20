import React, { useState } from "react";
import axios from "axios";
import config from "../config";

export default function Recommender() {
  const [userId, setUserId] = useState("");
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(false);

  const getRecs = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${config.API_BASE}/recommend/${userId}`);
      setRecs(res.data.recommendations);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input
        type="number"
        placeholder="User ID"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
        className="border px-2 py-1 mr-2 rounded"
      />
      <button onClick={getRecs} className="bg-brand text-white px-3 py-1.5 rounded">
        {loading ? "Loading..." : "Fetch"}
      </button>
      <ul className="mt-3 list-disc list-inside text-sm">
        {recs.map((r, idx) => (
          <li key={idx}>Product {r[0]} (Score: {r[1].toFixed(2)})</li>
        ))}
      </ul>
    </div>
  );
}
