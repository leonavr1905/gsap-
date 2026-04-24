import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Gallery.css';

gsap.registerPlugin(ScrollTrigger);

const panelsData = [
  { title: 'Gallery 1', desc: 'Description 1' },
  { title: 'Gallery 2', desc: 'Description 2' },
  { title: 'Gallery 3', desc: 'Description 3' },
  { title: 'Gallery 4', desc: 'Description 4' },
];

const Gallery = () => {
  const trackRef = useRef();
  const panelsRef = useRef([]);

  useEffect(() => {
    const panels = panelsRef.current;
    gsap.to(trackRef.current, {
      xPercent: -100 * (panels.length - 1),
      ease: 'none',
      scrollTrigger: {
        trigger: trackRef.current,
        pin: true,
        scrub: 1,
        snap: 1 / (panels.length - 1),
        end: () => `+=${trackRef.current.offsetWidth}`,
        onUpdate: self => {
          const idx = Math.round(self.progress * (panels.length - 1));
          panels.forEach((p, i) => p.classList.toggle('active', i === idx));
        }
      }
    });
  }, []);

  return (
    <section className="gallery">
      <div className="gallery-track" ref={trackRef}>
        {panelsData.map((panel, i) => (
          <div
            className="gallery-panel"
            key={i}
            ref={el => (panelsRef.current[i] = el)}
          >
            <h2>{panel.title}</h2>
            <div className="img-placeholder"></div>
            <p>{panel.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
