// Shared helpers. Both pages load data.js first, then this file.

const all = [...projects, ...playground];

const NEW_DAYS = 45;       // updated this recently: gets a "new" label
const LATEST_DAYS = 90;    // updated this recently: shows up in the "Latest" strip
const OLD_DAYS = 365;      // not updated for this long: goes into "Older things"

// Cover colours, picked by position so a project always keeps its colour
const covers = ["var(--pink-light)", "var(--lavender)", "var(--peach)", "var(--pink)"];

// "Dömpi" becomes "dompi", "Tic-Tac-Toe" becomes "tic-tac-toe"
function slugOf(project) {
  return project.name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function hasPage(project) {
  return Boolean(project.about);
}

function daysSince(dateText) {
  return Math.floor((Date.now() - new Date(dateText)) / 86400000);
}

function timeAgo(dateText) {
  const days = daysSince(dateText);
  if (days < 1) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  if (days < 365) {
    const months = Math.floor(days / 30);
    return months === 1 ? "1 month ago" : `${months} months ago`;
  }
  const years = Math.floor(days / 365);
  return years === 1 ? "1 year ago" : `${years} years ago`;
}

function isNew(project) {
  return !project.paused && daysSince(project.updated) <= NEW_DAYS;
}

function isOld(project) {
  return !project.pinned && daysSince(project.updated) > OLD_DAYS;
}

// The first thing a visitor can do with it decides the label
function statusOf(project) {
  if (project.paused) return "paused";
  if (project.live) return "live";
  if (project.download) return "download";
  if (project.repo) return "open source";
  return "private";
}

function actionsHtml(project) {
  let html = "";
  if (project.live) {
    html += `<a class="btn btn-pink" href="${project.live}" target="_blank" rel="noopener">Open</a>`;
  }
  if (project.download) {
    html += `<a class="btn btn-pink" href="${project.download}" download>Download</a>`;
  }
  if (project.repo) {
    html += `<a class="btn" href="${project.repo}" target="_blank" rel="noopener">Code</a>`;
  }
  return html;
}

function coverHtml(project, big) {
  const color = covers[all.indexOf(project) % covers.length];
  const inside = project.image
    ? `<img src="${project.image}" alt="">`
    : `<span>${project.name[0]}</span>`;
  return `<div class="cover ${big ? "cover-big" : ""}" style="--cover: ${color}">${inside}</div>`;
}

function makeCard(project, withCover) {
  const status = statusOf(project);
  const newChip = isNew(project) ? '<span class="status status-new">new</span>' : "";
  const title = hasPage(project)
    ? `<a href="project.html#${slugOf(project)}">${project.name}</a>`
    : project.name;
  const details = hasPage(project)
    ? `<a class="btn" href="project.html#${slugOf(project)}">Details</a>`
    : "";

  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    ${withCover ? coverHtml(project, false) : ""}
    <div class="card-body">
      <div class="card-top">
        <h3>${title}</h3>
        <span class="chips">
          ${newChip}
          <span class="status status-${status.replace(" ", "-")}">${status}</span>
        </span>
      </div>
      <p>${project.text}</p>
      <ul class="tags">${project.tags.map((tag) => `<li>#${tag}</li>`).join("")}</ul>
      <div class="card-actions">${details}${actionsHtml(project)}</div>
    </div>
  `;
  return card;
}

function fillGrid(id, list, withCover) {
  const grid = document.getElementById(id);
  list.forEach((project) => grid.appendChild(makeCard(project, withCover)));
}