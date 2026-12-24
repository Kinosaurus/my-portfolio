export function createProjectLayout({
  category,
  title,
  subtitle,
  tags = [],
  overview,
  backUrl,
  backLabel,
  sections = [],
}) {
  return `
    <!-- PROJECT HEADER -->
    <section class="project-hero container">

      <a class="back-link" href="${backUrl}">
        ← Back to ${backLabel}
      </a>

      <p class="eyebrow">${category}</p>

      <h1>${title}</h1>

      <p class="project-subtitle">${subtitle}</p>

      <div class="project-tags">
        ${tags.map(tag => `<span>${tag}</span>`).join('')}
      </div>

      <div class="project-overview">
        <p class="eyebrow">PROJECT OVERVIEW</p>
        <p>${overview}</p>
      </div>

    </section>


    <!-- PROJECT CONTENT -->
    <section class="project-body container">

      <!-- LEFT SIDEBAR -->
      <aside class="project-sidebar">

        <p class="eyebrow">CONTENTS</p>

        <nav>
          ${sections.map((section, index) => `
            <a href="#${section.id}">
              ${String(index + 1).padStart(2, '0')}
              — ${section.navTitle}
            </a>
          `).join('')}
        </nav>

      </aside>


      <!-- MAIN CONTENT -->
      <div class="project-content">

        ${sections.map(section => `
          <section class="case-section" id="${section.id}">

            <p class="eyebrow">${section.eyebrow || ''}</p>

            <h2>${section.title}</h2>

            <div class="section-content">
              ${section.content}
            </div>

          </section>
        `).join('')}

      </div>

    </section>
  `;
}