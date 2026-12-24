
export function photographyPage() {
  const base = import.meta.env.BASE_URL;

  const collections = [
    {
      category: 'TRAVEL PHOTOGRAPHY',
      title: 'Iceland',
      description: 'A collection of landscapes, places and experiences captured across Iceland.',
      url: 'iceland/',
    },
  ];

  return `
    <section class="page-hero container">
      <p class="eyebrow">04 / PHOTOGRAPHY</p>

      <h1>
        Different places.<br />
        <span class="accent-text">Different perspectives.</span>
      </h1>

      <p class="hero-description">
        A visual collection of places, people and moments
        captured along the way.
      </p>
    </section>

    <section class="project-section container">
      <p class="eyebrow">PHOTO COLLECTIONS</p>
      <h2>Through the lens</h2>

      <div class="project-list">
        ${collections.map(collection => `
          <a class="project-item"
             href="${base}pages/photography/${collection.url}">

            <div>
              <span class="project-category">
                ${collection.category}
              </span>

              <h3>${collection.title}</h3>

              <p>${collection.description}</p>
            </div>

            <span class="project-arrow">↗</span>
          </a>
        `).join('')}
      </div>
    </section>
  `;
}
