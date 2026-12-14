import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaCheckCircle,
  FaMapMarkerAlt,
  FaRocket,
  FaLaptopCode,
  FaWordpress,
  FaBullhorn,
  FaRobot,
  FaCogs,
  FaShoppingCart,
  FaTachometerAlt,
  FaSearchLocation,
  FaChevronDown,
  FaExternalLinkAlt
} from 'react-icons/fa';
import Header from '../../components/layout/Header/Header';
import Footer from '../../components/layout/Footer/Footer';
import { locationPagesData, cityLinksList } from '../../data/locationPagesData';
import {
  PageContainer,
  HeroSection,
  LocationBadge,
  HeroTitle,
  HeroSubtitle,
  HeroActions,
  PrimaryButton,
  SecondaryButton,
  WhatsAppPill,
  QuickStatsGrid,
  StatCard,
  AEOAnswerCard,
  SectionWrapper,
  SectionHeader,
  ServicesGrid,
  ServiceCard,
  ComparisonTableWrapper,
  ComparisonTable,
  LocalitiesGrid,
  LocalityCard,
  ProjectsGrid,
  ProjectItemCard,
  WorkflowGrid,
  WorkflowStep,
  PricingGrid,
  PricingCard,
  FAQList,
  FAQItem,
  FAQQuestion,
  FAQAnswer,
  FinalCTAContainer,
  QuickInquiryCard
} from '../FreelanceLucknow/FreelanceLucknowStyles';

