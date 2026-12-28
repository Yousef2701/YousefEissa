const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
function el(tag, props = {}, ...kids) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids);
  return node;
}
const list = (items, cls) => el("ul", { className: cls || "" }, ...items.map(t => el("li", { textContent: t })));
const { profile } = DATA;

// Navigation
const menu = $("#menu"), nav = $("#nav");
const setMenu = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
menu.onclick = () => setMenu(!nav.classList.contains("open"));
nav.onclick = e => { if (e.target.closest("a")) setMenu(false); };
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); }
});
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  $$("#nav a[href]").forEach(a => a.hash === "#" + e.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
}), { rootMargin: "-40% 0px -55% 0px" });
$$("section").forEach(s => spy.observe(s));
if (profile.cvUrl) $$(".cv").forEach(a => { a.href = profile.cvUrl; a.hidden = false; });

// Skills
// Single-open accordion
DATA.skills.forEach(([title, text, tags], i) => {
  const content = Array.isArray(tags)
    ? tags.flatMap(([name, items]) => [el("h4", { textContent: name }), list(items, "tags")])
    : [list(tags.split(","), "tags")];
  const button = el("button", { type: "button", id: "skill" + i },
    el("span", { className: "ic" }), el("span", {}, el("em", { textContent: `0${i + 1} / ${Array.isArray(tags) ? tags.reduce((n, g) => n + g[1].length, 0) : tags.split(",").length} skills` }), el("strong", { textContent: title }), el("small", { textContent: text })));
  button.firstChild.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${[
    "M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM5 16v-4h14v4M12 12V8",
    "M3 9l13-6 3 6-13 6zM8 14v5H3M16 9l5 1",
    "M4 2h16v8H4zM4 14h16v8H4zM7 6h.01M7 18h.01",
    "M6 3h9l4 4v14H6zM9 12h7M9 16h7",
    "M8 6l-6 6 6 6M16 6l6 6-6 6"][i]}"/></svg>`;
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", "skills" + i);
  const region = el("div", { className: "acc-panel", id: "skills" + i }, el("div", {}, el("div", { className: "acc-body" }, ...content)));
  region.setAttribute("role", "region");
  region.setAttribute("aria-labelledby", "skill" + i);
  button.onclick = () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    $$("#skillList button").forEach(b => b.setAttribute("aria-expanded", open && b === button));
    // Closing a card above can push this one off screen.
    setTimeout(() => { if (open && button.getBoundingClientRect().top < 80) button.scrollIntoView({ block: "start" }); }, 350);
  };
  $("#skillList").append(el("article", { className: "card acc" }, el("h3", {}, button), region));
});

// Timeline
const jobs = DATA.experience;
const body = j => [
  el("p", { textContent: j.summary }),
  ...(j.projects || []).map(p => el("div", { className: p.main ? "job main" : "job" },
    el("h4", { textContent: p.main ? p.name + " (main project)" : p.name }), list(p.duties))),
  ...(j.duties ? [el("h4", { textContent: "Upcoming responsibilities" }), list(j.duties)] : [])
];
const details = j => [
  el("h3", { textContent: j.role }),
  el("p", { className: "co", textContent: j.company }), el("p", { className: "date", textContent: j.dates }),
  ...body(j)
];
let active = 0, lockedAt = null;
function select(i) {
  active = Math.max(0, Math.min(jobs.length - 1, i));
  $$("#timeline > li").forEach((li, n) => {
    li.className = n === active ? "on done" : n < active ? "done" : "";
    li.firstChild.setAttribute("aria-pressed", n === active);
  });
  $("#timeline").style.setProperty("--progress", (jobs.length > 1 ? active / (jobs.length - 1) * 100 : 100) + "%");
  $("#detail").replaceWith(el("div", { id: "detail", ariaLive: "polite" }, ...details(jobs[active])));
  $("#prev").disabled = active === 0;
  $("#next").disabled = active === jobs.length - 1;
}
const pick = i => { lockedAt = scrollY; select(i); };
jobs.forEach((j, i) => {
  const button = el("button", { type: "button", onclick: () => pick(i) },
    el("em", { textContent: "Stage 0" + (i + 1) }), el("strong", { textContent: j.role }), el("small", { className: "co", textContent: j.company }), el("small", { className: "date", textContent: j.dates }));
  const inline = el("div", { className: "inline" }, ...body(j));
  const item = el("li", {}, button, inline);
  if (j.upcoming) item.dataset.upcoming = "";
  $("#timeline").append(item);
});
$("#prev").onclick = () => pick(active - 1);
$("#next").onclick = () => pick(active + 1);
select(0);
// Scrolling updates the stage; a manual choice holds until the reader scrolls on.
const stages = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting || (lockedAt !== null && Math.abs(scrollY - lockedAt) < 200)) return;
  lockedAt = null;
  select($$("#timeline > li").indexOf(e.target));
}), { rootMargin: "-45% 0px -45% 0px" });
$$("#timeline > li").forEach(li => stages.observe(li));

