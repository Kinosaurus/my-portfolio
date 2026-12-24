
export function financePage() {
  const base = import.meta.env.BASE_URL;

  const projects = [
    {
      category: 'EQUITY VALUATION · DCF',
      title: 'FormFactor — Intrinsic Valuation',
      description: 'FCFF valuation, reinvestment analysis, operating lease adjustments and reverse DCF.',
      url: 'formfactor-valuation/',
    },
    {
      category: 'EQUITY RESEARCH · FUNDAMENTAL ANALYSIS',
      title: 'iFAST Equity Research Report',
      description: 'Evaluating business performance, financial fundamentals and investment potential.',
      url: 'ifast-equity-research/',
    },
    {
      category: 'EQUITY RESEARCH · CONSUMER GOODS',
      title: 'Asahi Group Equity Research Report',
      description: 'Analysing financial performance, business fundamentals and valuation opportunities.',
      url: 'asahi-equity-research/',
    },
  ];

  return `
    <section class="page-hero container">
      <p class="eyebrow">02 / FINANCE & INVESTMENT</p>

      <h1>
        Understanding businesses.<br />
        <span class="accent-text">Valuing opportunities.</span>
      </h1>

      <p class="hero-description">
        Exploring financial markets through valuation,
        financial modelling and fundamental research.
      </p>
    </section>

    <section class="project-section container">
      <p class="eyebrow">SELECTED PROJECTS</p>
      <h2>Financial research & valuation</h2>

      <div class="project-list">
        ${projects.map(project => `
          <a class="project-item"
             href="${base}pages/finance/${project.url}">

            <div>
              <span class="project-category">
                ${project.category}
              </span>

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
