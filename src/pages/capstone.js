
export function capstonePage() {
  const base = import.meta.env.BASE_URL;

  const projects = [
    // Add your capstone project here when ready.
  ];

  return `
    <section class="page-hero container">
      <p class="eyebrow">06 / CAPSTONE</p>

      <h1>
        Researching ideas.<br />
        <span class="accent-text">Creating impact.</span>
      </h1>

      <p class="hero-description">
        Bringing together research, analytical thinking
        and technical skills to investigate complex problems
        and develop practical solutions.
      </p>
    </section>

    <section class="project-section container">
      <p class="eyebrow">SELECTED PROJECTS</p>
      <h2>Research & implementation</h2>

      <div class="project-list">
        ${projects.length > 0
          ? projects.map(project => `
            <a class="project-item"
               href="${base}pages/capstone/${project.url}">

              <div>
                <span class="project-category">
                  ${project.category}
                </span>

                <h3>${project.title}</h3>

                <p>${project.description}</p>
              </div>

              <span class="project-arrow">↗</span>
            </a>
          `).join('')
          : `
            <div class="project-item">
              <div>
                <span class="project-category">COMING SOON</span>
                <h3>Capstone Project</h3>
                <p>Project details will be added soon.</p>
              </div>
            </div>
          `
        }
      </div>
    </section>
  `;
}
