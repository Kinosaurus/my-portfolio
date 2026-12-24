export function dataSciencePage() {
  const base = import.meta.env.BASE_URL;

  const projects = [
    {
      category: 'DATA & BUSINESS ANALYTICS',
      title: 'Data and Business Analytics Project',
      description: 'Applying data analytics to uncover business insights and support data-driven decision-making.',
      url: 'data-business-analytics/',
    },
    {
      category: 'PREDICTIVE MODELLING',
      title: "Predicting Car Customers' Choice of Safety Features",
      description: 'Using predictive modelling to understand customer preferences for vehicle safety features.',
      url: 'car-safety-features/',
    },
    {
      category: 'OPERATIONS RESEARCH · OPTIMISATION',
      title: 'Flight Route Scheduling Optimisation Project',
      description: 'Applying optimisation techniques to develop efficient flight scheduling and route allocation solutions.',
      url: 'flight-route-optimisation/',
    },
    {
      category: 'HACKATHON · DATA SCIENCE',
      title: 'Nebula Hackathon',
      description: 'Developing a data-driven solution through collaborative problem-solving and technical experimentation.',
      url: 'nebula-hackathon/',
    },
  ];

  return `
    <section class="page-hero container">
      <p class="eyebrow">01 / DATA SCIENCE & MACHINE LEARNING</p>

      <h1>
        Finding patterns.<br />
        <span class="accent-text">Building models.</span>
      </h1>

      <p class="hero-description">
        Exploring data analytics, predictive modelling,
        optimisation and data-driven problem solving.
      </p>
    </section>

    <section class="project-section container">
      <p class="eyebrow">SELECTED PROJECTS</p>
      <h2>Analytics & experiments</h2>

      <div class="project-list">
        ${projects.map(project => `
          <a class="project-item"
             href="${base}pages/data-science/${project.url}">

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