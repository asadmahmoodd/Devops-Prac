import React from 'react';
import './App.css';

function App() {
  return (
    <>
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      
      <div className="container">
        <header className="hero">
          <div className="badge">🚀 Next-Gen Platform</div>
          <h1 className="title">Elevate Your DevOps Practice</h1>
          <p className="subtitle">
            Streamline your deployment pipeline, monitor infrastructure, and scale your applications with our modern, intuitive toolset designed for high-performance teams.
          </p>
          <div className="actions">
            <button className="btn btn-primary">Get Started</button>
            <button className="btn btn-secondary">View Documentation</button>
          </div>
        </header>

        <section className="features">
          <div className="card">
            <div className="card-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
            </div>
            <h3>Microservices Ready</h3>
            <p>Built from the ground up to support complex microservice architectures with built-in service discovery and routing.</p>
          </div>
          
          <div className="card">
            <div className="card-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
            </div>
            <h3>Real-time Monitoring</h3>
            <p>Keep a pulse on your application's health with our low-latency metrics collection and customizable alerting rules.</p>
          </div>

          <div className="card">
            <div className="card-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
            </div>
            <h3>Cost Optimized</h3>
            <p>Automatically scale your resources based on actual usage patterns, reducing waste and minimizing your cloud bill.</p>
          </div>
        </section>
      </div>
    </>
  );
}

export default App;
