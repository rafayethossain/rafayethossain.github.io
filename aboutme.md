---
layout: page
title: About Me
permalink: /aboutme
---

<style>
.aboutme-modern {
  max-width: 700px;
  margin: 2rem auto;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  padding: 2.5rem 2rem 2rem 2rem;
  font-family: var(--body-font);
}
.aboutme-modern .avatar {
  text-align: center;
  margin-bottom: 1.5rem;
}
.aboutme-modern .avatar img {
  width: 110px;
  height: 110px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: var(--shadow-sm);
  margin-bottom: 1.2rem;
  border: 2px solid var(--color-border);
  background: var(--color-surface);
}
.aboutme-modern h2 {
  font-family: var(--header-font);
  font-size: 2.2rem;
  font-weight: 800;
  color: var(--color-text-main);
  text-align: center;
  margin-bottom: 0.3rem;
}
.aboutme-modern .subtitle {
  text-align: center;
  color: var(--color-accent);
  font-size: 1.15em;
  font-weight: 600;
  margin-bottom: 0.7em;
}
.aboutme-modern blockquote {
  border-left: 4px solid var(--color-accent);
  background: var(--color-surface-alt);
  color: var(--color-text-main);
  font-size: 1.1rem;
  margin: 1.5rem 0;
  padding: 1rem 1.5rem;
  text-align: center;
  font-style: italic;
}
.aboutme-modern .section {
  margin: 2rem 0 1.5rem 0;
}
.aboutme-modern .aboutme-heading {
  margin: 0 0 0.75rem;
  font-size: 1.1rem;
  font-family: var(--body-font);
  font-weight: 700;
  color: var(--color-heading);
}
.aboutme-modern ul {
  margin-left: 1.2rem;
  margin-bottom: 1.2rem;
}
.aboutme-modern li {
  margin-bottom: 0.5rem;
  line-height: 1.7;
}
.aboutme-modern .highlight {
  color: var(--color-link);
  font-weight: 600;
}
.aboutme-modern .social {
  text-align: center;
  margin: 2.5rem 0 1.5rem 0;
}
.aboutme-modern .social a {
  margin: 0 0.5em;
  text-decoration: none;
  display: inline-block;
}
.aboutme-modern .closing {
  text-align: center;
  color: var(--color-text-muted);
  font-size: 1rem;
  margin-top: 2rem;
}
.aboutme-modern .closing p { margin: 0 0 0.75rem; }
.aboutme-modern .aboutme-contact {
  display: inline-block;
  padding: 0.7rem 1.2rem;
  border-radius: var(--radius-sm);
  background: var(--color-button-bg);
  color: var(--color-button-text);
  font-weight: 700;
  text-decoration: none;
}
.aboutme-modern .aboutme-contact:hover,
.aboutme-modern .aboutme-contact:focus {
  background: var(--color-button-bg-hover);
  color: var(--color-button-text);
  text-decoration: none;
}
@media (max-width: 600px) {
  .aboutme-modern { padding: 1.25rem 1rem; margin: 1rem auto; }
  .aboutme-modern h2 { font-size: 1.7rem; }
}
</style>

<div class="aboutme-modern">
  <div class="avatar">
    <img src="{{ '/assets/img/my-avatar.png' | relative_url }}" alt="Rafayet Hossain" loading="lazy">
  </div>
  <h2>Rafayet Hossain</h2>
  <div class="subtitle">
    Business Systems Analyst &nbsp;|&nbsp; Project Manager &nbsp;|&nbsp; SQA Engineer
  </div>

  <blockquote>
    "Empowering organizations to bridge the gap between business and technology."
  </blockquote>

  <div class="section">
    I am passionate about driving digital transformation and delivering value through technology. With a strong background in business analysis, project management, and software quality assurance, I help organizations turn ideas into impactful solutions.
  </div>

  <div class="section">
    <h3 class="aboutme-heading">What I do</h3>
    <ul>
      <li><span class="highlight">Business Analysis</span>: Requirements gathering, process improvement, stakeholder management</li>
      <li><span class="highlight">Project Management</span>: Agile & Waterfall, planning, risk management, team leadership</li>
      <li><span class="highlight">Software Quality Assurance</span>: Test planning, automation, defect management</li>
      <li><span class="highlight">Technical Writing</span>: Documentation, user guides, knowledge sharing</li>
    </ul>
    I believe in continuous learning, collaboration, and making technology accessible to everyone. My approach is rooted in empathy, clear communication, and a drive for excellence.
  </div>

  <div class="social">
    <a href="https://www.linkedin.com/in/rafayethossain/" target="_blank" rel="noopener noreferrer">
      <img src="https://img.shields.io/badge/-LinkedIn-574A93?style=for-the-badge&logo=Linkedin&logoColor=white" alt="LinkedIn">
    </a>
    <a href="https://github.com/rafayethossain" target="_blank" rel="noopener noreferrer">
      <img src="https://img.shields.io/badge/-GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub">
    </a>
    <a href="mailto:rafayet13@gmail.com" target="_blank" rel="noopener noreferrer">
      <img src="https://img.shields.io/badge/-Gmail-c14438?style=for-the-badge&logo=Gmail&logoColor=white" alt="Gmail">
    </a>
  </div>

  <div class="closing">
    <p>Open to conversations about business analysis, project delivery, and quality.</p>
    <p><a class="aboutme-contact" href="mailto:rafayet13@gmail.com">Email me</a></p>
  </div>
</div>