// Projects
function openProject(p) {
  $("#dTitle").textContent = p.title;
  $("#dBody").replaceChildren(el("p", { className: "cat", textContent: p.category }), el("p", { textContent: p.description }),
    ...(p.importance ? [el("p", { className: "note", textContent: p.importance })] : []),
    el("h4", { textContent: "Key responsibilities and systems" }), list(p.scope));
  $("#dialog").showModal();
}
const placeholder = () => el("div", { className: "ph", textContent: "Project photo coming soon" });
const photo = p => el("figure", {}, p.image
  ? el("img", { src: p.image, alt: p.title + " project photo", loading: "lazy", width: 1200, height: 675, onerror() { this.replaceWith(placeholder()); } })
  : placeholder());
function showProjects(filter) {
  $("#projectList").replaceChildren(...DATA.projects.filter(p => filter === "All" || p.filters.includes(filter)).map(p =>
    el("article", { className: p.featured ? "card project featured" : "card project" },
      photo(p),
      el("div", { className: "body" },
        ...(p.featured ? [el("span", { className: "flag", textContent: "Featured main project" })] : []),
        el("p", { className: "cat", textContent: p.category }), el("h3", { textContent: p.title }), el("p", { textContent: p.description }),
        list(p.tags, "tags"),
        el("button", { type: "button", className: "btn alt", textContent: "View project details", onclick: () => openProject(p) })))));
  $$("#filters button").forEach(b => b.setAttribute("aria-pressed", b.textContent === filter));
}
["All", "Networking", "Low current", "Smart home", "CCTV"].forEach(f =>
  $("#filters").append(el("button", { className: "btn alt", textContent: f, onclick: () => showProjects(f) })));
showProjects("All");

// Services
let subject = "";
DATA.services.forEach(([title, text, items], i) => {
  const mark = el("span", { className: "svc" });
  mark.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${[
    "M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM5 16v-4h14v4M12 12V8",
    "M4 9h16M4 15h16M10 3L8 21M16 3l-2 18",
    "M3 7h18v10H3zM7 13v4M11 13v4M15 13v4",
    "M2 8.5a15 15 0 0120 0M5 12.5a10 10 0 0114 0M8.5 16a5 5 0 017 0M12 20h.01",
    "M12 2l10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5",
    "M6 2h9l5 5v15H6zM15 2v5h5M9 13h8M9 17h8"][i]}"/></svg>`;
  $("#serviceList").append(el("article", { className: "card" }, el("div", { className: "svc-top" }, mark, el("span", { className: "svc-num", textContent: "0" + (i + 1) })), el("h3", { textContent: title }), el("p", { textContent: text }), list(items.split(","), "tags"),
    el("button", { className: "btn alt", textContent: "Request this service", onclick: () => {
      subject = title;
      renderContacts();
      $("#contact").scrollIntoView();
      $("#contacts a")?.focus({ preventScroll: true });
    } })));
});

