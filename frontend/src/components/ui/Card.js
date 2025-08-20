import React from "react";
import { motion } from "framer-motion";

export default function Card({ title, children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2, boxShadow: "0 12px 30px rgba(0,0,0,0.08)" }}
      transition={{ duration: 0.3 }}
      className={`p-5 bg-white/80 backdrop-blur-sm dark:bg-gray-800/70 dark:text-gray-100 rounded-xl border border-white/60 dark:border-gray-700 ${className}`}
    >
      {title && <h2 className="font-semibold mb-3 text-gray-800 dark:text-gray-100">{title}</h2>}
      {children}
    </motion.div>
  );
}


