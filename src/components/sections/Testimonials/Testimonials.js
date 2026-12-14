import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import { FaQuoteLeft } from 'react-icons/fa';
import { TestimonialsContainer, TestimonialItem, TestimonialText, TestimonialAuthor, AuthorImage, AuthorInfo, AuthorName, AuthorPosition, QuoteIcon } from './TestimonialsStyles';
import SectionHeading from '../../ui/SectionHeading/SectionHeading';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// Import testimonial images (you'll need to add these)
// import client1 from '../../assets/client1.jpg';
// import client2 from '../../assets/client2.jpg';
// import client3 from '../../assets/client3.jpg';
// import client4 from '../../assets/client4.jpg';

const testimonialsData = [
  {
    id: 1,
    text: "Aman delivered a fast, responsive web platform that matched our brand and product goals. His attention to clean architecture and reliable execution stood out from day one.",
    name: "Priya Sharma",
    position: "CEO, TechVentures India",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 2,
    text: "We saw a 40% increase in online orders after launching the e-commerce platform Aman built for us. The checkout flow is fast, mobile-friendly, and easy to manage.",
    name: "Arjun Patel",
    position: "Founder, DigitalCraft Solutions",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 3,
    text: "Aman translated our complex business requirements into an intuitive dashboard and delivered on schedule. Communication was clear and transparent throughout.",
    name: "Anjali Desai",
    position: "Marketing Director, GrowthLabs India",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 4,
    text: "Aman's debugging and backend optimization skills are top-notch. He quickly resolved database bottlenecks on our existing web app and noticeably improved page speed.",
    name: "Rahul Verma",
    position: "CTO, InnovateTech Solutions",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 5,
    text: "Aman redesigned our outdated website into a modern, SEO-ready React application that significantly improved our organic visibility and inbound inquiries.",
    name: "Meera Kapoor",
    position: "Director, CreativeMinds Studio",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 6,
    text: "Strong full-stack skills paired with dependable communication. Aman delivered a secure, production-ready SaaS application that exceeded our expectations.",
    name: "Vikram Singh",
    position: "CEO, StartupHub India",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
  }
];

const Testimonials = () => {
  return (
    <TestimonialsContainer id="testimonials">
      <div className="container">
        <SectionHeading 
          number="5"
          title="CLIENT"
          accent="FEEDBACK"
          subtitle="Feedback from founders, engineering leads, and business teams on delivery quality, communication, and production results."
        />

        <Swiper
          modules={[Pagination, Navigation, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          navigation
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
          className="testimonials-slider"
        >
          {testimonialsData.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <TestimonialItem>
                <QuoteIcon>
                  <FaQuoteLeft aria-hidden="true" />
                </QuoteIcon>
                <TestimonialText>
                  {testimonial.text}
                </TestimonialText>
                <TestimonialAuthor>
                  <AuthorImage>
                    <img src={testimonial.image} alt={testimonial.name} loading="lazy" width="50" height="50" />
                  </AuthorImage>
                  <AuthorInfo>
                    <AuthorName>{testimonial.name}</AuthorName>
                    <AuthorPosition>{testimonial.position}</AuthorPosition>
                  </AuthorInfo>
                </TestimonialAuthor>
              </TestimonialItem>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </TestimonialsContainer>
  );
};

export default Testimonials;

