
export function aiAutomationPage() {
  const base = import.meta.env.BASE_URL;

  const projects = [
    {
      category: 'WORKFLOW AUTOMATION',
      title: 'Automating Onboarding Pipeline Project',
      description: 'Automating onboarding processes to streamline workflows, reduce repetitive tasks and improve operational efficiency.',
      url: 'onboarding-automation/',
    },
    {
      category: 'RETRIEVAL-AUGMENTED GENERATION · AI',
      title: 'Driving Theory Handbook RAG Application',
      description: 'Building a retrieval-augmented generation application to retrieve relevant information from the driving theory handbook and provide context-aware answers.',
      url: 'driving-theory-rag/',
    },
  ];

  return `
    <section class="page-hero container">
      <p class="eyebrow">05 / AI & AUTOMATION</p>

      <h1>
        Smarter processes.<br />
        <span class="accent-text">Intelligent solutions.</span>
      </h1>

      <p class="hero-description">
        Exploring how artificial intelligence and automation
        can streamline workflows, improve efficiency and
        solve practical business problems.
      </p>
    </section>

    <section class="project-section container">
      <p class="eyebrow">SELECTED PROJECTS</p>
      <h2>Automation & applications</h2>

      <div class="project-list">
        ${projects.map(project => `
          <a class="project-item"
             href="${base}pages/ai-automation/${project.url}">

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
