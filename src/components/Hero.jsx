import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Hero.css';

const Hero = () => {
  const titleRef = useRef();
  const subtitleRef = useRef();
  const box1Ref = useRef();
  const box2Ref = useRef();
  const box3Ref = useRef();

  useEffect(() => {
    gsap.timeline()
      .from(titleRef.current, {y: 60, opacity: 0, duration: 1, ease: 'power3.out'})
      .from(subtitleRef.current, {y: 30, opacity: 0, duration: 0.8, ease: 'power2.out'}, '-=0.5')
      .from(box1Ref.current, {x: -80, opacity: 0, rotate: -15, duration: 0.7, ease: 'back.out(1.7)'}, '-=0.4')
      .from(box2Ref.current, {y: 80, opacity: 0, rotate: 15, duration: 0.7, ease: 'back.out(1.7)'}, '-=0.6')
      .from(box3Ref.current, {x: 80, opacity: 0, rotate: 10, duration: 0.7, ease: 'back.out(1.7)'}, '-=0.6');
  }, []);

  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title" ref={titleRef}>Animate Your Ideas</h1>
        <p className="hero-subtitle" ref={subtitleRef}>Create Immersive experiences with GSAP</p>
        <div className="hero-boxes">
          <div className="box box1" ref={box1Ref}></div>
          <div className="box box2" ref={box2Ref}></div>
          <div className="box box3" ref={box3Ref}></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
