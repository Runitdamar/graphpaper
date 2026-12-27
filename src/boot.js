/* Loads the data files and starts the app. Loaded last. */
/* ---------- data ---------- */
applyClass();
if (/^#\//.test(location.hash)) history.replaceState(null, "", toPath(location.hash));
/* Papers, question bank and syllabus are only fetched when a page needs them. */
var LAZY = {
  papers: ["/papers.json", function(d){ PAP = d; }, "papFail"],
  qbank: ["/qbank.json", function(d){ QB = d; }, "qbFail"],
  syllabus: ["/syllabus.json", function(d){ SYL = d; }, "sylFail"],
  blog: ["/blog.json", function(d){ BLOG = Array.isArray(d) ? d : []; }, "blogFail"]
};
var NEEDS = {blog:["blog"], papers:["papers"], sqp:["papers"], pyq:["papers"], qbank:["qbank"], syllabus:["syllabus"], subject:["papers", "qbank", "syllabus"], chapter:["papers", "qbank", "syllabus"]};
var LOADING = {};
ST.inflight = 0;
function ready(){ setBusy(); if (ST.booksLoaded && ST.loaded && !ST.inflight) window.GP_READY = true; }
/* The home page also needs the blog posts (for its "From the blog" section) once the blog has any. */
function needsOf(name){ var a = (NEEDS[name] || []).slice(); if (name === "home" && BLG.n && ST.cls) a.push("blog"); return a; }
/* The Blog link in the top bar appears once there is a published post. */
if (BLG.n){ var nvb = $("#topnav nav"); if (nvb && !$("#nv-bl")) nvb.insertAdjacentHTML("beforeend", '<a href="#/blog" id="nv-bl">Blog</a>'); }
function needData(name){
  needsOf(name).forEach(function(k){
    if (LOADING[k]) return;
    LOADING[k] = 1; ST.inflight++;
    var L = LAZY[k];
    fetch(L[0]).then(function(r){ if (!r.ok) throw 0; return r.json(); }).then(L[1]).catch(function(){ ST[L[2]] = true; }).then(function(){
      ST.inflight--;
      if (needsOf(parse().name).indexOf(k) > -1) route(true);
      ready();
    });
  });
}
/* A pre-rendered page (every real URL) is already on screen. Keep it as it is until all data has arrived, then redraw once. This also holds for a visitor with saved choices when the page is for their own class, because it is exactly what they would get. Anything else gets the live render straight away. */
try {
  var sv = localStorage.getItem("gp-class"), pr = parse();
  var fresh = !sv && !localStorage.getItem("gp-done") && !localStorage.getItem("gp-stream");
  var same = !!sv && pr.cls === sv && pr.name !== "notfound" && (!hasStreams(sv) || !!pr.stream || pr.name === "subject" || pr.name === "chapter");
  HYD = !!$("#view").firstElementChild && (fresh || same);
} catch(e){ HYD = !!$("#view").firstElementChild; }
route(HYD);
try { var nav0 = performance.getEntriesByType("navigation")[0]; if (nav0 && nav0.type !== "navigate" && SCR[scrKey()] > 0) restoreScroll(SCR[scrKey()]); } catch(e){}
function loadBooks(f){ return fetch(f).then(function(r){ if (!r.ok) throw 0; return r.json(); }).then(function(d){ if (Array.isArray(d)) d.forEach(function(b){ BOOKS.push(b); }); }).catch(function(){}); }
Promise.all([loadBooks("/books_1_10.json"), loadBooks("/books_9.json"), loadBooks("/books_11.json"), loadBooks("/books_12.json")]).then(function(){ ST.booksLoaded = true; if (parse().name !== "welcome") route(true); ready(); });
/* The pre-rendered pages carry the "last checked" date from the moment they were built, and the pages are only rebuilt when a notice changes.
   The notice check rewrites /checked.json every day, so read it here and show that date instead. */
function liveChecked(){
  return fetch("/checked.json", {cache: "no-store"}).then(function(r){ if (!r.ok) throw 0; return r.json(); }).then(function(d){
    var day = d && typeof d.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d.date) ? d.date : "";
    if (!day) return;
    if (day > CHECKED) CHECKED = day;
    if (TRK) {
      if (day > (TRK.checked || "")) TRK.checked = day;
      TRK.items.forEach(function(x){ if (day > (x.asof || "")) x.asof = day; });
    }
  }).catch(function(){});
}
function loadUpdates(){
  return fetch("/updates.json", {cache: "no-store"}).then(function(r){ if (!r.ok) throw 0; return r.json(); }).then(function(d){
    ST.items = (Array.isArray(d) ? d : []).filter(function(x){ return x && x.status === "approved" && !x.sample; }).sort(function(a, b){ return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
  }).catch(function(){});
}
var updatesLoad = loadUpdates();
Promise.all([updatesLoad, liveChecked()]).then(function(){ ST.loaded = true; route(true); ready(); });

/* A tab left open picks up new notices by itself: every 5 minutes, and whenever you come back to it. */
var freshAt = Date.now();
function freshNotices(){
  if (document.hidden || !ST.loaded || Date.now() - freshAt < 60000) return;
  freshAt = Date.now();
  var was = JSON.stringify(ST.items);
  Promise.all([loadUpdates(), liveChecked()]).then(function(){
    var el = document.activeElement, typing = el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName), name = parse().name || "home";
    if (JSON.stringify(ST.items) !== was && !typing && (name === "home" || name === "updates")) route(true);
  });
}
document.addEventListener("visibilitychange", freshNotices);
window.addEventListener("pageshow", freshNotices);
setInterval(freshNotices, 300000);
