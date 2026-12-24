
const base = import.meta.env.BASE_URL

const links = {
  home: base,
  resume: `${base}pages/resume/`,
  about: `${base}pages/about/`,
  dataScience: `${base}pages/data-science/`,
  finance: `${base}pages/finance/`,
  football: `${base}pages/football/`,
  aiAutomation: `${base}pages/ai-automation/`,
  capstone: `${base}pages/capstone/`,
  photography: `${base}pages/photography/`,
}

export function createNavigation(activePage = 'home') {
  const projectPages = [
    'dataScience',
    'finance',
    'football',
    'aiAutomation',
    'capstone',
    'photography',
  ]

  const isProjectPage = projectPages.includes(activePage)

  return `
    <header class="site-header">
      <nav class="navigation container">

        <a class="brand" href="${links.home}">
          <img
            class="brand-avatar"
            src="${base}images/profile.jpg"
            alt="Profile photo"
          />
          <span class="brand-name">Kinson</span>
        </a>

        <div class="nav-links">

          <a href="${links.home}"
             class="nav-link ${activePage === 'home' ? 'active' : ''}">
            Home
          </a>

          <details class="projects-dropdown">
            <summary class="nav-link ${isProjectPage ? 'active' : ''}">
              Projects <span class="dropdown-arrow"></span>
            </summary>

            <div class="dropdown-menu">
              <a href="${links.dataScience}">Data Science & ML</a>
              <a href="${links.finance}">Finance & Investment</a>
              <a href="${links.football}">Football Analytics</a>
              <a href="${links.aiAutomation}">AI & Automation</a>
              <a href="${links.capstone}">Capstone</a>
              <a href="${links.photography}">Photography</a>
            </div>
          </details>

          <a href="${links.resume}"
             class="nav-link ${activePage === 'resume' ? 'active' : ''}">
            Resume
          </a>

          <a href="${links.about}"
             class="nav-link ${activePage === 'about' ? 'active' : ''}">
            About
          </a>

        </div>

        <a class="nav-contact" href="mailto:your.email@example.com">
          Get in touch <span>↗</span>
        </a>

      </nav>
    </header>
  `
}