// Contact
const icons = {
  Email: "M3 6h18v12H3zM3 7l9 7 9-7",
  Phone: "M6 3h4l2 5-3 2c1 3 3 5 5 5l2-3 5 2v4c0 1-1 2-2 2C10 20 4 13 4 5c0-1 1-2 2-2z",
  WhatsApp: "M4 20l1.5-4A8 8 0 1 1 8 18.500zM9 9c0 3 3 6 6 6",
  LinkedIn: "M5 10v9M5 5.500v.5M11 19v-9M11 13c2-4 8-4 8 1v5",
  GitHub: "M8 7l-5 5 5 5M16 7l5 5-5 5"
};
function icon(name) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg"), path = document.createElementNS(ns, "path");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  path.setAttribute("d", icons[name]);
  svg.append(path);
  return svg;
}
function renderContacts() {
  const digits = v => v.replace(/[^\d]/g, "");
  const about = subject ? encodeURIComponent(subject) : "";
  const channels = [
    ["Email", profile.email, v => "mailto:" + v + (about ? "?subject=" + about : "")],
    ["Phone", profile.phone, v => "tel:+" + digits(v)],
    ["WhatsApp", profile.whatsapp, v => "https://wa.me/" + digits(v) + (about ? "?text=" + about : "")],
    ["LinkedIn", profile.linkedin, v => v],
    ["GitHub", profile.github, v => v]
  ];
  $("#contacts").replaceChildren(...channels.filter(([, v]) => v || DATA.showEmptyContacts).map(([name, value, link]) => {
    const shown = /^http/.test(value) ? value.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : value;
    const body = [icon(name), el("span", {}, el("small", { textContent: name }), el("strong", { textContent: shown || "Not added yet" }))];
    if (!value) return el("li", {}, el("div", { className: "contact-card empty" }, ...body));
    const external = name === "WhatsApp" || name === "LinkedIn" || name === "GitHub";
    return el("li", {}, el("a", { className: "contact-card", href: link(value), ...(external ? { target: "_blank", rel: "noopener noreferrer" } : {}) }, ...body));
  }));
}
renderContacts();

// Hero parallax, desktop pointers only
const hero = $(".hero");
if (matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
  hero.addEventListener("pointermove", e => {
    hero.style.setProperty("--x", (e.clientX / innerWidth - 0.5) * 14 + "px");
    hero.style.setProperty("--y", (e.clientY / innerHeight - 0.5) * 14 + "px");
  });
}
$("#year").textContent = new Date().getFullYear();

// Scroll reveal. Timeline items keep their own classes, so only their contents are revealed.
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveal = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach(e => {
    e.target.classList.add("in");
    reveal.unobserve(e.target);
  }));
  $$("section h2, section:not(.hero) > p, .grid > .card, #timeline button, #panel, #contacts li, #about .about-r, #services .cta, .foot > *").forEach(n => { n.classList.add("rv"); reveal.observe(n); });
}

// Draw the career line when the section comes into view
new IntersectionObserver((es, o) => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("seen"); o.disconnect(); }
}), { rootMargin: "0px 0px -20% 0px" }).observe($("#experience"));

// Footer social links, from the same contact data
[["LinkedIn", profile.linkedin, "M5 10v9M5 5.500v.5M11 19v-9M11 13c2-4 8-4 8 1v5"],
 ["GitHub", profile.github, "M8 7l-5 5 5 5M16 7l5 5-5 5"],
 ["Email", profile.email && "mailto:" + profile.email, "M3 6h18v12H3zM3 7l9 7 9-7"]]
  .filter(x => x[1]).forEach(([name, href, path]) => {
    const a = el("a", { href, ...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {}) });
    a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
    a.append(name);
    $("#social").append(el("li", {}, a));
  });
