import React from 'react';
import Hero from '../components/home/Hero';
import About from '../components/home/About';
import Schedule from '../components/home/Schedule';
import Events from '../components/home/Events';
import Services from '../components/home/Services';
import Contact from '../components/home/Contact';
import Accommodations from '../components/home/Accommodations';
import CallToAction from '../components/home/CallToAction';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <About />
      <Schedule />
      <Events />
      <Services />
      <Accommodations />
      <CallToAction />
      <Contact />
    </>
  );
};

export default Home;