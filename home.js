// The home page. Needs data.js and site.js to be loaded before it.

// ---------- project grids ----------

fillGrid("projects-grid", projects, true);

const current = playground.filter((project) => !isOld(project));
const older = playground.filter(isOld);

fillGrid("playground-grid", current, false);

// Old things are not deleted, they just move into a box that starts closed
const olderBox = document.getElementById("older");
if (older.length === 0) {
  olderBox.hidden = true;
} else {
  document.getElementById("older-title").textContent = `Older things (${older.length})`;
  fillGrid("older-grid", older, false);
}

// ---------- the "Latest" strip ----------

const latest = all
  .filter((project) => daysSince(project.updated) <= LATEST_DAYS)
  .sort((a, b) => new Date(b.updated) - new Date(a.updated))
  .slice(0, 3);

const latestList = document.getElementById("latest-list");

if (latest.length === 0) {
  document.getElementById("latest").hidden = true;
}

latest.forEach((project) => {
  const item = document.createElement("li");
  const name = hasPage(project)
    ? `<a href="project.html#${slugOf(project)}">${project.name}</a>`
    : project.name;
  item.innerHTML = `${name} <span>updated ${timeAgo(project.updated)}</span>`;
  latestList.appendChild(item);
});

// ---------- the sleepy bear ----------
// After a few quiet seconds the bear nods off. Any movement wakes it up.

const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mascot = document.getElementById("mascot");
let nap;

function wake() {
  clearTimeout(nap);
  if (mascot.classList.contains("sleepy")) {
    mascot.classList.remove("sleepy");
    mascot.classList.add("startled");
    setTimeout(() => mascot.classList.remove("startled"), 600);
  }
  nap = setTimeout(() => mascot.classList.add("sleepy"), 6000);
}

if (!calm) {
  ["pointermove", "pointerdown", "keydown", "scroll"].forEach((name) => {
    window.addEventListener(name, wake, { passive: true });
  });
  wake();
}