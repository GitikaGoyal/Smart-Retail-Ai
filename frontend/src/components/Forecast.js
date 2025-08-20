import React, { useMemo, useState } from "react";
import axios from "axios";
import config from "../config";
import { useToast } from "./ui/ToastProvider.jsx";
import { ResponsiveContainer, LineChart, Line, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";

export default function Forecast() {
  const [file, setFile] = useState(null);
  const [data, setData] = useState([]);
  const [periods, setPeriods] = useState(30);
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const chartData = useMemo(() => {
    return (data || []).map((d) => ({ date: d.ds, y: Number(d.yhat) }));
  }, [data]);

  const submit = async () => {
    const formData = new FormData();
    formData.append("file", file);
    if (!file) {
      addToast({ title: "Missing file", message: "Upload a CSV with columns ds,y", type: "warning" });
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post(
        `${config.API_BASE}/forecast?periods=${periods}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setData(res.data.forecast || []);
      addToast({ title: "Forecast complete", message: `Received ${res.data.forecast?.length || 0} rows`, type: "success" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <input
        type="number"
        className="border px-2 py-1 mx-2 w-24 rounded"
        value={periods}
        onChange={(e) => setPeriods(e.target.value)}
      />
      <button className="bg-purple-600 text-white px-3 py-1.5 rounded" onClick={submit}>
        {loading ? "Running..." : "Run"}
      </button>
      {data.length > 0 && (
        <div className="mt-3 text-sm max-h-64 overflow-auto">
          <div className="h-56 w-full mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" hide={true} />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="y" stroke="#2563eb" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <table className="min-w-full text-left">
            <thead>
              <tr className="text-gray-500">
                <th className="py-1 pr-4">Date</th>
                <th className="py-1 pr-4">yhat</th>
                <th className="py-1 pr-4">lower</th>
                <th className="py-1 pr-4">upper</th>
              </tr>
            </thead>
            <tbody>
              {data.slice(0, 50).map((r, i) => (
                <tr key={i} className="border-t border-gray-100">
                  <td className="py-1 pr-4">{r.ds}</td>
                  <td className="py-1 pr-4">{Number(r.yhat).toFixed(2)}</td>
                  <td className="py-1 pr-4">{Number(r.yhat_lower).toFixed(2)}</td>
                  <td className="py-1 pr-4">{Number(r.yhat_upper).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="mt-3">
        <button
          className="bg-gray-200 text-gray-800 px-3 py-1.5 rounded"
          onClick={() => {
            fetch("/samples/forecast_sample.csv")
              .then((r) => r.blob())
              .then((b) => setFile(new File([b], "forecast_sample.csv", { type: "text/csv" })));
          }}
        >
          Use Sample
        </button>
      </div>
    </div>
  );
}


