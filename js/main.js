const el = (tag, text, cls) => {
  const n = document.createElement(tag);
  if (text) n.textContent = text;
  if (cls) n.className = cls;
  return n;
};
PROJECTS.forEach((p, i) => {
  const card = el("article", "", "project p" + (i % 4));
  const visual = el("div", "", "visual");
  const showPreview = () => {
    visual.replaceChildren(...p.preview.map(t => el("span", t)), el("small", "Illustration, screenshot to come"));
  };
  if (p.image) {
    const img = el("img");
    img.src = p.image;
    img.alt = p.alt || "Screenshot of " + p.name;
    img.loading = "lazy";
    img.onerror = showPreview;
    visual.append(img);
  } else showPreview();

  const body = el("div");
  body.append(
    el("p", `Project ${String(i + 1).padStart(2, "0")}, ${p.status}`, "meta"),
    el("h3", p.name), el("p", p.summary),
    el("h4", "The question"), el("p", p.question, "question"),
    el("h4", p.status === "Completed" || p.demo || p.repo ? "What I built" : "Scope"), el("p", p.built),
    el("p", p.tech, "meta")
  );
  const links = el("p", "", "actions");
  [["Live demo", p.demo], ["GitHub repository", p.repo]].forEach(([label, url]) => {
    if (!url) return;
    const a = el("a", label);
    a.href = url;
    a.setAttribute("aria-label", `${label}: ${p.name}`);
    links.append(a);
  });
  if (!p.repo && !p.demo) links.append(el("span", "Not yet public", "todo"));
  body.append(links);
  card.append(visual, body);
  document.getElementById("project-list").append(card);
});
document.getElementById("year").textContent = new Date().getFullYear();
