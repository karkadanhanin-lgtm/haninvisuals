{
const WORK = [
  {id:"ai-shams-teaser", t:"SHAMS", s:"AI teaser", k:"ai"},
  {id:"ai-shams-products", t:"SHAMS", s:"AI product film", k:"ai"},
  {id:"ai-shams-tote", t:"SHAMS tote bag", s:"AI campaign", k:"ai"},
  {id:"ai-stc", t:"STC", s:"AI teaser", k:"ai"},
  {id:"ai-pepsi-app", t:"Pepsi", s:"AI campaign", k:"ai"},
  {id:"ai-pepsi-3", t:"Pepsi", s:"AI campaign", k:"ai"},
  {id:"ai-pepsi", t:"Pepsi Delivery", s:"AI reel", k:"ai"},
  {id:"ai-aquafina", t:"Aquafina", s:"AI campaign", k:"ai"},
  {id:"ai-cofique", t:"Coufique", s:"AI campaign", k:"ai"},
  {id:"ai-real3", t:"Pepsi Delivery", s:"AI campaign", k:"ai"},
  {id:"ai-jeddahshop", t:"Jeddah Shopping", s:"AI campaign", k:"ai"},
  {id:"ai-real1", t:"Pepsi Delivery · Lipton", s:"AI campaign", k:"ai"},
  {id:"ai-acq", t:"Acquaint", s:"AI agency reel", k:"ai"},
  {id:"ai-nostalgia", t:"Nostalgia", s:"AI short film", k:"ai"},
  {id:"film-bsf", t:"BSF × Roshn League", s:"Shot & edited", k:"film", sh:"w"},
  {id:"film-acq", t:"Acquaint showreel", s:"Agency reel · edit", k:"film", sh:"t"},
  {id:"film-boxes", t:"GODIVA boxes", s:"Product film", k:"film"},
  {id:"film-hotchoc", t:"GODIVA Hot Chocolate", s:"Café reel", k:"film"},
  {id:"film-basali", t:"Al Basali", s:"Restaurant film", k:"film"},
  {id:"film-dessert", t:"Desserts", s:"Café reel", k:"film"},
  {id:"film-breakfast", t:"GODIVA Breakfast", s:"Café reel", k:"film"},
  {id:"film-taalaqi", t:"Panda", s:"Beauty retail campaign", k:"film"},
  {id:"clip-jeddah", poster:"poster-jeddah", t:"Colors of Historic Jeddah", s:"Shot & edited", k:"film"},
  {id:"clip-godiva", poster:"poster-godiva", t:"GODIVA", s:"Videography & edit", k:"film"},
  {id:"clip-azam", poster:"poster-azam", t:"Azam Al-Oud", s:"Shot & edited", k:"film"},
  {id:"clip-boxes", poster:"poster-boxes", t:"GODIVA chocolate", s:"Product video", k:"film"},
  {id:"clip-sunrise", poster:"poster-sunrise", t:"Al-Balad at night", s:"Shot & edited", k:"film"},
];
const PHOTOS = ["DSC03221","DSC01667","123","DSC09728","DSC00918","DSC09186","DSC7832","DSC00717","DSC09724","DSC00921","DSC09217","DSC01665","DSC00713","DSC09718","DSC09079"];
const poster = w => `media/${w.poster || w.id}.jpg`;
const $ = s => document.querySelector(s);
const filter = "ai";

function renderRail() {
  const list = WORK.filter(w => filter === "all" || w.k === filter);
  $("#rail").innerHTML = list.map(w =>
    `<div class="item" data-id="${w.id}">
       <button class="pill" data-play="${w.id}" aria-label="Play ${w.t}">
         <span class="chip">${w.k === "ai" ? "AI" : "Film"}</span>
         <img src="${poster(w)}" alt="" loading="lazy">
         <video muted loop playsinline preload="none" data-src="media/${w.id}.mp4"></video>
       </button>
       <div class="cap"><div><b>${w.t}</b><small>${w.s}</small></div><button data-play="${w.id}">Watch</button></div>
     </div>`).join("");
  $("#rail").scrollLeft = 0;
  document.querySelectorAll(".item").forEach(it => {
    const v = it.querySelector("video");
    it.querySelector(".pill").addEventListener("mouseenter", () => {
      if (!matchMedia("(hover:hover)").matches) return;
      if (!v.src) v.src = v.dataset.src;
      v.play().then(() => it.classList.add("playing")).catch(() => {});
    });
    it.querySelector(".pill").addEventListener("mouseleave", () => { v.pause(); it.classList.remove("playing"); });
  });
}
renderRail();
const slide = d => { const r = $("#rail"), it = r.querySelector(".item"); r.scrollBy({left: d * (it ? it.offsetWidth + 24 : 300), behavior: "smooth"}); };
$(".car .prev").onclick = () => slide(-1);
$(".car .next").onclick = () => slide(1);

const FILMS = WORK.filter(w => w.k === "film");
const fcard = w =>
  `<button class="fcard ${w.sh || "v"}" data-film="${w.id}" aria-label="Play ${w.t} with sound">
     <span class="fv"><video src="media/${w.id}${w.id.startsWith("film-") ? "-prev" : ""}.mp4" poster="${poster(w)}" muted loop playsinline preload="none"></video><span class="snd">▶ Sound</span></span>
     <b>${w.t}</b><small>${w.s}</small></button>`;
$("#ffeat").innerHTML = FILMS.filter(w => w.sh).map(fcard).join("");
$("#fgrid").innerHTML = FILMS.filter(w => !w.sh).map(fcard).join("");
const filmIO = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), {threshold: .25});
document.querySelectorAll(".fcard video").forEach(v => filmIO.observe(v));

