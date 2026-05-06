import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [typedText, setTypedText] = useState('');
  const fullText = '> system init --core\n> establishing connection...\n> [OK] node cluster online\n> deploy --target prod\n> deploying...';

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 50);
    return () => clearInterval(typingInterval);
  }, []);

  return (
    <div className="app-wrapper">
      <div className="grid-bg"></div>
      
      <nav className="navbar">
        <div className="logo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
          <span>Nexus<span className="text-primary">Ops</span></span>
        </div>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#docs">Docs</a>
          <a href="#pricing">Pricing</a>
        </div>
        <button className="btn btn-outline">Login</button>
      </nav>

      <div className="container">
        <header className="hero">
          <div className="hero-content">
            <div className="badge pulse-badge">
              <span className="dot"></span> System Online
            </div>
            <h1 className="title">Deploy faster.<br/><span className="gradient-text">Scale infinitely.</span></h1>
            <p className="subtitle">
              The next-generation DevOps orchestration platform. Automate your pipelines, monitor real-time telemetry, and ship code with zero downtime.
            </p>
            <div className="actions">
              <button className="btn btn-primary glow-btn">Start Free Trial</button>
              <button className="btn btn-secondary">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                Watch Demo
              </button>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="terminal">
              <div className="terminal-header">
                <div className="mac-btn close"></div>
                <div className="mac-btn minimize"></div>
                <div className="mac-btn maximize"></div>
                <span className="terminal-title">bash - admin@nexus</span>
              </div>
              <div className="terminal-body">
                {typedText.split('\n').map((line, idx) => (
                  <div key={idx} className={line.includes('[OK]') ? 'text-success' : ''}>
                    {line}
                  </div>
                ))}
                <span className="cursor">_</span>
              </div>
            </div>
          </div>
        </header>

        <section className="integrations">
          <p>INTEGRATES SEAMLESSLY WITH</p>
          <div className="marquee">
            <div className="marquee-content">
              <span>Docker</span><span>Kubernetes</span><span>AWS</span><span>Terraform</span><span>GitHub</span><span>GitLab</span><span>Datadog</span>
              <span>Docker</span><span>Kubernetes</span><span>AWS</span><span>Terraform</span><span>GitHub</span><span>GitLab</span><span>Datadog</span>
            </div>
          </div>
        </section>

        <section className="bento-grid" id="features">
          <div className="bento-item main-feature">
            <div className="bento-content">
              <h3>Global Load Balancing</h3>
              <p>Route traffic intelligently across multiple regions with our proprietary AI-driven edge network.</p>
              <div className="bento-visual map-visual">
                 <div className="node n1"></div>
                 <div className="node n2"></div>
                 <div className="node n3"></div>
                 <svg className="connections" width="100%" height="100%"><path d="M50 120 Q 150 50 250 80" stroke="var(--primary)" strokeWidth="2" fill="none" strokeDasharray="5,5" className="animated-path"/></svg>
              </div>
            </div>
          </div>
          
          <div className="bento-item tall-feature">
            <div className="bento-content">
              <h3>Real-time Metrics</h3>
              <p>Sub-millisecond telemetry data streamed directly to your dashboard.</p>
              <div className="chart-bars">
                <div className="bar" style={{height: '60%'}}></div>
                <div className="bar" style={{height: '80%'}}></div>
                <div className="bar" style={{height: '40%'}}></div>
                <div className="bar" style={{height: '100%'}}></div>
                <div className="bar" style={{height: '70%'}}></div>
              </div>
            </div>
          </div>

          <div className="bento-item wide-feature">
            <div className="bento-content">
              <h3>Zero-Trust Security</h3>
              <p>Military-grade encryption and automated compliance auditing for every single deployment.</p>
            </div>
          </div>

          <div className="bento-item small-feature">
             <div className="bento-content">
              <h3>Auto-scaling</h3>
              <p>Scale from zero to millions instantly.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
