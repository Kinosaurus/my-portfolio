
export function resumePage() {
  return `
    <section class="page-hero container">
      <p class="eyebrow">CAREER & EXPERIENCE</p>
      <h1>My <span class="accent-text">Resume.</span></h1>
      <p class="hero-description">
        An overview of my education, experience, technical skills
        and professional interests.
      </p>

      <a class="button-primary"
         href="${import.meta.env.BASE_URL}documents/resume.pdf"
         target="_blank">
        View resume ↗
      </a>
    </section>
  `
}