const FreelanceLocation = ({ cityKey }) => {
  const data = locationPagesData[cityKey] || locationPagesData.noida;
  const canonicalUrl = `https://aman.ktyr.in/${data.slug}`;

  const [openFaq, setOpenFaq] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: `Full-Stack Web & AI Development (${data.city})`,
    message: ''
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpenFaq(0);
    setFormData((prev) => ({
      ...prev,
      service: `Full-Stack Web & AI Development (${data.city})`
    }));
  }, [cityKey, data.city]);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? -1 : idx);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const { name, email, phone, service, message } = formData;
    const text = encodeURIComponent(
      `*FREELANCE PROJECT INQUIRY (${data.city.toUpperCase()})*\n\n` +
      `*Name:* ${name}\n` +
      `*Email:* ${email}\n` +
      `*Phone:* ${phone}\n` +
      `*Service:* ${service}\n` +
      `*Details:* ${message}`
    );
    window.open(`https://wa.me/916387343245?text=${text}`, '_blank');
  };

  const professionalServiceSchema = {
    '@context': 'https://schema.org',
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': `${canonicalUrl}#service`,
    name: `Aman Katiyar - Freelance Web Developer & AI Engineer in ${data.city}`,
    alternateName: `Aman Ktyr IT & Web Solutions ${data.city}`,
    description: data.metaDescription,
    url: canonicalUrl,
    telephone: '+91-6387343245',
    email: 'amankatiyar.tech01@gmail.com',
    priceRange: '₹14,999 - ₹1,50,000',
    currenciesAccepted: 'INR, USD, EUR',
    paymentAccepted: 'UPI, Bank Transfer, Razorpay, Stripe, PayPal',
    address: {
      '@type': 'PostalAddress',
      streetAddress: data.streetAddress,
      addressLocality: data.city,
      addressRegion: data.region,
      postalCode: data.postalCode,
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: data.lat,
      longitude: data.lng
    },
    areaServed: [
      { '@type': 'City', name: data.city },
      { '@type': 'AdministrativeArea', name: data.region },
      { '@type': 'Country', name: 'India' }
    ],
    sameAs: [
      'https://github.com/AmanKtyr',
      'https://www.linkedin.com/in/amanktyr',
      'https://twitter.com/AmanKtyr'
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `Web Development & AI Services in ${data.city}`,
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: `Custom Web & SaaS Development (${data.city})`,
            description: 'React, Next.js, Python, and Django web applications and SaaS MVPs.'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: `AI Chatbots & Automation (${data.city})`,
            description: 'Custom OpenAI/Claude assistants, WhatsApp automation, and workflow pipelines.'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: `WordPress, E-Commerce & Technical SEO (${data.city})`,
            description: 'Fast WordPress/WooCommerce stores, Google My Business, and Core Web Vitals optimization.'
          }
        }
      ]
    }
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a
      }
    }))
  };

  const services = [
    {
      icon: <FaLaptopCode />,
      title: 'Full-Stack Web & Python Development',
      desc: 'Scalable web applications and REST APIs built with Python, Django, FastAPI, React, Next.js, and PostgreSQL.',
      tags: ['Python / Django', 'React.js', 'Next.js', 'PostgreSQL', 'FastAPI']
    },
    {
      icon: <FaRobot />,
      title: 'AI Systems, Chatbots & Automation',
      desc: 'Custom OpenAI/Claude assistants, RAG pipelines, multi-agent workflows, and 24/7 WhatsApp support bots.',
      tags: ['OpenAI / Claude', 'MCP Agents', 'WhatsApp API', 'Automation']
    },
    {
      icon: <FaShoppingCart />,
      title: 'E-Commerce & Online Stores',
      desc: 'Conversion-focused online stores with fast checkout, inventory dashboards, and Razorpay, Stripe, and UPI payments.',
      tags: ['E-Commerce', 'Razorpay & Stripe', 'UPI', 'Inventory']
    },
    {
      icon: <FaWordpress />,
      title: 'WordPress & CMS Development',
      desc: 'Clean, lightweight WordPress websites and WooCommerce stores engineered to load under two seconds.',
      tags: ['WordPress', 'WooCommerce', 'Custom Themes', 'Speed']
    },
    {
      icon: <FaSearchLocation />,
      title: 'Technical SEO, AEO & GMB Ranking',
      desc: `Rank higher on Google Search, Google Maps, and AI search engines (ChatGPT, Perplexity) for ${data.city} queries.`,
      tags: ['Local SEO', 'AEO (AI Search)', 'Google Maps', 'JSON-LD']
    },
    {
      icon: <FaBullhorn />,
      title: 'Landing Pages for Google & Meta Ads',
      desc: 'High-converting, fast-loading landing pages designed to maximize lead quality and reduce ad spend waste.',
      tags: ['Landing Pages', 'Lead Funnels', 'Conversion UI', 'Analytics']
    },
    {
      icon: <FaTachometerAlt />,
      title: 'Speed Optimization & Core Web Vitals',
      desc: 'Fix slow sites to achieve 90–95+ Google PageSpeed scores, zero layout shift (CLS), and fast LCP.',
      tags: ['95+ PageSpeed', 'Zero CLS', 'LCP Fix', 'Clean Code']
    },
    {
      icon: <FaCogs />,
      title: 'Cloud Deployment, Docker & Security',
      desc: 'Production Linux VPS setup, Docker containers, Nginx, SSL certificates, CI/CD, and ongoing maintenance.',
      tags: ['Docker & Linux', 'Nginx & SSL', 'CI/CD', 'Backups']
    }
  ];

  const projects = [
    {
      category: 'AI Systems & Frameworks',
      title: 'Tailor AI Coding Agent',
      desc: 'Open-source Spec-Driven Development framework and native MCP server published on NPM and Glama registry.',
      tech: ['TypeScript', 'Node.js', 'MCP', 'Multi-Agent'],
      link: 'https://github.com/AmanKtyr/Tailor'
    },
    {
      category: 'SaaS Platform',
      title: 'FitStack Gym Management SaaS',
      desc: 'Production multi-tenant SaaS with automated WhatsApp billing reminders, role-based access, and analytics.',
      tech: ['Python', 'Django', 'PostgreSQL', 'WhatsApp API'],
      link: 'http://fitstack.nextgenapplication.com/'
    },
    {
      category: 'Recruitment Portal',
      title: 'SimplyJob Job Portal',
      desc: 'Full-stack hiring portal with multi-facet search filters, recruiter dashboard, and Django REST API.',
      tech: ['Django REST', 'React.js', 'PostgreSQL', 'Tailwind'],
      link: 'https://simplyjob.in/'
    }
  ];

  return (
    <>
      <Helmet>
        <title>{data.metaTitle}</title>
        <meta name="title" content={data.metaTitle} />
        <meta name="description" content={data.metaDescription} />
        <meta name="keywords" content={data.keywords} />
        <meta name="author" content="Aman Katiyar (Aman Ktyr)" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <link rel="canonical" href={canonicalUrl} />

        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={data.metaTitle} />
        <meta property="og:description" content={data.metaDescription} />
        <meta property="og:image" content="https://aman.ktyr.in/og-image.png" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={data.metaTitle} />
        <meta name="twitter:description" content={data.metaDescription} />
        <meta name="twitter:image" content="https://aman.ktyr.in/og-image.png" />

        <script type="application/ld+json">
          {JSON.stringify(professionalServiceSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://aman.ktyr.in' },
              { '@type': 'ListItem', position: 2, name: `Freelance Web Developer in ${data.city}`, item: canonicalUrl }
            ]
          })}
        </script>
      </Helmet>

      <Header />

      <PageContainer>
        <HeroSection>
          <LocationBadge>
            <span className="dot" />
            <span>📍 {data.badgeText}</span>
          </LocationBadge>

          <HeroTitle>
            {data.heroTitlePrefix} <span className="highlight">{data.heroTitleHighlight}</span> {data.heroTitleSuffix}
          </HeroTitle>

          <HeroSubtitle>{data.heroSubtitle}</HeroSubtitle>

          <HeroActions>
            <WhatsAppPill
              href={`https://wa.me/916387343245?text=${encodeURIComponent(`Hi Aman, I'm looking for a freelance web/AI developer in ${data.city}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat on WhatsApp for ${data.city} project`}
            >
              <FaWhatsapp aria-hidden="true" />
              Chat on WhatsApp
            </WhatsAppPill>

            <PrimaryButton href="#inquiry">
              <FaRocket aria-hidden="true" />
              Get Free Project Quote
            </PrimaryButton>

            <SecondaryButton href="tel:+916387343245">
              <FaPhoneAlt aria-hidden="true" />
              +91 6387343245
            </SecondaryButton>
          </HeroActions>

          <QuickStatsGrid>
            <StatCard>
              <div className="stat-number">35+</div>
              <div className="stat-label">Projects Delivered</div>
            </StatCard>
            <StatCard>
              <div className="stat-number">3+ Yrs</div>
              <div className="stat-label">Full-Stack &amp; AI Experience</div>
            </StatCard>
            <StatCard>
              <div className="stat-number">95+</div>
              <div className="stat-label">Lighthouse &amp; Core Web Vitals</div>
            </StatCard>
            <StatCard>
              <div className="stat-number">100%</div>
              <div className="stat-label">Source Code &amp; IP Ownership</div>
            </StatCard>
          </QuickStatsGrid>
        </HeroSection>

        <div style={{ padding: '0 1rem' }}>
          <AEOAnswerCard>
            <span className="badge">{data.aeoBadge}</span>
            <h2>{data.aeoTitle}</h2>
            <p>{data.aeoParagraph1}</p>
            <p>{data.aeoParagraph2}</p>
            <ul>
              {data.aeoBullets.map((item, idx) => (
                <li key={idx}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>
          </AEOAnswerCard>
        </div>

        <SectionWrapper id="services">
          <SectionHeader>
            <span className="badge">Web, SaaS &amp; AI Services</span>
            <h2>Complete IT &amp; Development Services for {data.city}</h2>
            <p>
              Direct collaboration with a senior full-stack engineer—delivering clean code, fast turnaround, and measurable ROI.
            </p>
          </SectionHeader>

          <ServicesGrid>
            {services.map((item, idx) => (
              <ServiceCard key={idx}>
                <div className="icon-wrap">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="service-tags">
                  {item.tags.map((tag, tIdx) => (
                    <span key={tIdx}>{tag}</span>
                  ))}
                </div>
              </ServiceCard>
            ))}
          </ServicesGrid>
        </SectionWrapper>

        <SectionWrapper id="comparison">
          <SectionHeader>
            <span className="badge">Direct Engineer vs Agencies</span>
            <h2>Why Hire Aman Katiyar Over Traditional {data.city} Agencies</h2>
            <p>Faster delivery, direct technical communication, and zero agency markups.</p>
          </SectionHeader>

          <ComparisonTableWrapper>
            <ComparisonTable>
              <thead>
                <tr>
                  <th>Comparison Factor</th>
                  <th className="highlight-col">Aman Katiyar (Senior Freelancer)</th>
                  <th>Traditional Agencies</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="feature-name">Communication</td>
                  <td className="freelancer-val">Direct with the engineer writing your code</td>
                  <td className="agency-val">Account managers &amp; slow ticket relays</td>
                </tr>
                <tr>
                  <td className="feature-name">Tech Stack</td>
                  <td className="freelancer-val">Python, Django, React, Next.js &amp; lightweight WordPress</td>
                  <td className="agency-val">Heavy templates with plugin bloat</td>
                </tr>
                <tr>
                  <td className="feature-name">SEO &amp; AI Search</td>
                  <td className="freelancer-val">Built-in Technical SEO, Schema, AEO &amp; 95+ speed</td>
                  <td className="agency-val">Charged as separate expensive retainers</td>
                </tr>
                <tr>
                  <td className="feature-name">Delivery Speed</td>
                  <td className="freelancer-val">1–3 weeks for sites; 4–8 weeks for SaaS MVPs</td>
                  <td className="agency-val">2–3+ months with handoff delays</td>
                </tr>
                <tr>
                  <td className="feature-name">Code &amp; IP Ownership</td>
                  <td className="freelancer-val">100% full GitHub repo, hosting &amp; IP ownership</td>
                  <td className="agency-val">Often locked into proprietary hosting</td>
                </tr>
              </tbody>
            </ComparisonTable>
          </ComparisonTableWrapper>
        </SectionWrapper>

        <SectionWrapper id="localities">
          <SectionHeader>
            <span className="badge">{data.city} Coverage</span>
            <h2>{data.localitiesTitle}</h2>
            <p>{data.localitiesSubtitle}</p>
          </SectionHeader>

          <LocalitiesGrid>
            {data.localities.map((loc, idx) => (
              <LocalityCard key={idx}>
                <div className="area-name">
                  <FaMapMarkerAlt />
                  {loc.name}
                </div>
                <div className="area-desc">{loc.desc}</div>
              </LocalityCard>
            ))}
          </LocalitiesGrid>
        </SectionWrapper>

        <SectionWrapper id="projects">
          <SectionHeader>
            <span className="badge">Production Proof</span>
            <h2>Featured Software, SaaS &amp; AI Projects</h2>
            <p>Live applications and open-source developer tools engineered by Aman Katiyar.</p>
          </SectionHeader>

          <ProjectsGrid>
            {projects.map((proj, idx) => (
              <ProjectItemCard key={idx}>
                <div className="card-body">
                  <span className="category">{proj.category}</span>
                  <h3>{proj.title}</h3>
                  <p>{proj.desc}</p>
                  <div className="tech-row">
                    {proj.tech.map((t, tIdx) => (
                      <span key={tIdx}>{t}</span>
                    ))}
                  </div>
                  <div className="links-row">
                    <a href={proj.link} target="_blank" rel="noopener noreferrer" aria-label={`View ${proj.title}`}>
                      View Project <FaExternalLinkAlt aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </ProjectItemCard>
            ))}
          </ProjectsGrid>
        </SectionWrapper>

        <SectionWrapper id="process">
          <SectionHeader>
            <span className="badge">4-Step Sprint Process</span>
            <h2>From Idea to Production Launch</h2>
            <p>Clear milestones, weekly staging demos, and zero surprises.</p>
          </SectionHeader>

          <WorkflowGrid>
            <WorkflowStep>
              <div className="step-num">01</div>
              <h4>Discovery &amp; Architecture</h4>
              <p>Align on business goals, tech stack, timeline, and fixed-milestone pricing.</p>
            </WorkflowStep>
            <WorkflowStep>
              <div className="step-num">02</div>
              <h4>UI/UX &amp; Prototype</h4>
              <p>Design responsive layouts and user flows for quick sign-off before coding.</p>
            </WorkflowStep>
            <WorkflowStep>
              <div className="step-num">03</div>
              <h4>Full-Stack Engineering</h4>
              <p>Build frontend, REST APIs, database schemas, and AI/payment integrations.</p>
            </WorkflowStep>
            <WorkflowStep>
              <div className="step-num">04</div>
              <h4>SEO, Launch &amp; Handover</h4>
              <p>Core Web Vitals audit, SSL, Google Search Console setup, and full code handover.</p>
            </WorkflowStep>
          </WorkflowGrid>
        </SectionWrapper>

        <SectionWrapper id="pricing">
          <SectionHeader>
            <span className="badge">Transparent Pricing</span>
            <h2>Milestone-Based Packages</h2>
            <p>Clear deliverables with 100% source code and asset ownership.</p>
          </SectionHeader>

          <PricingGrid>
            <PricingCard>
              <h3>Starter Business &amp; WordPress</h3>
              <p className="tier-desc">Ideal for local businesses, clinics, consultants, and service brands in {data.city}.</p>
              <div className="price-wrap">
                <span className="inr">₹19,999</span>
                <span className="usd">/ ~$249 USD</span>
              </div>
              <ul>
                <li><FaCheckCircle /> Custom 5-Page Website (WordPress or React)</li>
                <li><FaCheckCircle /> On-Page SEO &amp; JSON-LD Schema</li>
                <li><FaCheckCircle /> WhatsApp Direct Lead Integration</li>
                <li><FaCheckCircle /> Fast Core Web Vitals Setup</li>
                <li><FaCheckCircle /> 1 Month Post-Launch Support</li>
              </ul>
              <a href="#inquiry" className="pricing-cta">Get Started</a>
            </PricingCard>

            <PricingCard className="featured">
              <div className="popular-tag">Most Popular</div>
              <h3>Growth Web App &amp; E-Commerce</h3>
              <p className="tier-desc">Built for growing {data.city} brands, D2C stores, and custom portals.</p>
              <div className="price-wrap">
                <span className="inr">₹49,999</span>
                <span className="usd">/ ~$599 USD</span>
              </div>
              <ul>
                <li><FaCheckCircle /> Custom Next.js / React or Full-Stack Build</li>
                <li><FaCheckCircle /> Admin Dashboard &amp; CMS</li>
                <li><FaCheckCircle /> Razorpay, Stripe &amp; UPI Payments</li>
                <li><FaCheckCircle /> Technical SEO &amp; Google Maps (GMB)</li>
                <li><FaCheckCircle /> 3 Months Priority Support</li>
              </ul>
              <a href="#inquiry" className="pricing-cta">Request Quote</a>
            </PricingCard>

            <PricingCard>
              <h3>Custom SaaS &amp; AI Platform</h3>
              <p className="tier-desc">End-to-end engineering for funded startups and enterprise automation.</p>
              <div className="price-wrap">
                <span className="inr">₹89,999+</span>
                <span className="usd">/ Custom Quote</span>
              </div>
              <ul>
                <li><FaCheckCircle /> Python / Django + React / Next.js</li>
                <li><FaCheckCircle /> Custom AI Chatbots &amp; Workflow Automation</li>
                <li><FaCheckCircle /> PostgreSQL &amp; Scalable REST APIs</li>
                <li><FaCheckCircle /> Docker, CI/CD &amp; Security Hardening</li>
                <li><FaCheckCircle /> 6 Months Dedicated Support</li>
              </ul>
              <a href="#inquiry" className="pricing-cta">Book Discovery Call</a>
            </PricingCard>
          </PricingGrid>
        </SectionWrapper>

        <SectionWrapper id="faq">
          <SectionHeader>
            <span className="badge">FAQs</span>
            <h2>Frequently Asked Questions ({data.city})</h2>
            <p>Answers about timelines, pricing, NDA/IP ownership, and tech stack.</p>
          </SectionHeader>

          <FAQList>
            {data.faqs.map((faq, idx) => (
              <FAQItem key={idx} className={openFaq === idx ? 'open' : ''}>
                <FAQQuestion onClick={() => toggleFaq(idx)}>
                  {faq.q}
                  <FaChevronDown className="chevron" />
                </FAQQuestion>
                {openFaq === idx && <FAQAnswer>{faq.a}</FAQAnswer>}
              </FAQItem>
            ))}
          </FAQList>
        </SectionWrapper>

        <SectionWrapper id="inquiry">
          <FinalCTAContainer>
            <div className="cta-info">
              <span className="badge">Start Your {data.city} Project</span>
              <h2>Discuss Your Website, SaaS, or AI Project</h2>
              <p>
                Share your requirements for a free 15-minute technical consultation and a clear milestone quote within 24 hours.
              </p>
              <div className="direct-contacts">
                <a href="https://wa.me/916387343245" target="_blank" rel="noopener noreferrer">
                  <FaWhatsapp /> WhatsApp: +91 6387343245
                </a>
                <a href="mailto:amankatiyar.tech01@gmail.com">
                  <FaEnvelope /> Email: amankatiyar.tech01@gmail.com
                </a>
                <a href="tel:+916387343245">
                  <FaPhoneAlt /> Call: +91 6387343245
                </a>
              </div>
              <div style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {cityLinksList.map((c) => (
                  <Link
                    key={c.path}
                    to={c.path}
                    style={{
                      fontSize: '0.82rem',
                      padding: '0.35rem 0.75rem',
                      borderRadius: '20px',
                      border: '1px solid rgba(var(--primary-rgb), 0.3)',
                      color: c.name === data.city ? '#fff' : 'var(--primary-color)',
                      background: c.name === data.city ? 'var(--primary-color)' : 'transparent',
                      textDecoration: 'none'
                    }}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>

            <QuickInquiryCard onSubmit={handleFormSubmit}>
              <h3>Request a Free Project Quote</h3>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your Name"
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="you@company.com"
                />
              </div>
              <div className="form-group">
                <label>Phone / WhatsApp</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
              <div className="form-group">
                <label>Project Details</label>
                <textarea
                  name="message"
                  rows="3"
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder={`Briefly describe what you want to build in ${data.city}...`}
                />
              </div>
              <button type="submit" className="submit-btn">
                <FaWhatsapp /> Send via WhatsApp
              </button>
            </QuickInquiryCard>
          </FinalCTAContainer>
        </SectionWrapper>
      </PageContainer>

      <Footer />
    </>
  );
};

export default FreelanceLocation;
