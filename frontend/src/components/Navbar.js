import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Navbar({ user, onLogout }) {
  const [dark, setDark] = useState(false);
  
  useEffect(() => {
    const persisted = localStorage.getItem("theme-dark");
    const isDark = persisted ? persisted === "true" : dark;
    setDark(isDark);
    if (isDark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);

  const handleThemeToggle = () => {
    setDark((v) => {
      const next = !v;
      localStorage.setItem("theme-dark", String(next));
      const root = document.documentElement;
      if (next) root.classList.add("dark"); 
      else root.classList.remove("dark");
      return next;
    });
  };

  return (
    <motion.nav 
      initial={{ y: -12, opacity: 0 }} 
      animate={{ y: 0, opacity: 1 }} 
      transition={{ duration: 0.35 }} 
      className="bg-brand text-white px-6 py-3 flex items-center justify-between"
    >
      <h1 className="text-xl font-bold">Smart Retail AI</h1>
      
      <div className="flex items-center space-x-4">
        {user && (
          <div className="flex items-center space-x-3">
            <div className="text-sm">
              <div className="font-medium">{user.name}</div>
              <div className="text-blue-100">{user.email}</div>
            </div>
            <button
              onClick={onLogout}
              className="px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 text-sm"
            >
              Logout
            </button>
          </div>
        )}
        
        <button
          onClick={handleThemeToggle}
          className="px-3 py-1.5 rounded bg-white/10 hover:bg-white/20"
        >
          {dark ? "Light" : "Dark"}
        </button>
      </div>
    </motion.nav>
  );
}
