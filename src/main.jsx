import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import summonLumi from "./lumi.js";
import "./index.css";

summonLumi();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
