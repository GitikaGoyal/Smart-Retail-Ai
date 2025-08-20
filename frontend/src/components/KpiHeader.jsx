import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function Kpi({ label, value }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700">
      <div className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">{label}</div>
      <div className="mt-1 text-2xl font-semibold">{value}</div>
    </motion.div>
  );
}

export default function KpiHeader() {
  const [kpis, setKpis] = useState(null);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/metrics").then((res) => setKpis(res.data.kpis)).catch(() => setKpis(null));
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <Kpi label="Users" value={kpis ? kpis.recommender_users : "-"} />
      <Kpi label="Items" value={kpis ? kpis.recommender_items : "-"} />
      <Kpi label="Today Revenue" value={kpis ? `$${kpis.today_revenue.toFixed(2)}` : "-"} />
      <Kpi label="CTR (demo)" value={`${(Math.random() * 0.1 + 0.05).toFixed(3)}`} />
    </div>
  );
}


