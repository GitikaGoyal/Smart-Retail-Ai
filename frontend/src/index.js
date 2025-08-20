import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import ToastProvider from "./components/ui/ToastProvider.jsx";

const container = document.getElementById("root");
const root = createRoot(container);
root.render(
  <ToastProvider>
    <App />
  </ToastProvider>
);


