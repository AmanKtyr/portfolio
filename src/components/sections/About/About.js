import React from 'react';
import { FaCode, FaLaptopCode, FaDownload, FaBrain, FaShieldAlt } from 'react-icons/fa';
import {
  AboutContainer,
  AboutContent,
  MainLayout,
  VisualSection,
  AboutImageContainer,
  AboutImage,
  TextSection,
  HeaderArea,
  BioText,
  InfoGrid,
  InfoItem,
  SkillsSection,
  SkillBox,
  ActionArea,
  ResumeBtn,
  AvailabilityIndicator
} from './AboutStyles';
import SectionHeading from '../../ui/SectionHeading/SectionHeading';
import aboutImg from '../../../assets/aman-about.png';
import resumePdf from '../../../assets/Aman_Katiyar_Resume.pdf';
import { useTranslation } from 'react-i18next';

const About = () => {
  const { t } = useTranslation();

  return (
    <AboutContainer id="about">
      <div className="container">
        <SectionHeading
          number="01"
          title="ABOUT"
          accent="ME"
          subtitle={t('about.aboutMeText')}
        />

        <AboutContent>
          <MainLayout>
            <VisualSection>
              <AboutImageContainer>
                <AboutImage>
                  <img src={aboutImg} alt="Aman Katiyar - Full-Stack Software Engineer and AI Developer" width="500" height="500" loading="lazy" />
                  <div className="scan-line"></div>
                </AboutImage>
              </AboutImageContainer>
            </VisualSection>

            <TextSection>
              <HeaderArea>
                <span className="pre-title">Profile Overview</span>
                <h3>{t('about.aboutMeHeader')}</h3>
              </HeaderArea>

              <BioText>
                I specialize in building production web applications, scalable REST APIs, and AI-powered automation using Python, Django, React, and Next.js—taking projects cleanly from architecture to deployment.
              </BioText>

              <InfoGrid>
                <InfoItem>
                  <span className="label">{t('about.name')}</span>
                  <span className="value">Aman Katiyar</span>
                </InfoItem>
                <InfoItem>
                  <span className="label">Email</span>
                  <span className="value">amankatiyar.tech01@gmail.com</span>
                </InfoItem>
                <InfoItem>
                  <span className="label">Location</span>
                  <span className="value">Lucknow, UP, India</span>
                </InfoItem>
                <InfoItem>
                  <span className="label">Role</span>
                  <span className="value">Full-Stack & AI Engineer</span>
                </InfoItem>
              </InfoGrid>
            </TextSection>
          </MainLayout>

          <SkillsSection>
            <SkillBox>
              <div className="icon-row"><FaCode /></div>
              <h4>{t('about.skillItems.webDev')}</h4>
              <span>React, Next.js &amp; TypeScript</span>
            </SkillBox>
            <SkillBox>
              <div className="icon-row"><FaLaptopCode /></div>
              <h4>{t('about.skillItems.crmDev')}</h4>
              <span>Python, Django &amp; PostgreSQL</span>
            </SkillBox>
            <SkillBox>
              <div className="icon-row"><FaBrain /></div>
              <h4>{t('about.skillItems.genAI')}</h4>
              <span>OpenAI, Claude &amp; MCP</span>
            </SkillBox>
            <SkillBox>
              <div className="icon-row"><FaShieldAlt /></div>
              <h4>{t('about.skillItems.security')}</h4>
              <span>JWT, OAuth 2.0 &amp; Docker</span>
            </SkillBox>
          </SkillsSection>

          <ActionArea>
            <ResumeBtn href={resumePdf} download="Aman_Katiyar_Resume.pdf">
              <FaDownload /> {t('about.downloadCV')}
            </ResumeBtn>
            <AvailabilityIndicator>
              <div className="dot"></div>
              {t('about.available')}
            </AvailabilityIndicator>
          </ActionArea>
        </AboutContent>
      </div>
    </AboutContainer>
  );
};

export default About;
