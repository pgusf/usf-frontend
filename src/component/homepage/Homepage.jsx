// src/component/homepage/Homepage.jsx
import React from 'react';
import Header from '../header/Header';
import Section1 from '../sections/Section1';
import HeroSection from '../sections/HeroSection';
import Section2 from '../sections/Section2';
import Section4 from '../sections/Section4';
import Section5 from '../sections/Section5';

const Homepage = () => {
  return (
    <div className="homepage-wrapper">
      <Header />
      <main>
        <HeroSection />
        <Section1 />
        <Section2 />
        <Section4 />
        <Section5 />
      </main>
    </div>
  );
};

export default Homepage;
