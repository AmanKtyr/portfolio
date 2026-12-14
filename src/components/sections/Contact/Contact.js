import React, { useState } from 'react';
import {
  FaEnvelope, FaPhone, FaMapMarkerAlt,
  FaGithub, FaLinkedin, FaCodepen, FaQuora,
  FaPaperPlane, FaWhatsapp
} from 'react-icons/fa';
import {
  ContactContainer,
  ContactContent,
  ContactInfo,
  InfoHeader,
  ContactGrid,
  ContactCard,
  SocialFrame,
  SocialBox,
  ContactForm,
  ConnectionStatus
} from './ContactStyles';
import SectionHeading from '../../ui/SectionHeading/SectionHeading';
import { useTranslation } from 'react-i18next';

const Contact = () => {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name';
    if (!formData.email.trim()) newErrors.email = 'Please enter your email address';
    else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) newErrors.email = 'Please enter a valid email address';
    if (!formData.subject.trim()) newErrors.subject = 'Please enter a subject';
    if (!formData.message.trim()) newErrors.message = 'Please enter your message';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
    
    setIsSubmitting(true);
    const whatsappNumber = '916387343245';
    const { name, email, subject, message } = formData;
    const whatsappMessage = `*PORTFOLIO INQUIRY*%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Subject:* ${subject}%0A*Message:* ${message}`;
    
    window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, '_blank');
    
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  const contactDetails = [
    { icon: <FaEnvelope />, label: 'Email', value: 'amankatiyar.tech01@gmail.com', href: 'mailto:amankatiyar.tech01@gmail.com' },
    { icon: <FaPhone />, label: 'Phone', value: '+91 6387343245', href: 'tel:+916387343245' },
    { icon: <FaWhatsapp />, label: 'WhatsApp', value: '+91 6387343245', href: 'https://wa.me/916387343245' },
    { icon: <FaMapMarkerAlt />, label: 'Location', value: 'Lucknow, UP, India', href: null },
  ];

  const socials = [
    { icon: <FaGithub aria-hidden="true" />, href: 'https://github.com/AmanKtyr', label: 'GitHub' },
    { icon: <FaLinkedin aria-hidden="true" />, href: 'https://www.linkedin.com/in/amanktyr', label: 'LinkedIn' },
    { icon: <FaCodepen aria-hidden="true" />, href: 'https://codepen.io/amanktyr', label: 'CodePen' },
    { icon: <FaQuora aria-hidden="true" />, href: 'https://www.quora.com/profile/AmAn-KtYr-1', label: 'Quora' },
  ];

  return (
    <ContactContainer id="contact">
      <div className="container">
        <SectionHeading 
          number="04"
          title="GET IN"
          accent="TOUCH"
          subtitle={t('contact.subtitle')}
        />

        <ContactContent>
          <ContactInfo>
            <InfoHeader>
              <h3>Let's Work <span>Together</span></h3>
              <p>
                Open to full-time Full-Stack &amp; AI Engineer roles, freelance web applications, and technical consulting.
              </p>
            </InfoHeader>

            <ContactGrid>
              {contactDetails.map((detail, i) => (
                <ContactCard 
                  key={i} 
                  as={detail.href ? 'a' : 'div'} 
                  href={detail.href || undefined}
                  target={detail.href?.startsWith('http') ? '_blank' : undefined}
                  rel={detail.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={detail.href ? `${detail.label}: ${detail.value}` : undefined}
                >
                  <div className="icon">{detail.icon}</div>
                  <div className="details">
                    <h4>{detail.label}</h4>
                    <p>{detail.value}</p>
                  </div>
                </ContactCard>
              ))}
            </ContactGrid>

            <SocialFrame>
              {socials.map((s, i) => (
                <SocialBox 
                  key={i} 
                  href={s.href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label={`Visit Aman Katiyar's ${s.label} profile`}
                >
                  {s.icon}
                  <span className="sr-only">{s.label}</span>
                </SocialBox>
              ))}
            </SocialFrame>

            <ConnectionStatus>
              <div className="dot"></div>
              <span>Available for Hire &amp; Consulting</span>
            </ConnectionStatus>
          </ContactInfo>

          <ContactForm onSubmit={handleSubmit}>
            <div className="form-header">
              <h4>Send a Direct Message</h4>
              <span>Typical reply: under 24 hours</span>
            </div>

            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Rahul Sharma"
              />
              {errors.name && <span className="error-msg">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. rahul@company.com"
              />
              {errors.email && <span className="error-msg">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label>Subject / Inquiry Type</label>
              <input 
                type="text" 
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Full-Time Role, SaaS MVP, or Website Inquiry"
              />
              {errors.subject && <span className="error-msg">{errors.subject}</span>}
            </div>

            <div className="form-group">
              <label>Project Details or Message</label>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about the role, project scope, or timeline..."
              />
              {errors.message && <span className="error-msg">{errors.message}</span>}
            </div>

            <button type="submit" className="submit-btn" disabled={isSubmitting}>
              {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
              <FaPaperPlane />
            </button>
          </ContactForm>
        </ContactContent>
      </div>
    </ContactContainer>
  );
};

export default Contact;
