import React from 'react';
import Meta from '../../components/common/Meta/Meta';
import Header from '../../components/layout/Header/Header';
import Hero from '../../components/sections/Hero/Hero';
import About from '../../components/sections/About/About';
import TechStack from '../../components/sections/TechStack/TechStack';
import Projects from '../../components/sections/Projects/Projects';
import Services from '../../components/sections/Services/Services';
import Testimonials from '../../components/sections/Testimonials/Testimonials';
import Contact from '../../components/sections/Contact/Contact';
import Footer from '../../components/layout/Footer/Footer';

const Home = () => {
  return (
    <>
      <Meta 
        title="Home" 
        description="Aman Katiyar (Aman Ktyr) — Full-Stack Software Engineer & AI Developer specializing in Python, Django, React, Next.js, SaaS platforms, and AI automation. Available for hire." 
        keywords="Aman Katiyar, Aman Ktyr, amanktyr, Full-Stack Software Engineer, AI Developer, Python Django Developer, React Next.js Developer, Hire Software Engineer, Freelance Web Developer Lucknow, India"
        url="https://aman.ktyr.in/"
      />

      <Header />
      <Hero />

      <About />
      <TechStack />
      <Projects />
      <Services />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;

