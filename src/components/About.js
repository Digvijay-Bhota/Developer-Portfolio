import React, { useEffect, useRef } from 'react';
import './About.css';

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el, i) => {
              setTimeout(() => el.classList.add('revealed'), i * 100);
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section about-section" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">

          {/* Left: Visual */}
          <div className="about-visual reveal-left">
            <div className="about-avatar-wrap">
              <div className="avatar-ring" />
              <div className="avatar-ring ring-2" />
              <div className="avatar-placeholder">
                <img
                  src="/Digvijay_Bhota_img.jpeg"
                  alt="Digvijay Bhota"
                  className="avatar-photo"
                />
              </div>
              {/* Floating badges */}
              <div className="float-badge badge-react">⚛ React</div>
              <div className="float-badge badge-node">🌲 Node.js</div>
              <div className="float-badge badge-gitHub">🐙 GitHub</div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="about-content">
            <p className="section-label reveal">About Me</p>
            <h2 className="section-title reveal">
              I learn by<br />
              <span className="gradient-text">building.</span>
            </h2>

            <p className="about-text reveal">
              I'm <strong>Digvijay Bhota</strong>, a full-stack developer based in Mohali, India.
              I finished a B.Tech in Information Technology at Himachal Pradesh University in 2025,
              and I build web applications with <strong>React, Next.js, Node.js and PostgreSQL</strong>.
            </p>

            <p className="about-text reveal">
              Recent work includes an AI news app that collects and summarises tech coverage every
              hour, and a typing certification platform with server-side scoring and Razorpay
              payments. I'm looking for a Frontend or Full-Stack Developer role.
            </p>

            <div className="about-actions reveal">
              <a href="/Digvijay_Bhota_Resume.pdf" download className="btn-primary">
                <span>⬇ Download Resume</span>
              </a>
              <a href="mailto:digvijaybhota777@gmail.com" className="btn-outline">
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
