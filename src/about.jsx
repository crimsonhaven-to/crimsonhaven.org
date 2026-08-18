import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import MeshBackground from "./components/MeshBackground.jsx";
import Nav from "./components/Nav.jsx";
import Court from "./components/Court.jsx";
import Footer from "./components/Footer.jsx";
import summonLumi from "./lumi.js";
import "./index.css";

summonLumi();

function AboutApp() {
  return (
    <>
      <MeshBackground />
      <Nav />
      <main>
        <Court />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AboutApp />
  </StrictMode>
);
