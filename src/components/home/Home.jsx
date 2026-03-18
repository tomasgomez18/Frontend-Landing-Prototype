import React from 'react'
import "./Home.css";
import Hero from '../hero/Hero';
import Projects from '../proyects/Projects';
import Location from '../location/Location';
import Plans from '../plans/Plans';
import { Amenities } from '../amenities/Amenities';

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
        <div id="amenidades">
        <Amenities />
      </div>
      </div>
      <div id="planos">
        <Plans />
      </div>
    </>
  )
}
