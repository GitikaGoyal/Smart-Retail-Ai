import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Hero3D from "./Hero3D";
import KpiHeader from "./KpiHeader";
import Card from "./ui/Card";
import Recommender from "./Recommender";
import Tagger from "./Tagger";
import Forecast from "./Forecast";
import Fraud from "./Fraud";
import Ctr from "./Ctr";
import MLflowDashboard from "./MLflowDashboard";

export default function Dashboard({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen">
      <Navbar user={user} onLogout={handleLogout} />
      <div className="p-6 space-y-6">
        <div className="lg:col-span-2">
          <Hero3D />
        </div>
        <div className="lg:col-span-2">
          <KpiHeader />
        </div>
        
        {/* AI Tools Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card title="Get Recommendations">
            <Recommender />
          </Card>
          <Card title="Image Tagger">
            <Tagger />
          </Card>
          <Card title="Demand Forecast">
            <Forecast />
          </Card>
          <Card title="Fraud Detection">
            <Fraud />
          </Card>
          <Card title="CTR Prediction" className="lg:col-span-2">
            <Ctr />
          </Card>
        </div>
        
        {/* MLflow Experiment Tracking */}
        <MLflowDashboard />
      </div>
    </div>
  );
}
