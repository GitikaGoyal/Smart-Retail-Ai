import React, { useState } from "react";
import axios from "axios";
import config from "../config";
import { useToast } from "./ui/ToastProvider.jsx";

export default function Fraud() {
  const [file, setFile] = useState(null);
  const [flags, setFlags] = useState([]);
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const submit = async () => {
    if (!file) {
      addToast({ title: "Missing file", message: "Upload a CSV of numeric features", type: "warning" });
      return;
    }
    const formData = new FormData();
    formData.append("file", file);
    setLoading(true);
    try {
      const res = await axios.post(`${config.API_BASE}/detect-fraud`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      const out = res.data.is_fraud || [];
      setFlags(out);
      addToast({ title: "Scan complete", message: `${out.filter(Boolean).length} flagged`, type: "success" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button className="bg-red-600 text-white px-3 py-1.5 rounded ml-2" onClick={submit}>
        {loading ? "Scanning..." : "Scan"}
      </button>
      <div className="mt-3 text-sm">
        {flags.length > 0 && (
          <div>
            {flags.map((f, i) => (
              <div key={i}>Row {i + 1}: {f ? "FRAUD" : "OK"}</div>
            ))}
          </div>
        )}
      </div>
      <div className="mt-3">
        <button
          className="bg-gray-200 text-gray-800 px-3 py-1.5 rounded"
          onClick={() => {
            fetch("/samples/fraud_sample.csv")
              .then((r) => r.blob())
              .then((b) => setFile(new File([b], "fraud_sample.csv", { type: "text/csv" })));
          }}
        >
          Use Sample
        </button>
      </div>
    </div>
  );
}


