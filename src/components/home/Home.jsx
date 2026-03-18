import React from 'react'
import "./Home.css";
import Hero from '../hero/Hero';
import Projects from '../proyects/Projects';
import Location from '../location/Location';

export const Home = () => {
  return (
    <>
      <div id="inicio">
        <Hero />
      </div>
      <div id="proyecto">
        <Projects />
      </div>
      <div id="ubicacion">
        <Location />
      </div>
    </>
  )
}
