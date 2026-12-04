export function CaseStudyCard({
  title,
  category,
  description,
  tools,
  image,
  link,
  linkText,
  projectMark
}) {
  return `
    <article class="case-study-card">
      <div class="case-study-image-wrapper">
        ${image
          ? `<img src="${image}" alt="${title}" class="case-study-image" />`
          : `<div class="project-placeholder" aria-label="${title}">${projectMark || "DATA"}</div>`}
      </div>

      <div class="case-study-content">
        <span class="case-study-category">
          ${category}
        </span>

        <h3>${title}</h3>

        <p>${description}</p>

        <div class="case-study-tools">
          ${tools
            .map(tool => `<span>${tool}</span>`)
            .join("")}
        </div>

        <a
          href="${link}"
          class="case-study-link"
          ${link.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}
        >
          ${linkText} ↗
        </a>
      </div>
    </article>
  `
}
