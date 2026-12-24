
const base = import.meta.env.BASE_URL;

// ==========================================
// SHARED HELPERS
// ==========================================

function escapeHTML(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char]);
}

function localFile(file) {
  return `${base}${String(file).replace(/^\/+/, '')}`;
}


// ==========================================
// 1. PDF VIEWER
// ==========================================

export function pdfViewer({
  file,
  title = 'PDF Document',
  height = '750px',
}) {
  return `
    <div class="media-card">
      <div class="media-header">
        <span>${escapeHTML(title)}</span>
        <a href="${escapeHTML(localFile(file))}"
           target="_blank"
           rel="noopener noreferrer">
          Open PDF ↗
        </a>
      </div>

      <iframe
        src="${escapeHTML(localFile(file))}"
        width="100%"
        height="${escapeHTML(height)}"
        title="${escapeHTML(title)}"
        loading="lazy">
      </iframe>
    </div>
  `;
}


// ==========================================
// 2. VIDEO PLAYER
// ==========================================

export function videoPlayer({
  src,
  title = 'Project Video',
  poster = '',
  autoplay = false,
}) {
  return `
    <div class="media-card">
      <div class="media-header">
        ${escapeHTML(title)}
      </div>

      <video
        controls
        playsinline
        preload="metadata"
        ${autoplay ? 'autoplay muted' : ''}
        ${poster ? `poster="${escapeHTML(localFile(poster))}"` : ''}
        style="width:100%;display:block;background:#111;">
        <source src="${escapeHTML(localFile(src))}" type="video/mp4">
        Your browser does not support video playback.
      </video>
    </div>
  `;
}


// ==========================================
// 3. YOUTUBE EMBED
// ==========================================

export function youtubeEmbed({
  videoId,
  title = 'Project Video',
  height = '450px',
}) {
  return `
    <div class="media-card">
      <div class="media-header">
        ${escapeHTML(title)}
      </div>

      <iframe
        src="https://www.youtube-nocookie.com/embed/${escapeHTML(videoId)}"
        width="100%"
        height="${escapeHTML(height)}"
        title="${escapeHTML(title)}"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen>
      </iframe>
    </div>
  `;
}


// ==========================================
// 4. WEBSITE / DASHBOARD EMBED
// ==========================================

export function websiteEmbed({
  url,
  title = 'Live Project',
  height = '750px',
}) {
  return `
    <div class="media-card">
      <div class="media-header">
        <span>${escapeHTML(title)}</span>

        <a href="${escapeHTML(url)}"
           target="_blank"
           rel="noopener noreferrer">
          Open Website ↗
        </a>
      </div>

      <iframe
        src="${escapeHTML(url)}"
        width="100%"
        height="${escapeHTML(height)}"
        title="${escapeHTML(title)}"
        loading="lazy"
        allowfullscreen>
      </iframe>
    </div>
  `;
}


// ==========================================
// 5. IMAGE VIEWER
// ==========================================

export function imageViewer({
  src,
  title = 'Project Image',
  caption = '',
}) {
  return `
    <figure class="media-image">
      <img
        src="${escapeHTML(localFile(src))}"
        alt="${escapeHTML(title)}"
        loading="lazy">

      ${caption ? `
        <figcaption>${escapeHTML(caption)}</figcaption>
      ` : ''}
    </figure>
  `;
}


// ==========================================
// 6. IMAGE GALLERY
// ==========================================

export function imageGallery({
  images = [],
  columns = 2,
}) {
  return `
    <div class="media-gallery"
         style="--gallery-columns:${Math.max(1, Math.min(4, Number(columns) || 2))}">

      ${images.map(image => `
        <figure>
          <img
            src="${escapeHTML(localFile(image.src))}"
            alt="${escapeHTML(image.title || 'Project image')}"
            loading="lazy">

          ${image.caption ? `
            <figcaption>${escapeHTML(image.caption)}</figcaption>
          ` : ''}
        </figure>
      `).join('')}

    </div>
  `;
}


