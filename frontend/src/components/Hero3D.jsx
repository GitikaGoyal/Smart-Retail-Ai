import React from "react";
import { motion } from "framer-motion";

export default function Hero3D() {
  return (
    <div className="h-72 w-full rounded-lg overflow-hidden border border-gray-100 dark:border-gray-800 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="relative h-full flex items-center justify-center overflow-hidden">
        {/* Animated background elements */}
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          style={{
            backgroundImage: "radial-gradient(circle at 30% 30%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 70% 70%, #8b5cf6 0%, transparent 50%)",
            backgroundSize: "400px 400px",
          }}
        />
        
        {/* Main content */}
        <div className="relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Smart Retail AI
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              AI-Powered E-commerce Intelligence Platform
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500 dark:text-gray-400">
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Recommender System
              </span>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                Image Tagging
              </span>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                Demand Forecasting
              </span>
            </div>
          </motion.div>
        </div>
        
        {/* Floating icons */}
        <motion.div
          className="absolute top-8 left-8 text-blue-500 opacity-20"
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          🛍️
        </motion.div>
        <motion.div
          className="absolute top-16 right-16 text-purple-500 opacity-20"
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          📊
        </motion.div>
        <motion.div
          className="absolute bottom-16 left-16 text-green-500 opacity-20"
          animate={{ y: [-5, 15, -5] }}
          transition={{ duration: 3.5, repeat: Infinity }}
        >
          🤖
        </motion.div>
      </div>
    </div>
  );
}


