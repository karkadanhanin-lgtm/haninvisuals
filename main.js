const WORK = [
  {id:"ai-stc", t:"STC", s:"AI teaser · edit", k:"ai"},
  {id:"clip-jeddah", poster:"poster-jeddah", t:"Colors of Historic Jeddah", s:"Shot & edited", k:"film"},
  {id:"ai-pepsi", t:"Pepsi Delivery", s:"AI reel · edit", k:"ai"},
  {id:"clip-godiva", poster:"poster-godiva", t:"GODIVA", s:"Videography & edit", k:"film"},
  {id:"ai-real3", t:"Pepsi Delivery", s:"AI campaign", k:"ai"},
  {id:"ai-aquafina", t:"Aquafina", s:"AI campaign", k:"ai"},
  {id:"clip-azam", poster:"poster-azam", t:"Azam Al-Oud", s:"Shot & edited", k:"film"},
  {id:"ai-cofique", t:"Coufique", s:"AI campaign", k:"ai"},
  {id:"ai-real1", t:"Pepsi Delivery · Lipton", s:"AI campaign", k:"ai"},
  {id:"clip-boxes", poster:"poster-boxes", t:"GODIVA boxes", s:"Product video", k:"film"},
  {id:"ai-jeddahshop", t:"Jeddah Shopping", s:"AI campaign", k:"ai"},
  {id:"clip-sunrise", poster:"poster-sunrise", t:"Al-Balad at night", s:"Shot & edited", k:"film"},
  {id:"ai-acq", t:"Acquaint Communications", s:"AI agency reel", k:"ai"},
  {id:"ai-nostalgia", t:"Nostalgia", s:"AI short film", k:"ai"},
];
const PHOTOS = ["DSC03221","DSC01667","123","DSC09728","DSC00921","DSC09186","DSC7832","DSC00717","DSC09724","DSC00918","DSC09217","DSC01665","DSC00713","DSC09718","DSC09079"];
const poster = w => `media/${w.poster || w.id}.jpg`;
const $ = s => document.querySelector(s);

/* reel strip: 6 clips, doubled for a seamless loop */
const stripItems = ["clip-jeddah","ai-stc","clip-godiva","ai-aquafina","clip-sunrise","ai-cofique","clip-azam","ai-jeddahshop"].map(id => WORK.find(w => w.id === id));
$("#track").innerHTML = [...stripItems, ...stripItems].map((w,i) =>
  `<button class="r" data-id="${w.id}" aria-label="Play ${w.t}" ${i>=stripItems.length?'tabindex="-1" aria-hidden="true"':''}>
     <video src="media/${w.id}.mp4" poster="${poster(w)}" muted loop playsinline autoplay preload="metadata"></video></button>`).join("");

/* work grid */
$("#grid").innerHTML = WORK.map(w =>
  `<button class="card rv" data-id="${w.id}" data-k="${w.k}" aria-label="Play ${w.t}">
     <img src="${poster(w)}" alt="" loading="lazy">
     <video muted loop playsinline preload="none" data-src="media/${w.id}.mp4"></video>
     <span class="tag ${w.k}">${w.k === "ai" ? "AI" : "Film"}</span><span class="play">▶</span>
     <span class="meta"><b>${w.t}</b><small>${w.s}</small></span></button>`).join("");

document.querySelectorAll(".card").forEach(c => {
  const v = c.querySelector("video");
  const on = () => { if (matchMedia("(hover:hover)").matches) { if (!v.src) v.src = v.dataset.src; v.play().then(() => c.classList.add("playing")).catch(()=>{}); } };
  const off = () => { v.pause(); c.classList.remove("playing"); };
  c.addEventListener("mouseenter", on); c.addEventListener("mouseleave", off);
});

/* filters */
document.querySelectorAll(".filters button").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".filters button").forEach(x => x.setAttribute("aria-selected", x === b));
  document.querySelectorAll(".card").forEach(c => c.hidden = !(b.dataset.f === "all" || c.dataset.k === b.dataset.f));
}));

/* photos */
$("#photos").innerHTML = PHOTOS.map((p,i) => `<button class="rv" data-p="${i}" aria-label="Open photo ${i+1}"><img src="media/${p}.jpg" alt="Photograph by Hanin Karkadan" loading="lazy"></button>`).join("");

/* player (videos + photos) */
const dlg = $("#player"), pv = $("#pv"), cap = $("#pcap"), frame = dlg.querySelector(".frame");
let list = [], idx = 0, mode = "v";
function show() {
  frame.querySelector("img")?.remove();
  if (mode === "v") {
    const w = list[idx]; pv.hidden = false; pv.src = `media/${w.id}.mp4`; pv.poster = poster(w); pv.muted = false; pv.play().catch(()=>{});
    cap.textContent = `${w.t} · ${w.s}`;
  } else {
    pv.pause(); pv.hidden = true; pv.removeAttribute("src");
    const im = new Image(); im.src = `media/${list[idx]}.jpg`; im.alt = "Photograph by Hanin Karkadan"; frame.prepend(im); cap.textContent = "Historic Jeddah · photo by Hanin";
  }
}
function open(m, l, i) { mode = m; list = l; idx = i; show(); dlg.showModal(); }
function close() { pv.pause(); dlg.close(); }
document.addEventListener("click", e => {
  const c = e.target.closest("[data-id]");
  if (c && !dlg.open) { const l = WORK.filter(w => !document.querySelector(`.card[data-id="${w.id}"]`)?.hidden); open("v", l, Math.max(0, l.findIndex(w => w.id === c.dataset.id))); return; }
  const p = e.target.closest("[data-p]");
  if (p) open("p", PHOTOS, +p.dataset.p);
});
dlg.querySelector("[data-close]").onclick = close;
dlg.addEventListener("click", e => { if (e.target === dlg) close(); });
dlg.addEventListener("close", () => pv.pause());
const step = d => { idx = (idx + d + list.length) % list.length; show(); };
dlg.querySelector(".prev").onclick = () => step(-1);
dlg.querySelector(".next").onclick = () => step(1);
document.addEventListener("keydown", e => { if (!dlg.open) return; if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });

/* nav border + reveal */
addEventListener("scroll", () => $(".nav").classList.toggle("scrolled", scrollY > 10), {passive:true});
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), {rootMargin:"0px 0px -8% 0px"});
document.querySelectorAll(".rv, .svc li, .roles li").forEach(el => { el.classList.add("rv"); io.observe(el); });
$("#y").textContent = new Date().getFullYear();
