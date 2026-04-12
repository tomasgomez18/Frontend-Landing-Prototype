import React, { useState, Suspense, lazy } from "react";
import { Hero } from "../hero/Hero";
import { Projects } from "../proyects/Projects";

// Carga diferida (Lazy Loading) para los componentes que no se ven inicialmente
const Gallery = lazy(() =>
  import("../gallery/Gallery").then((module) => ({ default: module.Gallery })),
);
const Contact = lazy(() =>
  import("../contact/Contact").then((module) => ({ default: module.Contact })),
);
const Footer = lazy(() =>
  import("../hero/Footer").then((module) => ({ default: module.Footer })),
);

export const Home = ({ isViewingProject, setIsViewingProject }) => {
  return (
    <>
      {!isViewingProject && (
        <div id="inicio">
          <Hero />
        </div>
      )}
      <div id="proyecto">
        <Projects onProjectView={setIsViewingProject} />
      </div>
      {/* <div id="amenidades">
        <Amenities />
      </div> */}
      {!isViewingProject && (
        <div
          id="galeria"
          style={{ marginTop: "-80px", position: "relative", zIndex: 2 }}
        >
          <Suspense
            fallback={
              <div
                style={{ minHeight: "50vh", backgroundColor: "#faf9f6" }}
              ></div>
            }
          >
            <Gallery />
          </Suspense>
        </div>
      )}
      <div id="contacto">
        <Suspense
          fallback={
            <div
              style={{ minHeight: "50vh", backgroundColor: "#0f172a" }}
            ></div>
          }
        >
          <Contact />
        </Suspense>
      </div>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
};
