import React from 'react'
import { Hero } from '../hero/Hero';
import { Projects } from '../proyects/Projects';
import { Location } from '../location/Location';
import { Plans } from '../plans/Plans';
import { Amenities } from '../amenities/Amenities';
import { Gallery } from '../gallery/Gallery';
import { Contact } from '../contact/Contact';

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
      <div id="galeria">
        <Gallery />
      </div>
      <div id="contacto">
        <Contact />
      </div>
    </>
  )
}
