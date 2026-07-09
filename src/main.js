import './style.css'

document.querySelector('#app').innerHTML = `
  <section class="loading-screen" id="loadingScreen">
    <div class="terminal">
      <p>> Initializing Satya.Report...</p>
      <p>> Connecting to candidate dataset...</p>
      <p>> Loading skills: SQL, Python, Power BI...</p>
      <p>> Loading projects...</p>
      <p>> Generating recruiter report...</p>
      <h2>Analysis Complete ✓</h2>
    </div>
  </section>

  <main class="portfolio hidden" id="portfolio">  
  <header class="hero">
    <nav>
      <h2>Satya.Report</h2>
      <a href="#projects">Projects</a>
      <a href="#skills">Skills</a>
      <a href="#contact">Contact</a>
    </nav>
    <section class="hero-content">
      <div>
        <p class="tag">Analyzing dataset:  </p>
        <h1> Satya Pulivarthi</h1>
        <h2> Data Analyst</h2>
        <p>I turn raw data into clear insights, dashboards, and business decisions.</p>
        <button onclick="scrollToProjects()">View My Analysis</button>
      </div>
            <div class="avatar-card">
                <div class="avatar">👩‍💻</div>
                <p class="speech">Hi recruiter👋, I’m Satya. Let me present my data story.</p>
            </div>
        </section>
    </header> 

    <section class="section">
        <h2>Profile Summary</h2>
        <div class="profile-grid">
            <div class="card">Location: Houston, Texas</div>
            <div class="card">Target Role: Data Analyst</div>
            <div class="card">Focus: Insights and Dashboards</div>
            <div class="card">Mindset: Curious Problem Solver</div>
        </div>
    </section>
    
    <section class="section" id="skills">
        <h2>Skills Dashboard</h2>
        <div class="skill">
            <span>SQL</span>
            <div><p style="width: 85%"></p></div>
        </div>
        <div class="skill">
            <span>Excel</span>
            <div><p style="width: 90%"></p></div>
        </div>

        <div class="skill">
            <span>Python</span>
            <div><p style="width: 75%"></p></div>
        </div>

        <div class="skill">
            <span>Power BI / Tableau</span>
            <div><p style="width: 80%"></p></div>
        </div>
    </section>

    <section class="section" id="projects">
        <h2>Project Insights</h2>

        <div class="projects">
            <div class="project-card">
                <h3>Sales Dashboard</h3>
                <p><strong>Question:</strong> Why are sales changing?</p>
                <p><strong>Tools:</strong> Excel, SQL, Power BI</p>
                <p><strong>Insight:</strong> Found top products and weak regions.</p>
            </div>

            <div class="project-card">
                <h3>Customer Churn Analysis</h3>
                <p><strong>Question:</strong> Why do customers leave?</p>
                <p><strong>Tools:</strong> Python, Pandas, Tableau</p>
                <p><strong>Insight:</strong> Identified high-risk customer groups.</p>
            </div>

            <div class="project-card">
                <h3>Student Performance Analysis</h3>
                <p><strong>Question:</strong> What affects performance?</p>
                <p><strong>Tools:</strong> Python, Excel</p>
                <p><strong>Insight:</strong> Compared study time, attendance, and scores.</p>
            </div>
        </div>
    </section>

    <section class="section contact" id="contact">
        <h2>Contact</h2>
        <p>Want someone who can make data simple and useful?</p>
        <a href="mailto:your-email@example.com">Email Me</a>
    </section>
  </main>
`
setTimeout(() => {
  document.getElementById('loadingScreen').classList.add('hidden')
  document.getElementById('portfolio').classList.remove('hidden')
}, 4000)