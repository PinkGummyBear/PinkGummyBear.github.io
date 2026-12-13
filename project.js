// The project page. One template for every project: the address decides which one
// it shows, for example project.html#mous. Needs data.js and site.js first.

const page = document.getElementById("project");

function show() {
  const slug = location.hash.slice(1);
  const project = all.find((item) => hasPage(item) && slugOf(item) === slug);

  if (!project) {
    document.title = "Not found | PinkGummyBear";
    page.innerHTML = `
      <a class="back" href="index.html#projects">&larr; All projects</a>
      <h1 class="page-title">Nothing here</h1>
      <p>There is no project with that name.</p>
    `;
    return;
  }

  document.title = `${project.name} | PinkGummyBear`;

  const others = projects.filter((item) => item !== project);

  page.innerHTML = `
    <a class="back" href="index.html#projects">&larr; All projects</a>

    <div class="project-head">
      ${coverHtml(project, true)}
      <div>
        <h1 class="page-title">${project.name}</h1>
        <p class="chips">
          ${isNew(project) ? '<span class="status status-new">new</span>' : ""}
          <span class="status status-${statusOf(project).replace(" ", "-")}">${statusOf(project)}</span>
          <span class="updated">updated ${timeAgo(project.updated)}</span>
        </p>
        <p class="about">${project.about}</p>
        <div class="card-actions">${actionsHtml(project)}</div>
      </div>
    </div>

    <h2>What it does</h2>
    <ul class="features">${project.features.map((feature) => `<li>${feature}</li>`).join("")}</ul>

    <h2>Built with</h2>
    <ul class="tags">${project.tags.map((tag) => `<li>#${tag}</li>`).join("")}</ul>

    <h2>More projects</h2>
    <div class="grid grid-small" id="more-grid"></div>
  `;

  fillGrid("more-grid", others, false);
}

show();
window.addEventListener("hashchange", show);