import Image from "next/image";
import Animations from "./Animations";
import Projects from "./Projects";
import { github } from "./projectData";
import "./projects.css";

export default function Home() {
  return (
    <>
      <Animations />
  {/* Global Glass Navigation */}
  <header className="global-nav" id="global-nav">
    <div className="nav-container">
      <a href="#" className="brand-logo">
        <span>VIDURA</span>
      </a>

      <nav>
        <ul className="nav-links">
          <li><a href="#hero-pin-section" className="nav-link active">Overview</a></li>
          <li><a href="#who-i-am" className="nav-link">Who I Am</a></li>
          <li><a href="#skills-section" className="nav-link">Skills</a></li>
          <li><a href="#projects-section" className="nav-link">Projects</a></li>
          <li><a href="#interactive-lab" className="nav-link">System Lab</a></li>
          <li><a href="#contact" className="nav-link">Contact</a></li>
        </ul>
      </nav>

      <a href="#contact" className="cta-button-nav">Get in Touch</a>
    </div>
  </header>

  <main className="scrollytelling-main-container">
    {/* HERO SCROLLYTELLING PINNED SECTION */}
    <div className="hero-pin-wrapper" id="hero-pin-section">
      <div className="hero-sticky-viewport">
        
        {/* Background Layer with Image */}
        <div className="hero-bg-layer">
          <Image src="/images/hero.webp" alt="Vidura Vijerathne" width={1672} height={941} loading="eager" className="hero-bg-image" id="hero-bg-img" fetchPriority="high" />
        </div>

        {/* Zoom Transition Curtain */}
        <div className="hero-curtain-overlay" id="hero-curtain"></div>

        {/* Story Content Card */}
        <div className="hero-content-container">
          <article className="hero-story-card">
            
            {/* Tagline Badge */}
            <div className="hero-tagline-badge" id="hero-badge">
              <span className="hero-tagline-text">Engineering Student</span>
              <span className="hero-tagline-dot"></span>
              <span className="hero-tagline-text">Software Developer</span>
              <span className="hero-tagline-dot"></span>
              <span className="hero-tagline-text">Robotics Enthusiast</span>
            </div>

            {/* Title */}
            <h1 className="hero-title" id="hero-title">
              Vidura <span className="hero-title-gradient">Vijerathne</span>
            </h1>

            {/* Paragraph Description */}
            <div className="hero-body-text" id="hero-body">
              <p className="hero-paragraph">
                I’m a <strong>software developer</strong> and <strong>Mechanical Engineering Technology undergraduate</strong> at Uva Wellassa University in Sri Lanka.
              </p>
              <p className="hero-paragraph">
                I build robotic arms, embedded motor controllers and software for manufacturing, retail and delivery teams.
              </p>
            </div>

            {/* Scroll Hint */}
            <a href="#projects-section" className="hero-scroll-hint" id="hero-scroll-hint">
              <div className="mouse-icon">
                <div className="mouse-wheel"></div>
              </div>
              <span>View my projects ↓</span>
            </a>

          </article>
        </div>

      </div>
    </div>

    {/* SECTION 2: WHO I AM SCROLLYTELLING CANVAS SECTION */}
    <div className="whoiam-pin-wrapper" id="who-i-am">
      <div className="whoiam-sticky-viewport">
        
        {/* Canvas Layer for whoiam frames sequence */}
        <div className="whoiam-canvas-container">
          <canvas id="whoiam-canvas"></canvas>
          <div className="whoiam-gradient-overlay"></div>
        </div>

        {/* Storytelling Segments Overlay */}
        <div className="whoiam-content-container">
          
          {/* Segment 1 */}
          <div className="whoiam-segment" id="whoiam-segment-1">
            <p className="whoiam-eyebrow-huge">WHO I AM</p>
          </div>

          {/* Segment 2 */}
          <div className="whoiam-segment" id="whoiam-segment-2">
            <h2 className="whoiam-headline">Engineering Technologist by Education.<br /><span className="whoiam-headline-accent">Developer by Passion.</span></h2>
          </div>

          {/* Segment 3 */}
          <div className="whoiam-segment" id="whoiam-segment-3">
            <p className="whoiam-paragraph">
              I’m currently pursuing a <strong>Bachelor of Engineering Technology Honours in Mechanical Engineering Technology</strong> at Uva Wellassa University.
            </p>
            <p className="whoiam-paragraph">
              While my academic path is focused on engineering technology, I have independently developed my skills in <strong>software engineering and computer science</strong> through continuous self-learning and hands-on development.
            </p>
          </div>

          {/* Segment 4 */}
          <div className="whoiam-segment" id="whoiam-segment-4">
            <p className="whoiam-paragraph" style={{ textAlign: "center", marginBottom: "24px" }}>
              My interests sit at the intersection of several fields:
            </p>
            {/* Premium Intersection Grid */}
            <div className="intersection-grid">
              
              <div className="intersection-field">
                <div className="field-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                </div>
                <span>Mechanical Eng.</span>
              </div>

              <div className="intersection-node">
                <div className="cross-pulse"></div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </div>

              <div className="intersection-field">
                <div className="field-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
                </div>
                <span>Software Eng.</span>
              </div>

              <div className="intersection-node">
                <div className="cross-pulse"></div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </div>

              <div className="intersection-field">
                <div className="field-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="15" x2="23" y2="15"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="15" x2="4" y2="15"></line></svg>
                </div>
                <span>Electronics</span>
              </div>

              <div className="intersection-node">
                <div className="cross-pulse"></div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </div>

              <div className="intersection-field">
                <div className="field-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="10" rx="2"></rect><circle cx="12" cy="5" r="2"></circle><path d="M12 7v4"></path><line x1="8" y1="16" x2="8" y2="16"></line><line x1="16" y1="16" x2="16" y2="16"></line></svg>
                </div>
                <span>Robotics</span>
              </div>

            </div>
          </div>

        </div>

        {/* White Transition Layer (Segment 5) */}
        <div className="whoiam-white-outro" id="whoiam-white-outro">
          <blockquote className="whoiam-goal-quote">
            “My goal is to become a multidisciplinary engineer capable of designing intelligent systems from the physical hardware to the software that controls them.”
          </blockquote>
        </div>
        
      </div>
    </div>

    {/* SECTION 3: SKILLS SCROLLYTELLING PINNED CANVAS */}
    <div className="skills-pin-wrapper" id="skills-section">
      <div className="skills-sticky-viewport">
        
        {/* Canvas Background Frame Sequence Layer */}
        <div className="skills-canvas-container" id="skills-canvas-wrapper">
          <canvas id="skills-canvas"></canvas>
          <div className="skills-canvas-gradient-overlay"></div>
        </div>

        {/* Floating Palm Hologram Orb */}
        <div className="palm-hologram" id="palm-hologram">
          <div className="hologram-pulse-ring"></div>
          <div className="hologram-icon" id="hologram-icon">
            {/* Icon rendered dynamically by the skills animation */}
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2997ff" strokeWidth="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
          </div>
          <span className="hologram-label" id="hologram-label">Java / Code</span>
        </div>

        {/* Right Side Skills Category Info Panel */}
        <div className="skills-panel-container">
          <article className="skills-category-card" id="skills-category-card">
            
            <header className="skills-card-header">
              <div className="skills-eyebrow-box">
                <span className="skills-eyebrow">TECHNOLOGIES I WORK WITH</span>
                <span className="skills-step-pill" id="skills-step-pill">01 / 06</span>
              </div>
              <h2 className="skills-headline" id="skill-cat-title">Programming Languages</h2>
            </header>

            {/* Primary Language Badge */}
            <div className="skills-primary-badge" id="skill-primary-badge">
              <span className="primary-star">★</span>
              <span id="skill-primary-text">Java — Primary Language</span>
            </div>

            {/* Skills Tag Cloud */}
            <div className="skills-tags-container" id="skills-tags-container">
              {/* Dynamically populated via JS */}
            </div>

            {/* Category Indicator Dots */}
            <div className="skills-cat-dots" id="skills-cat-dots">
              <span className="cat-dot active" data-index="0"></span>
              <span className="cat-dot" data-index="1"></span>
              <span className="cat-dot" data-index="2"></span>
              <span className="cat-dot" data-index="3"></span>
              <span className="cat-dot" data-index="4"></span>
              <span className="cat-dot" data-index="5"></span>
            </div>

          </article>
        </div>

        {/* Section 1 Outro Zoom Curtain */}
        <div className="skills-outro-curtain" id="skills-curtain"></div>

      </div>
    </div>

    <Projects />

    {/* SECTION 6: INTERACTIVE LAB / TERMINAL */}
    <section className="section-dark-canvas" id="interactive-lab">
      <div className="section-container">
        
        <header className="section-header">
          <span className="section-eyebrow">System Architecture</span>
          <h2 className="section-headline">Where Code Meets Hardware Physics</h2>
          <p className="section-lead-paragraph">
            Demonstrating multi-threaded firmware execution and real-time sensor polling.
          </p>
        </header>

        <div className="lab-terminal-card">
          <div className="terminal-header">
            <div className="terminal-dots">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
            </div>
            <span className="terminal-title">vidura-robotics-node.cpp — RTOS Engine</span>
            <span>C++20</span>
          </div>
          <pre className="terminal-body"><code><span className="code-comment">{"// Vidura Robotics RTOS Task - Real-Time Control & Telemetry"}</span>{"\n"}
<span className="code-keyword">#include</span> <span className="code-string">&lt;FreeRTOS.h&gt;</span>{"\n"}
<span className="code-keyword">#include</span> <span className="code-string">&quot;PID_Controller.hpp&quot;</span>{"\n"}
<span className="code-keyword">#include</span> <span className="code-string">&quot;TelemetryGateway.hpp&quot;</span>{"\n"}
{"\n"}
<span className="code-keyword">void</span> <span className="code-fn">vMotorControlTask</span>(<span className="code-keyword">void</span>* pvParameters) {"{"}{"\n"}
    PIDController leftMotorPID(<span className="code-num">2.4f</span>, <span className="code-num">0.15f</span>, <span className="code-num">0.05f</span>);{"\n"}
    PIDController rightMotorPID(<span className="code-num">2.4f</span>, <span className="code-num">0.15f</span>, <span className="code-num">0.05f</span>);{"\n"}
    {"\n"}
    <span className="code-keyword">while</span> (<span className="code-keyword">true</span>) {"{"}{"\n"}
        <span className="code-keyword">float</span> leftEncoder  = ReadEncoderTicks(ENCODER_LEFT_PIN);{"\n"}
        <span className="code-keyword">float</span> rightEncoder = ReadEncoderTicks(ENCODER_RIGHT_PIN);{"\n"}
        {"\n"}
        <span className="code-keyword">float</span> pwmLeft  = leftMotorPID.Compute(targetVelocityLeft, leftEncoder);{"\n"}
        <span className="code-keyword">float</span> pwmRight = rightMotorPID.Compute(targetVelocityRight, rightEncoder);{"\n"}
        {"\n"}
        SetMotorPWM(MOTOR_LEFT_PWM, pwmLeft);{"\n"}
        SetMotorPWM(MOTOR_RIGHT_PWM, pwmRight);{"\n"}
        {"\n"}
        vTaskDelay(pdMS_TO_TICKS(<span className="code-num">10</span>)); <span className="code-comment">{"// 100Hz Control Loop"}</span>{"\n"}
    {"}"}{"\n"}
{"}"}</code></pre>
        </div>

      </div>
    </section>

    {/* FOOTER / CONTACT */}
    <footer className="footer-section" id="contact">
      <div className="section-container">
        <div className="footer-content">
          <span className="section-eyebrow">LET’S COLLABORATE</span>
          <h2 className="footer-headline">Let’s build intelligent machines & software together.</h2>
          <p style={{ maxWidth: "540px", color: "rgba(255,255,255,0.7)", fontSize: "17px" }}>
            Open to engineering internships, software development roles, robotics research, and innovative hardware-software projects.
          </p>
          <a href="mailto:viduranox@gmail.com" className="footer-cta-btn">Email Vidura</a>
          
          <div className="footer-legal">
            <span>© 2026 Vidura Vijerathne. Mechanical Engineering Technology, UWU.</span>
            <div style={{ display: "flex", gap: "20px" }}>
              <a href={github} rel="me">GitHub ↗</a>
            </div>
          </div>
        </div>
      </div>
    </footer>

  </main>


  
    </>
  );
}
