import React from 'react'
import "./Home.css";
import Hero from '../hero/Hero';
import Projects from '../proyects/Projects';

export const Home = () => {
  return (
    <>
      <div id="inicio">
        <Hero />
      </div>
      <Projects />
    </>
  )
}
