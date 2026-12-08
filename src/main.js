import './style.css'
import { startAnimation } from './components/terminal'
import { CaseStudyCard } from "./components/CaseStudyCard"
import { caseStudies } from "./components/caseStudyData"
import {skillGroups } from "./components/skillData"
import {SkillCard } from "./components/skillCard"

document.querySelector('#app').innerHTML = `
  <section class="loading-screen" id="loadingScreen">
    <div class="terminal">
      <div class="terminal-header">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div class="terminal-body">
        <div id="terminalOutput"></div>
        <span class="cursor"></span>
      </div>
    </div>
  </section>

  <main class="portfolio hidden" id="portfolio">
    <header class="hero">
      <nav>
        <h2>Satya.<span>Report</span></h2>

        <div class="nav-links">
          <a href="#case-studies">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#portfolio">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section class="hero-content">
        <div class="hero-text">
          <p class="tag">Candidate Intelligence Report</p>

          <h1>
            Hi,<br>
            I’m <span>Satya.</span>
          </h1>

          <h2>Data storyteller turning raw data into decisions.</h2>

          <p>
            I build dashboards, SQL pipelines, and analytics reports that help teams
            understand problems, identify patterns, and make better business decisions.
          </p>

          <div class="hero-buttons">
            <a href="#case-studies" class="primary-btn">View Case Studies</a>
            <a href="/SATYA_PULIVARTHI_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              class="secondary-btn"
            >
           View Resume</a>
          </div>
        </div>

        <div class="avatar-card">
          <div class="avatar">👩‍💻</div>

          <p class="speech">
            Every dataset has a story — let me show you mine.
          </p>

          <div class="mini-metrics">
            <div>
              <strong>5</strong>
              <span>Case Studies</span>
            </div>
            <div>
              <strong>50k+</strong>
              <span>Records Processed</span>
            </div>
            <div>
              <strong>40%</strong>
              <span>Faster Refresh</span>
            </div>
          </div>
        </div>
      </section>
    </header>

    <section id="case-studies" class="section">
      <h2>Case Studies</h2>
      <p class="case-study-scroll-hint">
        Scroll to explore →
      </p>
        <div class="case-studies-grid">
          ${caseStudies.map(CaseStudyCard).join("")}
        </div>
    </section>

    <section id="skills" class="section">
      <h2>Technical Stack</h2>
      <p>
      The technologies I use to transform raw data into business insights.
      </p>
      <div class="skills-grid">

      ${skillGroups.map(SkillCard).join("")}

      </div>

      </section>
    </section>

    <section id="contact" class="section">
      <h2>Contact</h2>    
      <div class="contact-card">
        <span class="section-label">Let’s Connect</span>
        <h2>Have a data problem worth solving?</h2>
        <p>
          I’m currently exploring data analyst, business intelligence,
          SQL developer, and analytics engineering opportunities.
        </p>

        <div class="contact-actions">
          <a
            href="mailto:satyapulivarthi04@gmail.com"
            class="contact-primary-button"
          >
            Email Me
          </a>

          <a
            href="https://www.linkedin.com/in/satya-pulivarthi/"
            target="_blank"
            rel="noopener noreferrer"
            class="contact-secondary-button"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
    
  </main>
`

startAnimation()