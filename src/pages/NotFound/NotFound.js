import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from '../../components/layout/Header/Header';
import Footer from '../../components/layout/Footer/Footer';

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Aman Katiyar</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <Header />

      <main
        style={{
          minHeight: '72vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '6rem 1.5rem 4rem'
        }}
      >
        <p style={{ fontFamily: 'monospace', color: 'var(--primary-color)', fontWeight: 700, letterSpacing: '2px', marginBottom: '0.75rem' }}>
          404 — ROUTE NOT FOUND
        </p>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', marginBottom: '1rem' }}>
          This page doesn&apos;t exist
        </h1>
        <p style={{ maxWidth: '520px', opacity: 0.8, marginBottom: '2rem', lineHeight: 1.6 }}>
          The URL you visited may have moved or been mistyped. Explore my portfolio, projects, or reach out directly.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/" className="btn-primary">
            Back to Home
          </Link>
          <Link to="/projects" className="btn-outline">
            View Projects
          </Link>
          <Link to="/contact" className="btn-outline">
            Contact Me
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default NotFound;
