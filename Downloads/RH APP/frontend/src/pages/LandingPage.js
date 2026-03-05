import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Clock, DollarSign, Star, Briefcase, BarChart3, Shield, Zap, ArrowRight, CheckCircle } from 'lucide-react';
import './LandingPage.css';

gsap.registerPlugin(ScrollTrigger);

const LandingPage = () => {
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const statsRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-title', { y: 100, opacity: 0, duration: 1.2, ease: 'power4.out' });
      gsap.from('.hero-subtitle', { y: 60, opacity: 0, duration: 1, delay: 0.3, ease: 'power3.out' });
      gsap.from('.hero-buttons', { y: 40, opacity: 0, duration: 0.8, delay: 0.6, ease: 'power3.out' });
      gsap.from('.hero-image', { scale: 0.8, opacity: 0, duration: 1.2, delay: 0.4, ease: 'back.out(1.7)' });

      gsap.from('.floating-card', {
        y: 60, opacity: 0, stagger: 0.2, duration: 0.8, delay: 0.8,
        ease: 'power3.out',
      });

      gsap.utils.toArray('.feature-card').forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none reverse' },
          y: 80, opacity: 0, duration: 0.8, delay: i * 0.1, ease: 'power3.out',
        });
      });

      gsap.utils.toArray('.stat-item').forEach((item, i) => {
        gsap.from(item, {
          scrollTrigger: { trigger: item, start: 'top 85%' },
          scale: 0, opacity: 0, duration: 0.6, delay: i * 0.15, ease: 'back.out(1.7)',
        });
      });

      gsap.from('.stats-section .section-title', {
        scrollTrigger: { trigger: '.stats-section', start: 'top 80%' },
        y: 50, opacity: 0, duration: 0.8,
      });

      gsap.from('.cta-content', {
        scrollTrigger: { trigger: '.cta-section', start: 'top 75%' },
        y: 60, opacity: 0, duration: 1, ease: 'power3.out',
      });

      gsap.to('.gradient-orb-1', {
        y: -30, x: 20, duration: 4, repeat: -1, yoyo: true, ease: 'sine.inOut',
      });
      gsap.to('.gradient-orb-2', {
        y: 20, x: -30, duration: 5, repeat: -1, yoyo: true, ease: 'sine.inOut',
      });
    });

    return () => ctx.revert();
  }, []);

  const features = [
    { icon: Users, title: 'Employee Management', desc: 'Centralized profiles, contracts & RBAC access control.', color: '#6366f1' },
    { icon: Clock, title: 'Time & Attendance', desc: 'Real-time clock-in/out with overtime calculations.', color: '#0ea5e9' },
    { icon: DollarSign, title: 'Payroll Automation', desc: 'Auto-generate payslips, deductions & tax reports.', color: '#10b981' },
    { icon: Star, title: 'Performance Reviews', desc: '360° feedback, goal-setting & appraisal dashboards.', color: '#f59e0b' },
    { icon: Briefcase, title: 'Recruitment Tools', desc: 'ATS, resume parsing & interview scheduling.', color: '#ef4444' },
    { icon: BarChart3, title: 'Analytics Dashboard', desc: 'Interactive charts with real-time HR metrics.', color: '#8b5cf6' },
    { icon: Shield, title: 'Security & Compliance', desc: 'GDPR-ready encryption & multi-factor auth.', color: '#06b6d4' },
    { icon: Zap, title: 'Automation', desc: 'Reduce HR admin time by 40% with smart workflows.', color: '#ec4899' },
  ];

  return (
    <div className="landing-page">
      <nav className="landing-nav">
        <div className="nav-container">
          <div className="nav-logo">
            <div className="nav-logo-icon">HR</div>
            <span>HRPro Manager</span>
          </div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#stats">Why Us</a>
            <Link to="/login" className="nav-login">Sign In</Link>
            <Link to="/register" className="nav-cta">Get Started</Link>
          </div>
        </div>
      </nav>

      <section className="hero-section" ref={heroRef}>
        <div className="gradient-orb gradient-orb-1"></div>
        <div className="gradient-orb gradient-orb-2"></div>
        <div className="hero-container">
          <div className="hero-text">
            <h1 className="hero-title">
              Transform Your <span className="gradient-text">HR Operations</span> With Intelligence
            </h1>
            <p className="hero-subtitle">
              Streamline employee management, automate payroll, track performance, and make data-driven decisions—all in one powerful platform.
            </p>
            <div className="hero-buttons">
              <Link to="/register" className="btn-primary-lg">
                Start Free Trial <ArrowRight size={20} />
              </Link>
              <Link to="/login" className="btn-secondary-lg">
                Sign In
              </Link>
            </div>
            <div className="hero-trust">
              <div className="trust-avatars">
                {[1,2,3,4,5].map(i => (
                  <div key={i} className="trust-avatar" style={{background: `hsl(${i * 60}, 70%, 60%)`}}>
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <span>Trusted by <strong>2,500+</strong> companies worldwide</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image">
              <div className="dashboard-preview">
                <div className="preview-header">
                  <div className="preview-dots">
                    <span></span><span></span><span></span>
                  </div>
                  <span>HRPro Dashboard</span>
                </div>
                <div className="preview-content">
                  <div className="preview-stat-row">
                    <div className="preview-stat" style={{background: 'rgba(99,102,241,0.1)', borderLeft: '3px solid #6366f1'}}>
                      <span className="preview-stat-num">248</span>
                      <span className="preview-stat-label">Employees</span>
                    </div>
                    <div className="preview-stat" style={{background: 'rgba(16,185,129,0.1)', borderLeft: '3px solid #10b981'}}>
                      <span className="preview-stat-num">96%</span>
                      <span className="preview-stat-label">Attendance</span>
                    </div>
                  </div>
                  <div className="preview-chart">
                    <div className="chart-bars">
                      {[70,85,60,90,75,95,80].map((h, i) => (
                        <div key={i} className="chart-bar" style={{height: `${h}%`, background: `linear-gradient(to top, #6366f1, #818cf8)`}}></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="floating-card floating-card-1">
              <CheckCircle size={20} color="#10b981" />
              <div>
                <strong>Payroll Processed</strong>
                <span>$1.2M this month</span>
              </div>
            </div>
            <div className="floating-card floating-card-2">
              <Users size={20} color="#6366f1" />
              <div>
                <strong>12 New Hires</strong>
                <span>This quarter</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section" id="features" ref={featuresRef}>
        <div className="section-container">
          <div className="section-header">
            <span className="section-badge">Features</span>
            <h2 className="section-title">Everything You Need to Manage HR</h2>
            <p className="section-subtitle">Powerful tools designed to streamline every aspect of human resource management.</p>
          </div>
          <div className="features-grid">
            {features.map((feature, i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon" style={{background: `${feature.color}15`, color: feature.color}}>
                  <feature.icon size={24} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-section" id="stats" ref={statsRef}>
        <div className="section-container">
          <h2 className="section-title">Trusted by Growing Companies</h2>
          <div className="stats-grid">
            {[
              { num: '40%', label: 'Time Saved on HR Tasks' },
              { num: '2,500+', label: 'Companies Worldwide' },
              { num: '99.9%', label: 'Uptime Guarantee' },
              { num: '50K+', label: 'Employees Managed' },
            ].map((stat, i) => (
              <div key={i} className="stat-item">
                <span className="stat-number">{stat.num}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section" ref={ctaRef}>
        <div className="section-container">
          <div className="cta-content">
            <h2>Ready to Transform Your HR?</h2>
            <p>Join thousands of companies already using HRPro Manager to streamline their operations.</p>
            <Link to="/register" className="btn-primary-lg">
              Get Started Free <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="section-container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="nav-logo-icon">HR</div>
              <span>HRPro Manager</span>
            </div>
            <p>&copy; 2026 HRPro Manager. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
