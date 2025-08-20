import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Card from "./ui/Card";
import config from "../config";

export default function MLflowDashboard() {
  const [experiments, setExperiments] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchExperiments = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${config.API_BASE_URL}/mlflow-summary/`);
      if (response.ok) {
        const data = await response.json();
        setExperiments(data);
      } else {
        setError("Failed to fetch experiments");
      }
    } catch (err) {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  const logBusinessImpact = async () => {
    try {
      const response = await fetch(`${config.API_BASE_URL}/log-business-impact/`, {
        method: "POST",
      });
      if (response.ok) {
        fetchExperiments(); // Refresh data
      }
    } catch (err) {
      console.error("Failed to log business impact:", err);
    }
  };

  useEffect(() => {
    fetchExperiments();
  }, []);

  const businessMetrics = [
    {
      title: "Sales Boost",
      value: "5-10%",
      description: "Low-ASP product sales increase",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200"
    },
    {
      title: "Onboarding Time",
      value: "20%",
      description: "Product onboarding reduction",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    },
    {
      title: "Inventory Savings",
      value: "10-15%",
      description: "Demand forecasting savings",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200"
    },
    {
      title: "Fraud Detection",
      value: "95%",
      description: "Anomaly detection accuracy",
      color: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200"
    }
  ];

  const modelPerformance = [
    {
      model: "Hybrid Recommender",
      algorithm: "SVD + Cosine",
      metrics: {
        "Precision@K": "85%",
        "Recall@K": "78%",
        "NDCG@K": "82%"
      }
    },
    {
      model: "EfficientNet Tagger",
      algorithm: "EfficientNet-B0",
      metrics: {
        "Top-1 Accuracy": "92%",
        "Top-3 Accuracy": "97%",
        "Inference Time": "45ms"
      }
    },
    {
      model: "Prophet Forecaster",
      algorithm: "Prophet",
      metrics: {
        "MAE": "12.5",
        "RMSE": "18.3",
        "Accuracy": "92%"
      }
    },
    {
      model: "Isolation Forest",
      algorithm: "Isolation Forest",
      metrics: {
        "Detection Rate": "95%",
        "False Positive": "3%",
        "Precision": "92%"
      }
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
          MLflow Experiment Tracking
        </h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Model performance, business impact, and experiment history
        </p>
      </motion.div>

      {/* Business Impact Metrics */}
      <Card title="Business Impact Metrics" className="lg:col-span-2">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {businessMetrics.map((metric, index) => (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-lg border ${metric.bgColor} ${metric.borderColor}`}
            >
              <div className={`text-2xl font-bold ${metric.color}`}>
                {metric.value}
              </div>
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                {metric.title}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">
                {metric.description}
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-4 text-center">
          <button
            onClick={logBusinessImpact}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Log Business Impact
          </button>
        </div>
      </Card>

      {/* Model Performance */}
      <Card title="Model Performance Metrics" className="lg:col-span-2">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {modelPerformance.map((model, index) => (
            <motion.div
              key={model.model}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
            >
              <div className="font-semibold text-gray-900 dark:text-white mb-2">
                {model.model}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                Algorithm: {model.algorithm}
              </div>
              <div className="space-y-2">
                {Object.entries(model.metrics).map(([key, value]) => (
                  <div key={key} className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">{key}:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* MLflow Experiments */}
      <Card title="MLflow Experiment Summary" className="lg:col-span-2">
        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading experiments...</p>
          </div>
        ) : error ? (
          <div className="text-center py-8">
            <p className="text-red-600">{error}</p>
            <button
              onClick={fetchExperiments}
              className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Retry
            </button>
          </div>
        ) : experiments ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <div className="text-2xl font-bold text-blue-600">
                  {experiments.total_experiments || 0}
                </div>
                <div className="text-sm text-blue-800 dark:text-blue-200">Total Experiments</div>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <div className="text-2xl font-bold text-green-600">
                  {experiments.models_tracked?.length || 0}
                </div>
                <div className="text-sm text-green-800 dark:text-green-200">Models Tracked</div>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                <div className="text-2xl font-bold text-purple-600">
                  {experiments.last_updated ? "✓" : "✗"}
                </div>
                <div className="text-sm text-purple-800 dark:text-purple-200">Last Updated</div>
              </div>
            </div>
            
            {experiments.models_tracked && (
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">Tracked Models:</h4>
                <div className="flex flex-wrap gap-2">
                  {experiments.models_tracked.map((model, index) => (
                    <span
                      key={model}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                    >
                      {model}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-600">
            No experiments logged yet. Use the AI features to start tracking!
          </div>
        )}
        
        <div className="mt-4 text-center">
          <button
            onClick={fetchExperiments}
            className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
          >
            Refresh Experiments
          </button>
        </div>
      </Card>
    </div>
  );
}
