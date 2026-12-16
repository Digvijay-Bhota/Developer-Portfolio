import React from 'react';
import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';
import './NotFound.css';

export default function NotFound() {
  useDocumentTitle('Page not found');

  return (
    <section className="not-found">
      <p className="section-label">Error 404</p>
      <h1 className="section-title">Page not found</h1>
      <p className="not-found-text">That address doesn't match any page on this site.</p>
      <Link to="/" className="btn-primary"><span>Back to home</span></Link>
    </section>
  );
}
