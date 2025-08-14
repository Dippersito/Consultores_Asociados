import React from 'react';
import HeroSection from '../components/home/HeroSection/HeroSection';
import ServicesHighlight from '../components/home/ServicesHighlight/ServicesHighlight';
import FeatureSection from '../components/home/FeatureSection/FeatureSection';
import CallToAction from '../components/home/CallToAction/CallToAction';


const HomePage = () => {
  return (
    <>
      <HeroSection />
      <ServicesHighlight />
      <FeatureSection />
      <CallToAction />
    </>
  );
};

export default HomePage;