// ==========================================
// 7. DOWNLOAD BUTTON
// ==========================================

export function downloadButton({
  file,
  label = 'Download Document',
}) {
  return `
    <a class="media-button"
       href="${escapeHTML(localFile(file))}"
       download>
      ↓ ${escapeHTML(label)}
    </a>
  `;
}


// ==========================================
// 8. EXTERNAL PROJECT LINK
// ==========================================

export function externalProjectLink({
  url,
  label = 'View Project',
  description = '',
}) {
  return `
    <a class="external-project-link"
       href="${escapeHTML(url)}"
       target="_blank"
       rel="noopener noreferrer">

      <div>
        <strong>${escapeHTML(label)}</strong>
        ${description ? `
          <p>${escapeHTML(description)}</p>
        ` : ''}
      </div>

      <span>↗</span>
    </a>
  `;
}


// ==========================================
// 9. GITHUB REPOSITORY CARD
// ==========================================

export function githubCard({
  url,
  title = 'GitHub Repository',
  description = 'Explore the source code and implementation.',
}) {
  return `
    <a class="github-card"
       href="${escapeHTML(url)}"
       target="_blank"
       rel="noopener noreferrer">

      <div class="github-card-icon">
        GitHub
      </div>

      <div>
        <strong>${escapeHTML(title)}</strong>
        <p>${escapeHTML(description)}</p>
      </div>

      <span>↗</span>
    </a>
  `;
}


// ==========================================
// 10. POWERPOINT / ONLINE PRESENTATION
// ==========================================

export function presentationEmbed({
  url,
  title = 'Project Presentation',
  height = '600px',
}) {
  return `
    <div class="media-card">
      <div class="media-header">
        ${escapeHTML(title)}
        <a href="${escapeHTML(url)}"
           target="_blank"
           rel="noopener noreferrer">
          Open Presentation ↗
        </a>
      </div>

      <iframe
        src="${escapeHTML(url)}"
        width="100%"
        height="${escapeHTML(height)}"
        title="${escapeHTML(title)}"
        loading="lazy"
        allowfullscreen>
      </iframe>
    </div>
  `;
}


// ==========================================
// 11. AUDIO PLAYER
// ==========================================

export function audioPlayer({
  src,
  title = 'Project Audio',
}) {
  return `
    <div class="media-card audio-card">
      <div class="media-header">
        ${escapeHTML(title)}
      </div>

      <audio controls preload="metadata">
        <source src="${escapeHTML(localFile(src))}" type="audio/mpeg">
        Your browser does not support audio playback.
      </audio>
    </div>
  `;
}


// ==========================================
// 12. SIDE-BY-SIDE COMPARISON
// ==========================================

export function mediaComparison({
  left,
  right,
  leftTitle = 'Before',
  rightTitle = 'After',
}) {
  return `
    <div class="media-comparison">

      <figure>
        <img src="${escapeHTML(localFile(left))}"
             alt="${escapeHTML(leftTitle)}"
             loading="lazy">
        <figcaption>${escapeHTML(leftTitle)}</figcaption>
      </figure>

      <figure>
        <img src="${escapeHTML(localFile(right))}"
             alt="${escapeHTML(rightTitle)}"
             loading="lazy">
        <figcaption>${escapeHTML(rightTitle)}</figcaption>
      </figure>

    </div>
  `;
}


export function excelViewer({
  file,
  title = 'Excel Workbook',
  description = 'Download the workbook to explore the financial model.',
}) {
  const workbookUrl = `${base}${String(file).replace(/^\/+/, '')}`;

  return `
    <div class="media-card">
      <div class="media-header">
        <span>${escapeHTML(title)}</span>
        <a href="${escapeHTML(workbookUrl)}" download>
          Download Excel ↗
        </a>
      </div>
      <div style="padding: 24px;">
        <p>${escapeHTML(description)}</p>
        <a class="media-button"
           href="${escapeHTML(workbookUrl)}"
           download>
          ↓ Download .xlsx Workbook
        </a>
      </div>
    </div>
  `;
}
