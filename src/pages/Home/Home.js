import React, { lazy, Suspense } from 'react';
import Meta from '../../components/common/Meta/Meta';
import Header from '../../components/layout/Header/Header';
import Hero from '../../components/sections/Hero/Hero';

const About = lazy(() => import('../../components/sections/About/About'));
const TechStack = lazy(() => import('../../components/sections/TechStack/TechStack'));
const Projects = lazy(() => import('../../components/sections/Projects/Projects'));
const Services = lazy(() => import('../../components/sections/Services/Services'));
const Testimonials = lazy(() => import('../../components/sections/Testimonials/Testimonials'));
const Contact = lazy(() => import('../../components/sections/Contact/Contact'));
const Footer = lazy(() => import('../../components/layout/Footer/Footer'));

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

      <Suspense fallback={null}>
        <About />
        <TechStack />
        <Projects />
        <Services />
        <Testimonials />
        <Contact />
        <Footer />
      </Suspense>
    </>
  );
};

export default Home;
