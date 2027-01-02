import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

export default function Hero() {
  const canvasRef = useRef(null);
  // Animated particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Respect reduced-motion preference: skip the animation loop entirely
    // rather than just shortening CSS transition durations.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let w, h;

    const PARTICLE_COUNT = 80;
    const particles = [];

    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.color = Math.random() > 0.5 ? '#7c3aed' : '#22d3ee';
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > w || this.y < 0 || this.y > h) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    resize();
    window.addEventListener('resize', resize);
    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(124,58,237,${0.12 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => { p.update(); p.draw(); });
      drawConnections();
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home">
      <canvas className="hero-canvas" ref={canvasRef} />

      {/* Glowing orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot" />
          Available for work
        </div>

        <h1 className="hero-title">
          Hi, I'm{' '}
          <span className="hero-name">Digvijay Bhota</span>
        </h1>

        <h2 className="hero-role">
          <span className="role-text">Full-Stack Developer</span>
          <span className="role-stack">React · Node.js · PostgreSQL</span>
        </h2>

        <p className="hero-desc">
          I build web applications end to end, from the interface to the database.
          My latest, <Link to="/project/ai-news-intelligence">AI News Intelligence</Link>, is
          live on Cloudflare Workers.
        </p>

        <div className="hero-actions">
          <a
            href="/Digvijay_Bhota_Resume.pdf"
            className="btn-primary"
            download
          >
            <span>⬇ Download Resume</span>
          </a>
          <button
            type="button"
            className="btn-outline"
            onClick={() => scrollToSection('projects')}
          >
            View Projects →
          </button>
        </div>

        <div className="hero-social">
          <a href="https://pahadiroots.com.de" target="_blank" rel="noopener noreferrer">Website ↗</a>
          <a href="https://github.com/Digvijay-Bhota" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href="https://linkedin.com/in/digvijay-bhota/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </div>
      </div>

      {/* Floating code snippet */}
      <div className="hero-code-block">
        <div className="code-dot-row">
          <span className="code-dot red" />
          <span className="code-dot yellow" />
          <span className="code-dot green" />
        </div>
        <pre className="code-content">
{`const digvijay = {
  role: "Full-Stack Developer",
  stack: ["React", "Node.js",
          "PostgreSQL"],
  location: "Mohali, India",
  available: true 🚀
}`}
        </pre>
      </div>
    </section>
  );
}