$("#arches").innerHTML = PHOTOS.map((p, i) => `<button data-p="${i}" aria-label="Open photo ${i + 1}"><img src="media/${p}.jpg" alt="Photograph by Hanin Karkadan" loading="lazy"></button>`).join("");

/* viewer */
const dlg = $("#player"), pv = $("#pvid"), cap = $("#pcap"), frame = dlg.querySelector(".frame");
let list = [], idx = 0, mode = "v";
function show() {
  frame.querySelector("img")?.remove();
  if (mode === "v") {
    const w = list[idx]; pv.hidden = false; pv.src = `media/${w.id}.mp4`; pv.poster = poster(w); pv.muted = false; pv.play().catch(() => {});
    cap.textContent = `${w.t} · ${w.s}`;
  } else {
    pv.pause(); pv.hidden = true; pv.removeAttribute("src");
    const im = new Image(); im.src = `media/${list[idx]}.jpg`; im.alt = "Photograph by Hanin Karkadan"; frame.prepend(im); cap.textContent = "Photo by Hanin";
  }
}
function open(m, l, i) { mode = m; list = l; idx = i; show(); dlg.showModal(); }
document.addEventListener("click", e => {
  const v = e.target.closest("[data-play]");
  if (v) { const l = WORK.filter(w => filter === "all" || w.k === filter); open("v", l, Math.max(0, l.findIndex(w => w.id === v.dataset.play))); return; }
  const f = e.target.closest("[data-film]");
  if (f) { open("v", FILMS, FILMS.findIndex(w => w.id === f.dataset.film)); return; }
  const p = e.target.closest("[data-p]");
  if (p) open("p", PHOTOS, +p.dataset.p);
});
const close = () => { pv.pause(); dlg.close(); };
dlg.querySelector("[data-close]").onclick = close;
dlg.addEventListener("click", e => { if (e.target === dlg) close(); });
dlg.addEventListener("close", () => pv.pause());
const step = d => { idx = (idx + d + list.length) % list.length; show(); };
dlg.querySelector(".pv").onclick = () => step(-1);
dlg.querySelector(".nx").onclick = () => step(1);
document.addEventListener("keydown", e => { if (!dlg.open) return; if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });

/* nav highlight + reveal */
const links = [...document.querySelectorAll(".side a")];
const secIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id)); }), {rootMargin: "-45% 0px -50% 0px"});
["top","work","films","about","lens","contact"].forEach(id => { const el = document.getElementById(id); if (el) secIO.observe(el); });
const revIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); revIO.unobserve(e.target); } }), {rootMargin: "0px 0px -8% 0px"});
document.querySelectorAll(".intro, .txt, .collage, .svc li, .roles li, .sec h2, .filmhead").forEach(el => { el.classList.add("rv"); revIO.observe(el); });
$("#y").textContent = new Date().getFullYear();
}
