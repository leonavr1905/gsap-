import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Features.css';

gsap.registerPlugin(ScrollTrigger);

const features = [
  { text: 'Speed: we deliver our services in ', bold: 'speed' },
  { text: 'Control: we deliver our services in ', bold: 'control' },
  { text: 'Creativity: we deliver our services in ', bold: 'creativity' },
];

const Features = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        delay: i * 0.15,
        ease: 'power2.out',
      });
    });
  }, []);

  return (
    <section className="features">
      {features.map((f, i) => (
        <div
          className="feature-card"
          key={i}
          ref={el => (cardsRef.current[i] = el)}
        >
          {f.text}<b>{f.bold}</b>
        </div>
      ))}
    </section>
  );
};

export default Features;
