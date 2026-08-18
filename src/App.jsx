import MeshBackground from "./components/MeshBackground.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Stats from "./components/Stats.jsx";
import WhatWeDo from "./components/WhatWeDo.jsx";
import Surfaces from "./components/Surfaces.jsx";
import Halls from "./components/Halls.jsx";
import Doctrine from "./components/Doctrine.jsx";
import NewSystem from "./components/NewSystem.jsx";
import Features from "./components/Features.jsx";
import RaiseYourCastle from "./components/RaiseYourCastle.jsx";
import Faq from "./components/Faq.jsx";
import OpenSource from "./components/OpenSource.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <MeshBackground />
      <Nav />
      <main>
        <Hero />
        <Stats />
        <WhatWeDo />
        <Surfaces />
        <Halls />
        <Doctrine />
        <NewSystem />
        <Features />
        <RaiseYourCastle />
        <Faq />
        <OpenSource />
      </main>
      <Footer />
    </>
  );
}
