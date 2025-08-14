import React from 'react';
import AboutHero from '../components/nosotros/AboutHero/AboutHero';
import AboutContent from '../components/nosotros/AboutContent/AboutContent';
import MissionVisionValues from '../components/nosotros/MissionVisionValues/MissionVisionValues';
import TeamSection from '../components/nosotros/TeamSection/TeamSection';
import CallToAction from '../components/home/CallToAction/CallToAction'; // Reutilizamos el CTA del homepage

const NosotrosPage = () => {
  return (
    <>
      <AboutHero />
      <AboutContent />
      <MissionVisionValues />
      <TeamSection />
      <CallToAction />
    </>
  );
};

export default NosotrosPage;