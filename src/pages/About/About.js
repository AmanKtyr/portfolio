import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FaCode, FaLaptopCode, FaDownload, FaBrain, FaShieldAlt, FaBriefcase, FaUserGraduate, FaAward, FaLock, FaRocket, FaFingerprint } from 'react-icons/fa';
import Header from '../../components/layout/Header/Header';
import Footer from '../../components/layout/Footer/Footer';
import Meta from '../../components/common/Meta/Meta';
import { 
  AboutPageContainer, 
  AboutBanner, 
  AboutBannerContent, 
  PillarsSection,
  PillarCard,
  BlueprintSection,
  BlueprintGrid,
  BlueprintNode,
  BlueprintVisual,
  ProfileSpec,
  ParameterCard,
  OperativeCard,
  NarrativeBio,
  StatsDashboard,
  DashboardItem,
  MasterActionArea,
  AboutTimeline, 
  TimelineItem, 
  TimelineContent, 
  TimelineDot, 
  WatermarkText, 
  TechBadge, 
  VisualEngine, 
  RotatingRing, 
  VisualNode, 
  GridCoordinates 
} from './AboutStyles';
import aboutImg from '../../assets/aman-about.png';
import resumePdf from '../../assets/Aman_Katiyar_Resume.pdf';
import SectionHeading from '../../components/ui/SectionHeading/SectionHeading';
import { ResumeBtn, AvailabilityIndicator } from '../../components/sections/About/AboutStyles';

