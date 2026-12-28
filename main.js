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
    el("span", {}, el("strong", { textContent: title }), el("small", { textContent: text })));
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
  el("p", { className: "note", textContent: `${j.company}, ${j.dates}` }),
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
    el("strong", { textContent: j.role }), el("small", { textContent: `${j.company}, ${j.dates}` }));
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
  $("#dBody").replaceChildren(el("p", { textContent: p.category }), el("p", { textContent: p.description }), list(p.scope));
  $("#dialog").showModal();
}
const placeholder = () => el("div", { className: "ph", textContent: "Project photo coming soon" });
const photo = p => el("figure", {}, p.image
  ? el("img", { src: p.image, alt: p.title + " project photo", loading: "lazy", width: 1200, height: 750, onerror() { this.replaceWith(placeholder()); } })
  : placeholder());
function showProjects(filter) {
  $("#projectList").replaceChildren(...DATA.projects.filter(p => filter === "All" || p.filters.includes(filter)).map(p =>
    el("article", { className: p.featured ? "card project featured" : "card project" },
      photo(p),
      el("div", { className: "body" },
      el("h3", { textContent: p.featured ? p.title + " (main project)" : p.title }), el("p", { className: "cat", textContent: p.category }), el("p", { textContent: p.description }),
      ...(p.importance ? [el("p", { className: "note", textContent: p.importance })] : []),
      el("h4", { textContent: "Key responsibilities and systems" }), list(p.scope, "duties"),
      el("button", { className: "btn alt", textContent: "View project details", onclick: () => openProject(p) })))));
  $$("#filters button").forEach(b => b.setAttribute("aria-pressed", b.textContent === filter));
}
["All", "Networking", "Low current", "Smart home", "CCTV"].forEach(f =>
  $("#filters").append(el("button", { className: "btn alt", textContent: f, onclick: () => showProjects(f) })));
showProjects("All");

// Services
const form = $("#form"), status = $("#status");
DATA.services.forEach(([title, text, items]) => {
  form.service.append(el("option", { textContent: title }));
  $("#serviceList").append(el("article", { className: "card" }, el("h3", { textContent: title }), el("p", { textContent: text }), list(items.split(","), "tags"),
    el("button", { className: "btn alt", textContent: "Request this service", onclick: () => {
      form.service.value = title;
      $("#contact").scrollIntoView();
      form.elements.name.focus({ preventScroll: true });
    } })));
});

// Contact
[["Email", profile.email && "mailto:" + profile.email], ["LinkedIn", profile.linkedin], ["WhatsApp", profile.whatsapp], ["GitHub", profile.github]]
  .filter(x => x[1]).forEach(([textContent, href]) => $("#links").append(el("a", { textContent, href }), " "));
if (profile.location) $("#links").append(profile.location);
const submit = form.querySelector("button");
if (!DATA.formEndpoint) {
  submit.disabled = true;
  status.textContent = "Online sending isn’t set up yet, so this form can’t send messages.";
}
form.onsubmit = async e => {
  e.preventDefault();
  if (!DATA.formEndpoint) return;
  const fields = [...form.querySelectorAll("[required]")];
  fields.forEach(f => f.setAttribute("aria-invalid", !f.value.trim() || !f.validity.valid));
  const bad = fields.find(f => f.getAttribute("aria-invalid") === "true");
  if (bad) { status.textContent = bad.type === "email" ? "Enter a valid email address." : `Fill in the ${bad.name} field.`; return bad.focus(); }
  submit.disabled = true;
  status.textContent = "Sending…";
  try {
    const res = await fetch(DATA.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error();
    form.reset();
    status.textContent = "Message sent.";
  } catch {
    status.textContent = "The message wasn’t sent. Check your connection and try again.";
  }
  submit.disabled = false;
};
$("#year").textContent = new Date().getFullYear();

// Scroll reveal. Timeline items keep their own classes, so only their contents are revealed.
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveal = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach(e => {
    e.target.classList.add("in");
    reveal.unobserve(e.target);
  }));
  $$("section h2, section:not(.hero) > p, .grid > .card, #timeline button, #panel, #form").forEach(n => { n.classList.add("rv"); reveal.observe(n); });
}
