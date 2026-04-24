import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CTA.css';

gsap.registerPlugin(ScrollTrigger);

const CTA = () => {
  const titleRef = useRef();
  const btnRef = useRef();
  const sectionRef = useRef();

  useEffect(() => {
    gsap.set(btnRef.current, { opacity: 0, y: 30 });
    gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        pin: true,
        start: 'top top',
        end: '+=60%',
        scrub: 1,
      }
    })
      .fromTo(titleRef.current, { y: 0, opacity: 1 }, { y: -60, opacity: 1, scale: 0.8, duration: 1, ease: 'power2.inOut' })
      .to(btnRef.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.5')
      .to(sectionRef.current, { background: 'linear-gradient(120deg, #43cea2 0%, #185a9d 100%)', duration: 1 }, '-=0.7');
  }, []);

  return (
    <section className="cta" ref={sectionRef}>
      <div className="cta-content">
        <h2 className="cta-title" ref={titleRef}>Ready to Build?</h2>
        <button className="cta-btn" ref={btnRef}>Get Started</button>
      </div>
    </section>
  );
};

export default CTA;
