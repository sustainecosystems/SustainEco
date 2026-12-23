import React from 'react';
import AboutUsSection from '../components/AboutUsSection';
import WelcomeSection from '../components/WelcomeSection';
import AboutPillars from '../components/AboutPillars';
import MissionValuesSection from '../components/MissionValuesSection';
import AdvisoryBoard from '../components/AdvisoryBoard';

const About = () => {
  return (
    <div className="pt-20">
      <AboutUsSection />
      <AboutPillars />
      <WelcomeSection />
      <MissionValuesSection />
      <AdvisoryBoard />
    </div>
  );
};

export default About;
