import React from 'react';
import HeroSection from '../components/HeroSection';
import WelcomeSection from '../components/WelcomeSection';
import MissionValuesSection from '../components/MissionValuesSection';
import ServicesGlance from '../components/ServicesGlance';
import ProjectsSlider from '../components/ProjectsSlider';
import ImpactMatrixSection from '../components/ImpactMatrixSection';
import AdvantageSection from '../components/AdvantageSection';
import ImpactStoriesSection from '../components/ImpactStoriesSection';
import ClientsPartnersSection from '../components/ClientsPartnersSection';
import ContactSection from '../components/ContactSection';

const Home = () => {
  return (
    <>
      <HeroSection />

      <WelcomeSection />

      <MissionValuesSection />

      <ServicesGlance />

      <ProjectsSlider />

      <ImpactMatrixSection />

      <AdvantageSection />

      <ImpactStoriesSection />

      <ClientsPartnersSection />

      <ContactSection />
    </>
  );
};

export default Home;
