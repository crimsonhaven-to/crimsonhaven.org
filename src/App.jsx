import MeshBackground from "./components/MeshBackground.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import WhatWeDo from "./components/WhatWeDo.jsx";
import Halls from "./components/Halls.jsx";
import Doctrine from "./components/Doctrine.jsx";
import OpenSource from "./components/OpenSource.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <MeshBackground />
      <Nav />
      <main>
        <Hero />
        <WhatWeDo />
        <Halls />
        <Doctrine />
        <OpenSource />
      </main>
      <Footer />
    </>
  );
}
