import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { projectsData as projects } from '../data/projects';
import './Projects.css';

const mainProjects = projects.filter(p => p.tier === 'A');
const moreProjects = projects.filter(p => p.tier === 'B');

function ProjectLinks({ project }) {
  return (
    <div className="project-links">
      <Link to={`/project/${project.slug}`} className="project-link-btn">Case Study →</Link>
      {project.link && <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link-btn-secondary">Live Demo ↗</a>}
      {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link-btn-secondary">GitHub ↗</a>}
    </div>
  );
}

function ProjectCard({ project, showImage }) {
  return (
    <div
      className={`project-card card reveal ${project.featured ? 'featured' : ''}`}
      style={{ '--card-color': project.color }}
    >
      {showImage && (
        <Link
          to={`/project/${project.slug}`}
          className="project-image-wrap"
          aria-label={`${project.title} case study`}
          tabIndex={-1}
        >
          <img src={project.primaryImage} alt={project.imageAlt} width="1280" height="800" loading="lazy" decoding="async" />
        </Link>
      )}
      <div className="project-body">
        <div className="project-meta">
          <span className="project-cat">{project.category} • {project.status}</span>
          <h3 className="project-title">{project.title}</h3>
          <p className="project-desc">{project.summary}</p>
        </div>
        <div className="project-tech">
          {project.tech.map(t => <span className="tech-tag" key={t}>{t}</span>)}
        </div>
        <ProjectLinks project={project} />
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);

  // Reveal each card as it scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('revealed');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    sectionRef.current.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section projects-section" id="projects" ref={sectionRef}>
      <div className="container">
        <div className="projects-header reveal">
          <p className="section-label">Selected Work</p>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="projects-subtitle">
            Three full-stack projects, each with a case study explaining how it was built.
          </p>
        </div>

        <div className="projects-grid">
          {mainProjects.map(p => <ProjectCard key={p.id} project={p} showImage />)}
        </div>

        <h3 className="tier-title reveal">More Projects</h3>
        <div className="projects-grid more-grid">
          {moreProjects.map(p => <ProjectCard key={p.id} project={p} />)}
        </div>

        <div className="projects-cta reveal">
          <a
            href="https://github.com/Digvijay-Bhota"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            See all code on GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
}
