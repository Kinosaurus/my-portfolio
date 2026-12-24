
export function homePage() {
  const base = import.meta.env.BASE_URL

  return `
    <section class="hero container">
      <div class="hero-content">
        <p class="eyebrow">
          PORTFOLIO — DATA, FINANCE, SPORT & TECHNOLOGY
        </p>

        <h1>
          Different fields.<br />
          <span>One common language:</span><br />
          <span class="accent-text">data.</span>
        </h1>

        <p class="hero-description">
          I'm an aspiring data analyst exploring the intersections
          of technology, finance and sport. I enjoy turning complex
          information into meaningful insights — from understanding
          financial markets to uncovering patterns in football,
          building predictive models and automating processes.
        </p>

        <div class="hero-actions">
          <a class="button-primary" href="#explore">
            Explore my work <span>↘</span>
          </a>
          <a class="button-secondary" href="mailto:your.email@example.com">
            Get in touch <span>↗</span>
          </a>
        </div>
      </div>

      <div class="hero-side">
        <div class="hero-index">01 / 06</div>
        <div class="hero-side-line"></div>
        <p>Curiosity across disciplines.<br />Clarity through analysis.</p>
      </div>
    </section>

    <section class="discipline-section container" id="explore">
      <div class="section-heading">
        <div>
          <p class="eyebrow">WHAT I'M EXPLORING</p>
          <h2>Areas of interest<span class="accent-text">.</span></h2>
        </div>
        <p class="section-note">
          Different disciplines.<br />
          A shared interest in solving problems.
        </p>
      </div>

      <div class="discipline-grid">

        <a class="discipline-card data-card"
           href="${base}pages/data-science/">
          <span class="card-number">01</span>
          <span class="card-symbol">⌘</span>
          <h3>Data Science<br />& Machine Learning</h3>
          <p>Building models, exploring patterns and extracting insights.</p>
          <span class="card-link">Explore projects ↗</span>
        </a>

        <a class="discipline-card finance-card"
           href="${base}pages/finance/">
          <span class="card-number">02</span>
          <span class="card-symbol">↗</span>
          <h3>Finance &<br />Investment</h3>
          <p>Valuation, financial modelling and understanding business fundamentals.</p>
          <span class="card-link">Explore projects ↗</span>
        </a>

        <a class="discipline-card football-card"
           href="${base}pages/football/">
          <span class="card-number">03</span>
          <span class="card-symbol">◎</span>
          <h3>Football<br />Analytics</h3>
          <p>Using data to explore players, tactics and the game itself.</p>
          <span class="card-link">Explore projects ↗</span>
        </a>

        <a class="discipline-card ai-card"
           href="${base}pages/ai-automation/">
          <span class="card-number">04</span>
          <span class="card-symbol">✳</span>
          <h3>AI &<br />Automation</h3>
          <p>Applying intelligent systems and automation to improve workflows.</p>
          <span class="card-link">Explore projects ↗</span>
        </a>

        <a class="discipline-card capstone-card"
           href="${base}pages/capstone/">
          <span class="card-number">05</span>
          <span class="card-symbol">⌘</span>
          <h3>Capstone</h3>
          <p>Bringing research, technical skills and problem-solving together.</p>
          <span class="card-link">Explore projects ↗</span>
        </a>

        <a class="discipline-card photography-card"
           href="${base}pages/photography/">
          <span class="card-number">06</span>
          <span class="card-symbol">▧</span>
          <h3>Photography</h3>
          <p>Documenting places, people and moments through a different lens.</p>
          <span class="card-link">Explore photographs ↗</span>
        </a>

      </div>
    </section>

    <section class="closing-section container">
      <p class="eyebrow">A LITTLE MORE ABOUT ME</p>
      <div class="closing-content">
        <h2>
          Always learning.<br />
          Always looking for<br />
          a different perspective.
        </h2>
        <a class="button-secondary"
           href="${base}pages/about/">
          More about me ↗
        </a>
      </div>
    </section>
  `
}
