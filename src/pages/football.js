
export function footballPage() {
  const base = import.meta.env.BASE_URL;

  const projects = [
    {
      category: 'HACKATHON · FOOTBALL ANALYTICS',
      title: 'Barcelona Hackathon',
      description: 'Applying data analysis and problem-solving to football-related challenges through collaborative development.',
      url: 'barcelona-hackathon/',
    },
    {
      category: 'FANTASY PREMIER LEAGUE · DATA ANALYTICS',
      title: 'FPL Dashboard',
      description: 'Developing a dashboard to analyse Fantasy Premier League player performance, team statistics and gameweek trends.',
      url: 'fpl-dashboard/',
    },
  ];

  return `
    <section class="page-hero container">
      <p class="eyebrow">03 / FOOTBALL ANALYTICS</p>
      <h1>Beyond the pitch.<br />
        <span class="accent-text">Into the data.</span>
      </h1>
      <p class="hero-description">
        Combining an interest in football tactics with data analysis
        to understand players, teams and performance.
      </p>
    </section>

    <section class="project-section container">
      <p class="eyebrow">SELECTED PROJECTS</p>
      <h2>Football analysis</h2>

      <div class="project-list">
        ${projects.map(project => `
          <a class="project-item"
             href="${base}pages/football/${project.url}">
            <div>
              <span class="project-category">${project.category}</span>
              <h3>${project.title}</h3>
              <p>${project.description}</p>
            </div>
            <span class="project-arrow">↗</span>
          </a>
        `).join('')}
      </div>
    </section>
  `;
}
