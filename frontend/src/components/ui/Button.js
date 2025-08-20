import React from "react";

export default function Button({ children, color = "primary", className = "", ...props }) {
  const colorMap = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    green: "bg-green-600 text-white hover:bg-green-700",
    red: "bg-red-600 text-white hover:bg-red-700",
    purple: "bg-purple-600 text-white hover:bg-purple-700",
    indigo: "bg-indigo-600 text-white hover:bg-indigo-700",
    gray: "bg-gray-200 text-gray-800 hover:bg-gray-300",
  };
  return (
    <button className={`px-3 py-1.5 rounded ${colorMap[color] || colorMap.primary} ${className}`} {...props}>
      {children}
    </button>
  );
}