const AboutPage = () => {
  const { t } = useTranslation();

  const parameters = [
    { label: 'Full Name', value: 'Aman Katiyar' },
    { label: 'Email', value: 'amankatiyar.tech01@gmail.com' },
    { label: 'Location', value: 'Lucknow, UP, India' },
    { label: 'Role', value: 'Full-Stack & AI Engineer' },
  ];

  const operatives = [
    { label: 'Full-Stack Web Apps', icon: <FaCode /> },
    { label: 'SaaS & Enterprise Systems', icon: <FaLaptopCode /> },
    { label: 'AI Agents & LLM APIs', icon: <FaBrain /> },
    { label: 'API & Cloud Security', icon: <FaShieldAlt /> },
  ];

  const stats = [
    { value: '3+', label: 'Years Experience' },
    { value: '35+', label: 'Projects Delivered' },
    { value: '20+', label: 'Clients & Partners' },
    { value: '10+', label: 'Tech Certifications' },
  ];

  return (
    <>
      <Meta 
        title="About & Experience" 
        description="Learn about Aman Katiyar (Aman Ktyr), a Full-Stack Software Engineer and AI Developer with 3+ years of experience in Python, Django, React, Next.js, and production SaaS systems." 
        keywords="About Aman Katiyar, Aman Ktyr resume, Full-Stack Software Engineer Lucknow, Python Django Developer experience, AI Engineer India, B.Tech CSE"
        url="https://aman.ktyr.in/about"
      />

      {/* AboutPage JSON-LD Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "name": "About Aman Katiyar (Aman Ktyr)",
          "description": "Experience, technical background, and engineering career of Full-Stack Software Engineer & AI Developer Aman Katiyar.",
          "url": "https://aman.ktyr.in/about",
          "mainEntity": {
            "@type": "Person",
            "name": "Aman Katiyar",
            "alternateName": "Aman Ktyr",
            "jobTitle": "Full-Stack Software Engineer & AI Developer",
            "url": "https://aman.ktyr.in"
          }
        })}
      </script>

      <Header />

      <AboutPageContainer>
        <AboutBanner>
          <WatermarkText>ARCHITECT</WatermarkText>
          <TechBadge style={{ top: '15%', right: '10%' }}>SYSTEM_STATUS: OPTIMIZED</TechBadge>
          <TechBadge style={{ bottom: '15%', left: '10%' }}>V_BLUEPRINT: 2.0.0</TechBadge>
          
          <GridCoordinates style={{ top: '10%', left: '5%' }}>
            <span>SEC_LVL: 04</span>
            <span>AUTH: GRANTED</span>
          </GridCoordinates>

          <div className="container">
            <AboutBannerContent>
              <div className="banner-text">
                <motion.h1
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  {t('about.title').split(' ').map((word, i) => (
                    <span key={i} data-text={word}>{word} </span>
                  ))}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.4 }}
                >
                  {t('about.subtitle')}
                </motion.p>
              </div>

              <VisualEngine>
                <RotatingRing size={350} duration={40} />
                <RotatingRing size={270} duration={25} reverse={true} color="rgba(var(--primary-rgb), 0.2)" />
                <RotatingRing size={190} duration={15} color="rgba(var(--primary-rgb), 0.3)" />

                <VisualNode style={{ transform: 'translate(110px, -110px)' }}>
                  <FaBrain />
                </VisualNode>
                <VisualNode style={{ transform: 'translate(-110px, 110px)' }}>
                  <FaShieldAlt />
                </VisualNode>
                <VisualNode style={{ transform: 'translate(110px, 110px)' }}>
                  <FaLaptopCode />
                </VisualNode>
                <VisualNode style={{ transform: 'translate(-110px, -110px)' }}>
                  <FaCode />
                </VisualNode>
              </VisualEngine>
            </AboutBannerContent>
          </div>
        </AboutBanner>

        <div className="container">
          <BlueprintSection>
            <NarrativeBio>
              <SectionHeading 
                number="05"
                title="Full-Stack Software Engineer &"
                accent="AI Developer"
              />
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
              >
                I am a Full-Stack Software Engineer and AI Developer with 3+ years of hands-on experience building production web applications, SaaS platforms, and RESTful APIs using Python, Django, Next.js, React, and PostgreSQL. I focus on writing clean, maintainable code and shipping reliable software that solves real business problems.
              </motion.p>
            </NarrativeBio>

            <BlueprintGrid>
              <BlueprintNode>
                {parameters.map((p, i) => (
                  <ParameterCard key={i} side="left">
                    <span className="label">{p.label}</span>
                    <span className="value">{p.value}</span>
                  </ParameterCard>
                ))}
              </BlueprintNode>

              <BlueprintVisual>
                <ProfileSpec>
                  <img src={aboutImg} alt="Aman Katiyar Blueprint" width="400" height="400" loading="lazy" />
                  <div className="corner-tag">U_IDENT: AMAN_K</div>
                </ProfileSpec>
              </BlueprintVisual>

              <BlueprintNode>
                {operatives.map((o, i) => (
                  <OperativeCard key={i}>
                    <div className="icon">{o.icon}</div>
                    <div className="details">
                      <h4>{o.label}</h4>
                    </div>
                  </OperativeCard>
                ))}
              </BlueprintNode>
            </BlueprintGrid>

            <StatsDashboard>
              {stats.map((s, i) => (
                <DashboardItem key={i}>
                  <h3>{s.value}</h3>
                  <p>{s.label}</p>
                </DashboardItem>
              ))}
            </StatsDashboard>

            <MasterActionArea>
              <ResumeBtn href={resumePdf} download="Aman_Katiyar_Resume.pdf">
                <FaDownload /> {t('about.downloadCV')}
              </ResumeBtn>
              <AvailabilityIndicator>
                <div className="dot"></div>
                {t('about.available')}
              </AvailabilityIndicator>
            </MasterActionArea>
          </BlueprintSection>

          <PillarsSection>
            <SectionHeading 
              number="06"
              title="ENGINEERING"
              accent="PRINCIPLES"
              subtitle="Core standards I follow on every production codebase."
            />

            <div className="pillars-grid">
              <PillarCard>
                <div className="pillar-header">
                  <FaRocket className="icon" />
                  <span className="tag">01 / SCALE</span>
                </div>
                <h4>Scalable Architecture</h4>
                <p>Designing modular backends, indexed databases, and clean API contracts that handle growing traffic and feature complexity without painful rewrites.</p>
              </PillarCard>

              <PillarCard>
                <div className="pillar-header">
                  <FaLock className="icon" />
                  <span className="tag">02 / SECURITY</span>
                </div>
                <h4>Security by Design</h4>
                <p>Implementing strict input validation, role-based access control, JWT/OAuth 2.0 authentication, and OWASP security practices from day one.</p>
              </PillarCard>

              <PillarCard>
                <div className="pillar-header">
                  <FaFingerprint className="icon" />
                  <span className="tag">03 / USABILITY</span>
                </div>
                <h4>Performance &amp; UX</h4>
                <p>Building fast, responsive, and accessible interfaces tuned for Core Web Vitals so users and search engines get an instant experience.</p>
              </PillarCard>

              <PillarCard>
                <div className="pillar-header">
                  <FaBrain className="icon" />
                  <span className="tag">04 / AI</span>
                </div>
                <h4>Practical AI Automation</h4>
                <p>Integrating LLMs, Vision AI, and agentic workflows where they deliver measurable time savings and real product value—never hype for its own sake.</p>
              </PillarCard>
            </div>
          </PillarsSection>

          <SectionHeading 
            number="7"
            title="PROFESSIONAL"
            accent="JOURNEY"
            subtitle={t('about.journey.subtitle')}
          />

          <AboutTimeline>
            {[
              { role: 'currentRole', icon: <FaBriefcase /> },
              { role: 'previousRole', icon: <FaBriefcase /> },
              { role: 'degree', icon: <FaUserGraduate /> },
              { role: 'apprenticeship', icon: <FaBriefcase /> },
              { role: 'training', icon: <FaAward /> },
              { role: 'diploma', icon: <FaUserGraduate /> },
              { role: 'school', icon: <FaUserGraduate /> }
            ].map((item, index) => (
              <TimelineItem key={index} index={index}>
                <TimelineDot>{item.icon}</TimelineDot>
                <TimelineContent>
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    viewport={{ once: true }}
                  >
                    <span className="date">{t(`about.journey.${item.role}.date`)}</span>
                    <h3>{t(`about.journey.${item.role}.title`)}</h3>
                    <p>{t(`about.journey.${item.role}.company`)}</p>
                    <p>{t(`about.journey.${item.role}.desc`)}</p>
                  </motion.div>
                </TimelineContent>
              </TimelineItem>
            ))}
          </AboutTimeline>
        </div>
      </AboutPageContainer>

      <Footer />
    </>
  );
};

export default AboutPage;