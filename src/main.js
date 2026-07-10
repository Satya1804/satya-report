import './style.css'
import { startAnimation } from './components/terminal'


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
          <a href="#summary">Summary</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section class="hero-content">
        <div class="hero-text">
          <p class="tag">Candidate Dataset: Satya Pulivarthi</p>
          <h1>Hi Recruiter,<br>I'm <span>Satya.</span></h1>
          <h2>Let me walk you through my data story.</h2>
          <p>
            I transform raw data into meaningful insights,
            dashboards, and business impact.
          </p>

          <div class="hero-buttons">
            <button>View My Analysis</button>
            <button class="secondary-btn">Download Resume</button>
          </div>
        </div>

        <div class="avatar-card">
          <div class="avatar">👩‍💻</div>
          <p class="speech">
            Hi recruiter, I’m Satya. Let me present my data story.
          </p>
        </div>
      </section>
    </header>
  </main>
`



startAnimation()