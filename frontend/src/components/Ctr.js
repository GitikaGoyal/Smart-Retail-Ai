import React, { useState } from "react";
import axios from "axios";
import config from "../config";
import { useToast } from "./ui/ToastProvider.jsx";

export default function Ctr() {
  const [json, setJson] = useState("{\n  \"feature1\": 0.1,\n  \"feature2\": 1.2,\n  \"feature3\": 0.0\n}");
  const [ctr, setCtr] = useState(null);
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const submit = async () => {
    let payload;
    try {
      payload = JSON.parse(json);
    } catch {
      addToast({ title: "Invalid JSON", message: "Please enter a valid JSON object", type: "error" });
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post(`${config.API_BASE}/predict-ctr`, payload);
      setCtr(res.data.ctr);
      addToast({ title: "Predicted", message: `CTR ${Number(res.data.ctr).toFixed(4)}`, type: "success" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <textarea
        className="border w-full h-32 p-2 font-mono text-sm"
        value={json}
        onChange={(e) => setJson(e.target.value)}
      />
      <button className="bg-indigo-600 text-white px-3 py-1.5 rounded mt-2" onClick={submit}>
        {loading ? "Predicting..." : "Predict"}
      </button>
      {ctr !== null && (
        <div className="mt-3">CTR: {Number(ctr).toFixed(4)}</div>
      )}
    </div>
  );
}


