
import {
  pdfViewer,
  downloadButton,
} from '../components/media-viewers.js';

export function resumePage() {
  return `
    <section class="page-hero container">
      <p class="eyebrow">CAREER & EXPERIENCE</p>
      <h1>My <span class="accent-text">Resume.</span></h1>
      <p class="hero-description">
        An overview of my education, experience, technical skills
        and professional interests.
      </p>

      ${pdfViewer({
        file: 'documents/resume.pdf',
        title: 'My Resume',
        height: '1000px',
      })}

      ${downloadButton({
        file: 'documents/resume.pdf',
        label: 'Download Resume (PDF)',
      })}
    </section>
  `;
}