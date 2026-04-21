import React, { Suspense, lazy } from "react";
import { Hero } from "../hero/Hero";
import { Projects } from "../proyects/Projects";
import { WelcomeScreen } from "../welcomeScreen/WelcomeScreen";

const About = lazy(() =>
  import("../about/About").then((module) => ({ default: module.About })),
);
const Showcase = lazy(() =>
  import("../showcase/Showcase").then((module) => ({ default: module.Showcase })),
);
const Gallery = lazy(() =>
  import("../gallery/Gallery").then((module) => ({ default: module.Gallery })),
);
const Contact = lazy(() =>
  import("../contact/Contact").then((module) => ({ default: module.Contact })),
);
const Footer = lazy(() =>
  import("../hero/Footer").then((module) => ({ default: module.Footer })),
);

const Fallback = ({ color = "#faf9f6" }) => (
  <div style={{ minHeight: "50vh", backgroundColor: color }} />
);

export const Home = ({ isViewingProject, setIsViewingProject }) => {
  return (
    <>
      <WelcomeScreen />
      {!isViewingProject && (
        <div id="inicio">
          <Hero />
        </div>
      )}
      <div id="proyecto">
        <Projects
          isViewingProject={isViewingProject}
          onProjectView={setIsViewingProject}
        />
      </div>
      {!isViewingProject && (
        <div id="galeria" style={{ marginTop: "-80px", position: "relative", zIndex: 2 }}>
          <Suspense fallback={<Fallback />}>
            <Gallery />
          </Suspense>
        </div>
      )}
      {!isViewingProject && (
        <div id="nosotros">
          <Suspense fallback={<Fallback />}>
            <About />
          </Suspense>
        </div>
      )}
      {!isViewingProject && (
        <Suspense fallback={<Fallback color="#0f172a" />}>
          <Showcase />
        </Suspense>
      )}
      <div id="contacto">
        <Suspense fallback={<Fallback color="#0f172a" />}>
          <Contact />
        </Suspense>
      </div>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
};
