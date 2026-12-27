/* Students (Classes 9 to 12): notices, status tracker, syllabus, papers, question bank, subject and chapter pages, calculator. */
var TRK = null;
try { var trkEl = document.getElementById("trk"); if (trkEl) TRK = JSON.parse(trkEl.textContent); } catch(e){}
function trackerSection(c){
  var n = +c, items = TRK ? TRK.items.filter(function(x){ return x.classes.indexOf(n) > -1; }).slice(0, 4) : [];
  if (!items.length) return "";
  var cards = items.map(function(x){
    var u = x.src.u, ext = /^https?:/.test(u);
    return '<div class="card st-' + esc(x.status) + '" style="--sh:var(--a3)"><h3 style="font-size:20px;margin:0">' + esc(x.q) + '</h3>' +
      '<div><span class="stp"><i aria-hidden="true"></i>' + esc(x.label) + '</span></div>' +
      '<div style="color:var(--mut)">' + esc(x.detail) + '</div>' +
      '<div class="meta" style="margin-top:auto">Source: <a href="' + esc(u) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + ' style="text-decoration:underline">' + esc(x.src.t) + '</a> · checked ' + esc(fmt(x.asof)) + '</div></div>';
  }).join("");
  return '<section id="status" class="sx-sec"><div class="wrap"><h2>Quick status check</h2>' +
    '<p class="sx-lead">The questions students ask most about Class ' + c + (hasStreams(c) ? ' ' + ST.stream : '') + ', answered automatically from CBSE’s own notices and lists. Last checked ' + esc(fmt(TRK.checked)) + '.</p>' +
    '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(250px,100%),1fr))">' + cards + '</div></div></section>';
}

/* ---------- Class 9 to 12 class page (the home page for students) ---------- */
function sxIco(n){ return ico(n === "paper" ? "doc" : n, 28, "sx-ic"); }
var SXMARK = {
  9: '<path d="M4 20C4 11 10 4 21 4c0 10-6 16-17 16z" fill="currentColor"/><path d="M4 20L14 10" stroke="var(--paper)" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
  10: '<path d="M12 2.5S5 10 5 15a7 7 0 0 0 14 0c0-5-7-12.5-7-12.5z" fill="currentColor"/><path d="M9 15.5a3 3 0 0 0 2.5 2.8" stroke="var(--paper)" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
  11: '<path d="M12 2c1 4 5 6.5 5 11.5a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-10z" fill="currentColor"/><path d="M12 21a2.6 2.6 0 0 0 2.6-2.6c0-1.6-1.6-2.4-2.6-4-1 1.6-2.6 2.4-2.6 4A2.6 2.6 0 0 0 12 21z" fill="var(--paper)"/>',
  12: '<path d="M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3M3 19h7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
};
var SXP = {
  9: {h: "Everything for Class 9, in one calm place", s: "Textbooks, the syllabus, a question bank and official notices live on different websites. GraphPaper helps you find them from one page.", col: ["#2E4A36", "#6E8F5E", "#8A6F52", "#8C8A4A", "#A9BFA0", "#B9A98A"], by: "subject by subject"},
  10: {h: "Everything for Class 10 boards, clearly organised", s: "Syllabus, sample papers, past papers and official notices are spread across many websites. GraphPaper helps you find them from one page.", col: ["#15506C", "#3E8DAB", "#5E8296", "#4F8FA0", "#A4CDDD", "#9DBCC8"], by: "subject by subject"},
  11: {h: "Everything for Class 11, from your first chapter", s: "Textbooks, syllabus and official notices differ by stream and live on different websites. GraphPaper helps you find yours from one page.", col: ["#6E2A25", "#C8592B", "#A04A2A", "#B5742E", "#EDB27C", "#D9A47C"], by: "stream by stream"},
  12: {h: "Everything for Class 12 boards, in one clear place", s: "Syllabus, sample papers, past papers and official notices are spread across many websites. GraphPaper helps you find what you need from one page.", col: ["#3A5775", "#7C98B4", "#8896A6", "#6F8AA5", "#BFD0E2", "#AFBCCB"], by: "stream by stream"}
};
var SXSRC = [["CBSE", "https://www.cbse.gov.in/"], ["CBSE Academic", "https://cbseacademic.nic.in/"], ["Pariksha Sangam", "https://parikshasangam.cbse.gov.in/ps/"], ["NCERT", "https://ncert.nic.in/"]];
function srcName(h){ return {"cbse.gov.in": "CBSE", "cbseacademic.nic.in": "CBSE Academic", "parikshasangam.cbse.gov.in": "Pariksha Sangam", "ncert.nic.in": "NCERT"}[h] || h; }
ST.sxq = "";
function sxHit(txt, q){ return !q || txt.toLowerCase().indexOf(q) > -1; }
function sxFilter(v){
  ST.sxq = v; var q = v.trim().toLowerCase(), n = 0;
  D.querySelectorAll(".sx-rc[data-t]").forEach(function(a){ var ok = sxHit(a.dataset.t, q); a.hidden = !ok; if (ok) n++; });
  var none = $("#sxnone"); if (none) none.hidden = n > 0;
}
function sxFoot(n){
  var base = classBase(n) + (hasStreams(n) && !ST.streamSet ? "/science" : "");
  function L(h, t){ return '<li><a href="' + h + '">' + t + '</a></li>'; }
  var mine = L(base + "/syllabus", "Syllabus") + L(base + "/books", "NCERT books") +
    (n === 10 || n === 12 ? L(base + "/sample-papers", "Sample papers") + L(base + "/previous-year-papers", "Previous-year papers") : "") +
    L(base + "/question-bank", "Question bank") + L("/updates/class-" + n, "Notices");
  var all = [9, 10, 11, 12].map(function(k){ return L("/class-" + k, "Class " + k); }).join("");
  var info = L("/about", "About") + L("/contact", "Contact") + L("/privacy", "Privacy") + L("/terms", "Terms") + L("/disclaimer", "Disclaimer");
  function X(h, t){ return '<li><a href="' + h + '" target="_blank" rel="noopener">' + t + '</a></li>'; }
  var news = L("/updates/date-sheets", "Date sheets") + L("/updates/results", "Results") + L("/updates/syllabus-changes", "Syllabus changes") + L("/updates/circulars", "Circulars") + X(TGURL, "Telegram channel");
  var tools = L("/calculator", "Marks and CGPA calculator") + (BLG.n ? L("/blog", "Blog") : "") + X("https://results.cbse.nic.in/", "CBSE results portal") + X("https://www.digilocker.gov.in/", "DigiLocker");
  return '<div class="wrap"><div class="sx-fg"><div><h2>GraphPaper</h2><p style="margin:0">A free study hub for CBSE students.</p></div>' +
    '<div><h2>Class ' + n + '</h2><ul>' + mine + '</ul></div><div><h2>Stay updated</h2><ul>' + news + '</ul></div>' +
    '<div><h2>Tools</h2><ul>' + tools + '</ul></div><div><h2>All classes</h2><ul>' + all + '</ul></div>' +
    '<div><h2>GraphPaper</h2><ul>' + info + '</ul></div></div>' +
    '<p class="sx-fine">GraphPaper is not run by CBSE or NCERT. Always confirm important updates on the official website.</p>' +
    '<p class="sx-fine sx-offl">Linked to official sources: ' + SXSRC.map(function(x){ return '<a href="' + x[1] + '" target="_blank" rel="noopener">' + x[0] + '</a>'; }).join(' · ') + '</p></div>';
}
function sxFind(n, cn, two){
  var chips = ["Syllabus", "NCERT books"].concat(two ? ["Sample papers"] : [], ["Question bank", "Notices"]).map(function(t){ return '<button type="button" data-act="sxchip" data-v="' + t + '">' + t + '</button>'; }).join("");
  return '<section class="sx-sec" id="find"><div class="wrap"><div class="sx-find"><div><h2>Find it fast</h2><p>Type what you need, or tap a suggestion.</p></div><div class="sx-sf"><label for="sxq" style="position:absolute;left:-9999px">Search ' + esc(cn) + ' resources</label><input id="sxq" type="search" placeholder="Try syllabus, books or sample papers" autocomplete="off" value="' + esc(ST.sxq) + '"><div class="sx-chips">' + chips + '</div></div></div></div></section>';
}
function studentShelf(c){
  var n = +c, hi = n >= 11, P = SXP[n], cn = "Class " + n, cs = cn + (hi && ST.streamSet ? " " + ST.stream : ""), q = ST.sxq.trim().toLowerCase();
  var nb = classBooks(c).filter(streamOk).length, two = n === 10 || n === 12;
  var res = [
    ["list", "Syllabus", "#/syllabus", "Official 2026-27 CBSE syllabus for every subject of " + cn + (hi ? " (one PDF covers Class 11 and 12)" : "") + "."],
    ["book", "NCERT books", nb || !ST.booksLoaded ? "#/books" : "", "Chapter-wise PDFs for " + (nb ? "all " + nb + " books of " : "") + cs + ", linked from the official NCERT site, plus a whole-book download for each."],
    ["list", "Book list", nb ? "#/booklist" : "", "A printable list of every NCERT book for " + cs + ", with its chapter titles."]
  ];
  if (two) res.push(["paper", "Sample papers 2026-27", "#/sqp", "Official CBSE sample papers with marking schemes for " + cn + ", subject by subject."], ["clock", "Previous-year papers", "#/pyq", "Past board exam question papers for " + cn + ", year by year, with the second exam where CBSE held one."]);
  res.push(["qb", "Question bank", "#/qbank", two ? "CBSE’s official question bank and practice questions with marking schemes, plus NCERT Exemplar problems." : n === 11 ? "NCERT Exemplar problems for Maths, Physics, Chemistry and Biology." : "CBSE competency-based questions and NCERT Exemplar problems."],
    ["calc", "Calculator", "#/calculator", "Marks to percentage, and CGPA to percentage by CBSE’s own rule."],
    ["bell", "Latest notices", "#/updates/class-" + n, "CBSE circulars, date sheets and results that mention " + cn + ", each with its date and a link to the original."]);
  if (BLG.n) res.push(["notes", "Blog", "#/blog", "Guides and explainers for Class 9 to 12 students, from the GraphPaper team."]);
  var cards = res.map(function(r, i){
    var t = r[1] + " " + r[3], inner = sxIco(r[0]) + '<h3>' + esc(r[1]) + '</h3><span class="sx-d">' + esc(r[3]) + '</span><span class="sx-go" aria-hidden="true">' + IC_ARR + '</span>', st = '--c:' + P.col[i % P.col.length], hid = sxHit(t, q) ? "" : " hidden";
    return r[2] ? '<a class="sx-rc" data-t="' + esc(t) + '" href="' + r[2] + '" style="' + st + '"' + hid + '>' + inner + '</a>' : '<div class="sx-rc" data-t="' + esc(t) + '" style="' + st + '"' + hid + '>' + inner + '</div>';
  }).join("");
  var chips = ["Syllabus", "NCERT books"].concat(two ? ["Sample papers"] : [], ["Question bank", "Notices"]).map(function(t){ return '<button type="button" data-act="sxchip" data-v="' + t + '">' + t + '</button>'; }).join("");
  var subj = subjectFolds(c, true), bySub = "";
  if (subj.length) bySub = '<section class="sx-sec"><div class="wrap"><h2>' + cn + ' by subject</h2><p class="sx-lead">Each subject has one page with its books, syllabus, papers and practice questions.</p><div class="sx-rg">' + subj.map(function(f, i){
    var cnt = 0; classBooks(c).forEach(function(b){ if (foldOf(b) === f && streamOk(b)) cnt += b.ch.length; });
    var d = subProg(c, f, true).d;
    return '<a class="sx-rc sm" style="--c:' + P.col[i % P.col.length] + '" href="#/subject/' + slug(f) + '"><h3>' + esc(f) + '</h3><span class="sx-d">' + cnt + ' chapters' + (d ? ', ' + d + ' done' : '') + '</span></a>';
  }).join("") + '</div></div></section>';
  var tag = cn + (hi && ST.streamSet ? ' · ' + ST.stream : '');
  var pill = '<a class="sx-tag" href="#/welcome" aria-label="CBSE ' + esc(tag) + ', change class or stream"><svg viewBox="0 0 24 24" aria-hidden="true">' + SXMARK[n] + '</svg>CBSE ' + esc(tag) + '' + ico("chevd", 16, "sx-chev") + '</a>';
  return '<section class="sx-sec" style="padding-top:36px"><div class="wrap">' + pill +
    '<h1 id="pg" tabindex="-1" style="font-size:clamp(34px,5.6vw,54px);margin:0 0 14px">' + esc(cs) + ' study shelf</h1><p class="sx-lead" style="margin-bottom:0">' + esc(classIntro(n, c)) + '</p></div></section>' +
    sxFind(n, cn, two) +
    '<section class="sx-sec" id="resources"><div class="wrap"><h2>Find what you need for ' + esc(cs) + '</h2><div class="sx-rg">' + cards + '</div><div class="sx-none" id="sxnone" hidden>Nothing matches yet. Try syllabus, books, papers or notices.</div></div></section>' +
    bySub + '<div style="height:8px"></div>';
}
/* One ad slot, used on every Class 9 to 12 home page. Change the text or link here. */
var CAMPUS = {label: "From the GraphPaper team", head: "Is your school’s website out of date?", text: "Campus builds and looks after school websites, with notices, circulars, events and admissions kept up to date.", cta: "See Campus", url: "https://campus.graphpaper.co.in/"};
function campusAd(n){
  return '<section class="sx-sec"><div class="wrap"><aside class="sx-feat" aria-label="Campus, school websites"><div><span class="sx-adl">' + CAMPUS.label + '</span><h2>' + CAMPUS.head + '</h2><p>' + CAMPUS.text + '</p><a class="btn" href="' + CAMPUS.url + '" target="_blank" rel="noopener">' + CAMPUS.cta + '</a></div><svg class="sx-lv sx-lv' + n + '" viewBox="0 0 24 24" aria-hidden="true">' + SXMARK[n] + '</svg></aside></div></section>';
}
/* Closing ad slot on every Class 9 to 12 home page: Postscript, our PDF tools. Change the text or link here. */
var POSTSCRIPT = {label: "Also from the GraphPaper team", head: "Need to merge, split or compress a PDF?", text: "Postscript does it in your browser. Your files stay on your device and there is nothing to sign up for.", cta: "Open Postscript", url: "https://pdf.graphpaper.co.in/"};
function psAd(){
  return '<section class="sx-sec" style="padding-bottom:8px"><div class="wrap"><aside class="sx-close" aria-label="Postscript, PDF tools"><span class="sx-adl">' + POSTSCRIPT.label + '</span><h2>' + POSTSCRIPT.head + '</h2><p>' + POSTSCRIPT.text + '</p><a class="btn dark" href="' + POSTSCRIPT.url + '" target="_blank" rel="noopener">' + POSTSCRIPT.cta + '</a></aside></div></section>';
}
function linkStrip(){
  if (!LKS) return "";
  var f = function(n){ return n.toLocaleString("en-IN"); };
  var items = [f(LKS.links) + " official links", f(LKS.pdf) + " PDFs", f(LKS.zip) + " whole-book ZIPs", "Links checked every week", "CBSE notices checked every 15 minutes"];
  var one = items.map(function(t){ return '<span>' + t + '</span><i aria-hidden="true"></i>'; }).join("");
  return '<section class="sx-mq" aria-label="' + esc(items.join(". ")) + '"><div class="sx-mt" aria-hidden="true">' + one + one + '</div></section>';
}
/* "From the blog" on the Class 9 to 12 home page: the three newest posts for this class. Shows nothing until the blog has a post. */
function blogHome(n){
  if (!BLG.n || !BLOG || !BLOG.length) return "";
  var mine = BLOG.filter(function(p){ return p.cls.indexOf(n) > -1; }), list = (mine.length ? mine : BLOG).slice(0, 3);
  return '<section class="sx-sec" id="blog"><div class="wrap"><h2>From the blog</h2><p class="sx-lead">Guides and explainers from the GraphPaper team.</p><div class="bl-grid">' + list.map(function(p){ return blogCard(p); }).join("") + '</div><p class="sx-note"><a class="sx-chg" href="#/blog">See all posts</a></p></div></section>';
}
function studentHome(c){
  var n = +c, hi = n >= 11, P = SXP[n], cn = "Class " + n, two = n === 10 || n === 12;
  var tag = cn + (hi && ST.streamSet ? ' · ' + ST.stream : '');
  var pill = '<a class="sx-tag" href="#/welcome" aria-label="CBSE ' + esc(tag) + ', change class or stream"><svg viewBox="0 0 24 24" aria-hidden="true">' + SXMARK[n] + '</svg>CBSE ' + esc(tag) + '' + ico("chevd", 16, "sx-chev") + '</a>';
  var mine = ST.items.filter(function(x){ return classOf(x, c); }).slice(0, 5), rows;
  if (mine.length) rows = mine.map(function(x){
    var u = safeUrl(x.url), h = host(u);
    return '<li><span class="sx-dt">' + esc(fmt(x.date)) + '</span><span class="sx-tt"><a href="' + nurl(x) + '">' + esc(x.title) + '</a><span class="sx-sr">' + esc(typeOf(x).label) + ' · ' + esc(srcName(h)) + '</span></span><a class="btn" href="' + esc(u) + '" target="_blank" rel="noopener">Read on ' + esc(srcName(h)) + '</a></li>';
  }).join("");
  else rows = '<li><span class="sx-tt">' + (ST.loaded ? 'No notices that mention ' + cn + ' yet.' : 'Loading notices...') + '</span></li>';
  var why = [["Sourced from official sites", "Every notice and document points back to where it was published."], ["Organised by class and subject", "Find a chapter or a paper without opening five websites."], ["Made for students", "Plain labels and a layout that works on a phone."], ["Updates in one place", "Circulars, date sheets and results, each with a date."]].map(function(w){ return '<div><h3>' + w[0] + '</h3><p>' + w[1] + '</p></div>'; }).join("");
  var nb = classBooks(c).filter(streamOk).length, sh = [
    ["list", "Syllabus", "#/syllabus", "Official 2026-27 syllabus for every subject."],
    ["book", "NCERT books", "#/books", nb ? nb + " books, chapter by chapter, with a whole-book download." : "Chapter-wise PDFs for every book."]
  ].concat(two ? [["paper", "Sample papers", "#/sqp", "With marking schemes, subject by subject."]] : [["calc", "Calculator", "#/calculator", "Marks to percentage, and CGPA to percentage."]], [["qb", "Question bank", "#/qbank", "CBSE practice questions and NCERT Exemplar."]]);
  var jump = sh.map(function(r, i){ return '<a class="sx-rc sm" style="--c:' + P.col[i % P.col.length] + '" href="' + r[2] + '">' + sxIco(r[0]) + '<h3>' + r[1] + '</h3><span class="sx-d">' + esc(r[3]) + '</span></a>'; }).join("");
  return '<section class="sx-hero"><div class="wrap sx-hg"><div>' + pill +
    '<h1 id="pg" tabindex="-1">' + esc(P.h) + '</h1><p class="sx-s">' + esc(P.s) + '</p>' +
    '<a class="btn dark" href="#/class">Open the study shelf</a></div>' +
    '<div class="sx-art" style="--age:' + artAge() + 's">' + SXART[n] + '</div></div></section>' +
    linkStrip() + sxFind(n, cn, two) + trackerSection(c) + blogHome(n) +
    '<section class="sx-sec" id="notices"><div class="wrap"><h2>Latest notices</h2><p class="sx-lead">Each notice shows its date and links to the original document.</p><ul class="sx-nl">' + rows + '</ul><p class="sx-note"><a class="sx-chg" href="#/updates/class-' + n + '">See every notice that mentions ' + cn + '</a></p></div></section>' +
    '<section class="sx-sec"><div class="wrap"><h2>From the study shelf</h2><p class="sx-lead">A few of the things waiting for you.</p><div class="sx-rg">' + jump + '</div><p class="sx-note"><a class="sx-chg" href="#/class">See the whole study shelf</a></p></div></section>' +
    campusAd(n) +
    '<section class="sx-sec"><div class="wrap"><h2 style="margin-bottom:28px">Why GraphPaper</h2><div class="sx-why">' + why + '</div></div></section>' +
    '<section class="sx-sec"><div class="wrap sx-ab"><h2>About GraphPaper</h2><div><p style="margin:0 0 16px">GraphPaper is a free study hub for CBSE students. Every notice, book and paper links back to the official CBSE or NCERT website, and nothing here is hosted by us.</p><a class="btn" href="#/about">Read more about GraphPaper</a></div></div></section>' +
    psAd();
}
function homeReturning(){
  var c = ST.cls;
  return studentHome(c);
}

ST.fs = ""; ST.fsub = ""; ST.fy = ""; ST.up = uPreset("");
function ucount(l){ return "Showing " + l.n + " current notice" + (l.n === 1 ? "" : "s") + (l.a ? " and " + l.a + " archived" : ""); }
function listHtml(){
  var f = uFilter(ST.up), card = function(x){ return noticeCard(x); };
  var cur = f.cur.length ? f.cur.map(card).join("") : loadingOrEmpty("No current notices match these filters." + (f.arc.length ? " See the archived notices below." : ""));
  var arc = f.arc.length ? '<details class="arch" open><summary>Archived notices (' + f.arc.length + ')</summary><p class="meta" style="margin:-8px 0 16px">Older than about six months. They may be out of date, so check CBSE for newer notices.</p><div class="grid g3">' + f.arc.map(card).join("") + '</div></details>' : '';
  return {n: f.cur.length, a: f.arc.length, html: cur, arc: arc};
}
function uSelect(id, label, opts, val){
  return '<div><div class="flab"><label for="' + id + '">' + label + '</label></div><select id="' + id + '" class="sel"><option value="">All</option>' + opts.map(function(o){ return '<option' + (o === val ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join("") + '</select></div>';
}
VIEWS.updates = function(r){
  var P = uPreset(r.arg); ST.up = P;
  var t = r.q.get("type"); if (!r.arg && t && (t === "all" || TYPES[t])) ST.type = t;
  var qq = r.q.get("q"); if (qq !== null) ST.q = qq;
  var info = UCAT[r.arg];
  var h1 = info ? "CBSE " + info[1] : P.cls ? "CBSE notices for Class " + P.cls : "All updates";
  var lead = info ? info[2] : P.cls ? "Circulars, date sheets, syllabus changes and results that name Class " + P.cls + " in the CBSE notice title. Notices sent to every class may not name one, so check All updates too." : "Every CBSE notice, newest first. Current notices come first, and older ones are archived below.";
  var curT = P.type || (r.arg ? "" : ST.type);
  var cnt = {}; ST.items.forEach(function(x){ cnt[x.tag] = (cnt[x.tag] || 0) + 1; });
  var types = '<a class="f" href="#/updates' + (P.cls ? '/class-' + P.cls : '') + '" aria-current="' + (!P.type && ST.type === "all" && (!r.arg || P.cls) ? "page" : "false") + '">All</a>' + TYPE_KEYS.filter(function(k){ return cnt[k] || curT === k; }).map(function(k){
    return '<a class="f" href="#/updates/' + UCAT_SLUG[k] + '" aria-current="' + (curT === k ? "page" : "false") + '">' + esc(TYPES[k].plural) + '</a>';
  }).join("");
  var cls = [9, 10, 11, 12].filter(function(c){ return uFilter(uPreset("class-" + c), true).cur.length + uFilter(uPreset("class-" + c), true).arc.length; }).map(function(c){ return '<a class="f" href="#/updates/class-' + c + '" aria-current="' + (P.cls === String(c) ? "page" : "false") + '">Class ' + c + '</a>'; }).join("");
  var streams = ["Science", "Commerce", "Humanities"].map(function(v){ return '<button class="f" data-act="uf" data-k="fs" data-v="' + v + '" aria-pressed="' + (ST.fs === v ? "true" : "false") + '">' + v + '</button>'; }).join("");
  var subs = {}, yrs = {};
  ST.items.forEach(function(x){ var m = nmeta(x); m.subjects.forEach(function(s){ subs[s] = 1; }); if (m.year) yrs[m.year] = 1; });
  var l = listHtml();
  return '<div class="wrap sec"><div class="crumb"><a href="#/home">Home</a> / ' + (r.arg && (info || P.cls) ? '<a href="#/updates">Updates</a> / <b>' + esc(h1) + '</b>' : '<b>Updates</b>') + '</div>' +
    '<div class="head"><div class="tile" style="background:var(--a1)">' + ico("news", 28) + '</div><div style="flex:1 1 320px"><h1 id="pg" tabindex="-1" style="font-size:clamp(34px,5vw,52px)">' + esc(h1) + '</h1><p style="margin:6px 0 0;color:var(--mut);max-width:680px">' + esc(lead) + '</p></div></div>' +
    '<p class="meta" style="margin:0 0 24px">' + (CHECKED ? 'CBSE’s notice lists last checked on ' + esc(fmt(CHECKED)) + '. ' : '') + 'CBSE’s sites are checked every 15 minutes, so a new notice usually appears here within about 20 minutes. Also look at cbse.gov.in for anything urgent.</p>' +
    '<div class="search" style="max-width:560px;margin-bottom:20px"><label for="uq" style="position:absolute;left:-9999px">Search updates</label><input id="uq" type="search" placeholder="Search updates" value="' + esc(ST.q) + '" autocomplete="off"></div>' +
    '<div class="flab">Type</div><div class="chips" role="group" aria-label="Type" style="margin-bottom:16px">' + types + '</div>' +
    '<div style="display:flex;flex-wrap:wrap;gap:16px;margin-bottom:20px">' + uSelect("uyr", "Exam year", Object.keys(yrs).sort().reverse(), ST.fy) + '</div>' +
    '<div class="meta" id="ucount" aria-live="polite" style="margin-bottom:16px">' + ucount(l) + '</div><div class="grid g3" id="ulist">' + l.html + '</div><div id="uarc">' + l.arc + '</div>' +
    '<p class="meta" style="margin-top:40px">Notices that name a class: ' + cls.replace(/class="f"/g, 'style="text-decoration:underline;font-weight:700;margin-right:12px"') + '</p></div>';
};

/* A notice page has three looks, so reading several in a row does not feel repetitive. The look depends only on the
   notice, so a notice always looks the same: date sheets, results and syllabus changes are "student", circulars that
   name a class are "dashboard", all other circulars are "editorial". ?look=name previews a look. */
function noticeLook(x, want){
  if (want === "editorial" || want === "dashboard" || want === "student") return want;
  return x.tag !== "Circular" ? "student" : nmeta(x).classes.length ? "dashboard" : "editorial";
}
VIEWS.notice = function(r){
  var x = findNotice(r.arg);
  if (!x) return '<div class="wrap sec"><div class="crumb"><a href="#/home">Home</a> / <a href="#/updates">Updates</a></div><h1 id="pg" tabindex="-1" style="font-size:clamp(30px,5vw,48px)">' + (ST.loaded ? 'Notice not found' : 'Loading...') + '</h1><p style="color:var(--mut)">' + (ST.loaded ? 'This notice may have been removed. <a href="#/updates" style="text-decoration:underline;font-weight:700">See all updates</a>.' : '') + '</p></div>';
  var t = typeOf(x), url = safeUrl(x.url), m = nmeta(x), look = noticeLook(x, r.q && r.q.get("look"));
  var more = ST.items.filter(function(i){ return i.id !== x.id && !nmeta(i).archived; });
  more = more.filter(function(i){ return i.tag === x.tag; }).concat(more.filter(function(i){ return i.tag !== x.tag; })).slice(0, 3);
  var affects = esc(m.affects) + (m.affectsAuto ? ' <small>(from the title)</small>' : '');
  var facts = [["Published", esc(fmt(x.date))]].concat(CHECKED ? [["Last checked", esc(fmt(CHECKED))]] : [], [["Status", m.archived ? "Archived" : "Current"], ["Type", esc(t.label)], ["Who it affects", affects]],
    x.deadline ? [["Deadline", esc(x.deadline)]] : [], m.year ? [["Exam year", esc(m.year)]] : [], m.subjects.length ? [["Subject", esc(m.subjects.join(", "))]] : [], [["Source", esc(host(url))]]);
  var dl = '<dl class="nx-facts">' + facts.map(function(f){ return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join("") + '</dl>';
  var crumb = '<div class="crumb"><a href="#/home">Home</a> / <a href="#/updates">Updates</a> / <a href="#/updates/' + UCAT_SLUG[x.tag] + '">' + esc(t.label) + '</a></div>';
  var tags = '<div class="nx-tags">' + pill(x, m.archived ? '<span class="pill tag-arch">Archived</span>' : isNew(x.date) ? '<span class="pill" style="background:var(--a3)">New</span>' : '') + '<b>CBSE</b></div>';
  var title = '<h1 id="pg" tabindex="-1">' + esc(x.title) + '</h1>';
  var open = '<div class="nx-act"><a class="btn dark offbtn" href="' + esc(url) + '" target="_blank" rel="noopener">Open the official notice ' + IC_EXT + '</a><button class="btn dark nx-shr" data-act="share" type="button" aria-label="Share this notice"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg></button></div><div id="shmsg" class="meta" role="status"></div>';
  var old = m.archived ? '<div class="nx-box"><b>This notice is archived.</b> It was published ' + esc(ageText(m)) + ' and may be out of date. Check CBSE for newer notices on the same topic.</div>' : '';
  var links = '<a href="#/updates/' + UCAT_SLUG[x.tag] + '">More CBSE ' + esc(UCAT[UCAT_SLUG[x.tag]][1]) + '</a>' + m.classes.filter(function(c){ return c >= 9; }).map(function(c){ return '<a href="#/updates/class-' + c + '">Class ' + c + ' notices</a>'; }).join("");
  var note = '<p class="meta">The official file is the only authority for dates and rules.</p>';
  var rows = '<ul class="nx-list">' + more.map(function(i){ return '<li><a href="#/notice/' + esc(i.slug || i.id) + '"><small>' + esc(fmt(i.date)) + ' \u00b7 ' + esc(typeOf(i).label) + '</small>' + esc(i.title) + '</a></li>'; }).join("") + '</ul>';
  var body;
  if (look === "editorial"){
    body = '<article class="nx-col">' + crumb + '<header class="nx-mast">' + tags + title + '<p>Published ' + esc(fmt(x.date)) + ' \u00b7 ' + esc(host(url)) + ' \u00b7 For ' + affects + '</p></header>' + old +
      (x.summary ? '<p class="nx-lede">' + esc(x.summary) + '</p>' : '') + open + note + '<h2>Notice details</h2>' + dl + '<div class="nx-links">' + links + '</div>' + relatedBox(x) + '<h2>Read next</h2>' + rows + '</article>';
  } else if (look === "dashboard"){
    body = crumb + '<div class="nx-dash"><header>' + tags + title + '</header><div class="nx-main">' + old + (x.summary ? '<div class="nx-box"><h2>In short</h2><p>' + esc(x.summary) + '</p></div>' : '') + open + note + '</div>' +
      '<aside><div class="nx-box"><h2>Details</h2>' + dl + '</div><div class="nx-box"><h2>Quick links</h2><div class="nx-links">' + links + '<a href="' + esc(url) + '" target="_blank" rel="noopener">Official source ' + IC_EXT + '</a></div></div>' + relatedBox(x) + '</aside>' +
      '<section><h2>More from CBSE</h2>' + rows + '</section></div>';
  } else {
    body = '<div class="nx-col">' + crumb + tags + title + '<div class="nx-key" style="--kc:var(' + t.c + ')"><small>' + (x.summary ? 'Key update' : 'At a glance') + '</small><p>' + (x.summary ? esc(x.summary) : esc(t.label) + ' published ' + esc(fmt(x.date))) + '</p><span>For: ' + affects + '</span>' + (x.deadline ? '<span>Deadline: ' + esc(x.deadline) + '</span>' : '') + '</div>' +
      old + open + note + dl + '<div class="nx-links">' + links + '</div>' + relatedBox(x) + '</div><div class="nx-cards"><h2>More from CBSE</h2><div class="grid g3">' + more.map(function(i){ return noticeCard(i, true); }).join("") + '</div></div>';
  }
  var tg = '<p class="nx-tg">Get new CBSE notices on your phone. <a href="' + TGURL + '" target="_blank" rel="noopener">Join our Telegram channel</a></p>';
  return '<div class="wrap sec nx nx-' + look + '">' + body + tg + '</div>';
};

/* ---------- blog ---------- */
function blogFind(a){ var x = null; (BLOG || []).forEach(function(p){ if (p.slug === a) x = p; }); return x; }
function blogCls(p){ return p.cls.length === 4 ? "Class 9 to 12" : "Class " + p.cls.join(", "); }
function blogCol(p){ var h = 0, i; for (i = 0; i < p.catSlug.length; i++) h = (h + p.catSlug.charCodeAt(i)) % 4; return "--a" + (h + 1); }
function blogCard(p, small){
  var u = "#/blog/" + encodeURIComponent(p.slug);
  return '<article class="bl" style="--c:var(' + blogCol(p) + ')"><div class="bl-k"><span class="bl-cat"><i aria-hidden="true"></i>' + esc(p.cat) + '</span><span>' + p.read + ' min read</span></div>' +
    '<h3' + (small ? '' : ' role="heading" aria-level="2"') + '><a href="' + u + '">' + esc(p.title) + '</a></h3><p>' + esc(p.description) + '</p>' +
    '<div class="bl-m">' + esc(fmt(p.date)) + ' \u00b7 ' + esc(blogCls(p)) + '</div></article>';
}
function blogState(msg){ return '<div class="wrap sec"><div class="crumb"><a href="#/home">Home</a> / <b>Blog</b></div><h1 id="pg" tabindex="-1" style="font-size:clamp(30px,5vw,48px)">' + esc(msg) + '</h1></div>'; }
function blogIndex(){
  if (!BLOG && !ST.blogFail) return blogState("Loading...");
  var all = BLOG || [], cats = {}, ccls = {};
  all.forEach(function(p){ cats[p.catSlug] = p.cat; p.cls.forEach(function(c){ ccls[c] = 1; }); });
  var list = all.filter(function(p){ return (!ST.bcat || p.catSlug === ST.bcat) && (!ST.bcls || p.cls.indexOf(+ST.bcls) > -1); });
  function chip(k, v, label, cur){ return '<button class="f" data-act="bf" data-k="' + k + '" data-v="' + esc(v) + '" aria-pressed="' + (cur === v ? "true" : "false") + '">' + esc(label) + '</button>'; }
  var catChips = Object.keys(cats).length > 1 ? '<div class="flab">Topic</div><div class="chips" role="group" aria-label="Topic" style="margin-bottom:16px">' + chip("bcat", "", "All", ST.bcat) + Object.keys(cats).sort().map(function(k){ return chip("bcat", k, cats[k], ST.bcat); }).join("") + '</div>' : "";
  var clsChips = '<div class="flab">Class</div><div class="chips" role="group" aria-label="Class" style="margin-bottom:24px">' + chip("bcls", "", "All", ST.bcls) + [9, 10, 11, 12].filter(function(c){ return ccls[c]; }).map(function(c){ return chip("bcls", String(c), "Class " + c, ST.bcls); }).join("") + '</div>';
  return '<div class="wrap sec"><div class="crumb"><a href="#/home">Home</a> / <b>Blog</b></div>' +
    '<div class="head"><div class="tile" style="background:var(--a2)">' + ico("notes", 28) + '</div><div style="flex:1 1 320px"><h1 id="pg" tabindex="-1" style="font-size:clamp(34px,5vw,52px)">Blog</h1><p style="margin:6px 0 0;color:var(--mut);max-width:680px">Guides and explainers for Class 9 to 12 students, written by the GraphPaper team.</p></div></div>' +
    (all.length ? (all.length > 1 ? catChips + clsChips : "") + '<div class="meta" id="bcount" aria-live="polite" style="margin-bottom:16px">' + plu(list.length, "post") + '</div>' +
      '<div class="bl-grid" id="blist">' + (list.length ? list.map(function(p){ return blogCard(p); }).join("") : '<div class="card" style="grid-column:1/-1;text-align:center">No posts match yet.</div>') + '</div>'
      : '<div class="card" style="text-align:center">No posts yet. Check back soon.</div>') + '</div>';
}
function blogPost(r){
  if (!BLOG && !ST.blogFail) return blogState("Loading...");
  var p = blogFind(r.arg);
  if (!p) return '<div class="wrap sec"><div class="crumb"><a href="#/home">Home</a> / <a href="#/blog">Blog</a></div><h1 id="pg" tabindex="-1" style="font-size:clamp(30px,5vw,48px)">Post not found</h1><p style="color:var(--mut)">This post may have been moved or removed. <a href="#/blog" style="text-decoration:underline;font-weight:700">See all posts</a>.</p></div>';
  var more = BLOG.filter(function(i){ return i.slug !== p.slug; });
  more = more.filter(function(i){ return i.catSlug === p.catSlug; }).concat(more.filter(function(i){ return i.catSlug !== p.catSlug; })).slice(0, 3);
  var rc = p.cls.length <= 2 ? p.cls : (ST.cls ? [+ST.cls] : []);
  var when = 'Published ' + esc(fmt(p.date)) + (p.updated && p.updated !== p.date ? ' \u00b7 Updated ' + esc(fmt(p.updated)) : '') + ' \u00b7 ' + p.read + ' min read \u00b7 ' + esc(blogCls(p));
  return '<div class="wrap sec" style="padding-bottom:64px"><div class="crumb"><a href="#/home">Home</a> / <a href="#/blog">Blog</a> / <b>' + esc(p.title) + '</b></div>' +
    '<div style="display:flex;flex-wrap:wrap;gap:32px;align-items:flex-start"><article style="flex:1 1 560px;min-width:0">' +
    '<div style="margin-bottom:16px"><span class="pill" style="background:var(' + blogCol(p) + ')">' + esc(p.cat) + '</span></div>' +
    '<h1 id="pg" tabindex="-1" style="font-size:clamp(28px,4.6vw,46px);line-height:1.15;overflow-wrap:anywhere">' + esc(p.title) + '</h1>' +
    '<p style="margin:14px 0 6px;color:var(--mut);font-size:19px;max-width:680px">' + esc(p.description) + '</p><div class="meta" style="margin-bottom:16px">' + when + '</div>' +
    '<div class="nx-act" style="margin-bottom:28px"><button class="btn dark nx-shr" data-act="share" type="button" aria-label="Share this post"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg></button></div><div id="shmsg" class="meta" role="status" style="margin:-16px 0 24px"></div>' +
    '<div class="prose">' + p.html + '</div></article>' +
    '<aside style="flex:1 1 260px;max-width:340px;display:flex;flex-direction:column;gap:16px;min-width:0">' +
    relatedBox(p, rc) + '</aside></div>' +
    (more.length ? '<div style="margin-top:56px"><h2>More from the blog</h2><div class="bl-grid">' + more.map(function(p){ return blogCard(p, true); }).join("") + '</div></div>' : '') + '</div>';
}
VIEWS.blog = function(r){ return r.arg ? blogPost(r) : blogIndex(); };

var SYLKEY = {"9":"IX", "10":"X", "11":"XI-XII", "12":"XI-XII"};
var SYL2BOOK = {"English Core":"English", "English Elective":"English", "Hindi Core":"Hindi", "Hindi Elective":"Hindi", "Sanskrit Core":"Other books", "Sanskrit Elective":"Other books", "Computer Science":"Other books", "Informatics Practices":"Other books", "Biotechnology":"Other books", "Psychology":"Psychology", "Accountancy":"Accountancy", "Business Studies":"Business Studies", "Economics":"Economics", "History":"History", "Geography":"Geography", "Political Science":"Political Science", "Sociology":"Sociology", "Fine Arts":"Other books", "Home Science":"Other books", "Sanskrit":"Other books", "Vocational Education (Kaushal Vikas)":"Other books", "Physical Education & Well Being":"Other books", "Physical Education":"Other books", "Health and Physical Education":"Other books", "Art Education":"Other books", "Knowledge Tradition - Practices India":"Other books", "Hindi Course-A":"Hindi", "Hindi Course-B":"Hindi", "English - Language and Literature":"English", "Mathematics":"Mathematics", "Science":"Science", "Social Science":"Social Science", "English":"English", "Hindi":"Hindi", "Physics":"Physics", "Chemistry":"Chemistry", "Biology":"Biology"};
var SYL2SUB = {"Sanskrit Core":"Sanskrit", "Sanskrit Elective":"Sanskrit", "Sanskrit":"Sanskrit", "Computer Science":"Computer Science", "Informatics Practices":"Informatics Practices", "Biotechnology":"Biotechnology", "Fine Arts":"Fine Arts", "Home Science":"Home Science", "Vocational Education (Kaushal Vikas)":"Skill Education", "Physical Education & Well Being":"Physical Education", "Physical Education":"Physical Education", "Health and Physical Education":"Physical Education", "Art Education":"Arts", "Knowledge Tradition - Practices India":"Knowledge Traditions"};
function sylBookLink(name, c){
  var sub = SYL2BOOK[name]; if (!sub) return "";
  var want = SYL2SUB[name];
  return classBooks(c).some(function(b){ return foldOf(b) === sub && (!want || b.sub === want) && streamOk(b); }) ? '<small><a href="#/books?sub=' + encodeURIComponent(sub) + '" style="font-weight:700;text-decoration:underline">See NCERT chapters</a></small>' : "";
}
function sylGroups(part, c){
  if (!hasStreams(c)) return part.groups;
  var mine = [], rest = [], out = [];
  part.groups.forEach(function(g){ if (g.name === "Academic subjects") g.items.forEach(function(it){ (inStream(it[0]) ? mine : rest).push(it); }); });
  out.push({name: ST.stream + " subjects", items: mine, open: true});
  part.groups.forEach(function(g){ if (g.name === "Languages" || g.name === "Internal assessment subjects") out.push(g); });
  out.splice(2, 0, {name: "Other subjects", items: rest});
  return out;
}
function sylHtml(c, q){
  var part = SYL.parts[SYLKEY[c]], out = "", n = 0;
  sylGroups(part, c).forEach(function(g, gi){
    var items = g.items.filter(function(it){ return !q || it[0].toLowerCase().indexOf(q) !== -1; });
    if (!items.length) return;
    n += items.length;
    var open = q || g.open || gi === 0 && (g.name === "Main subjects" || g.name === "Academic subjects") || ST.bfold["syl:" + g.name];
    var col = ["--a3", "--a1", "--a4", "--a2"][gi % 4];
    var rows = items.map(function(it){
      return '<div class="chr"><span class="no">PDF</span><a class="tt" style="font-weight:700" href="' + it[1] + '" target="_blank" rel="noopener">' + esc(it[0]) + '</a><span aria-hidden="true">' + IC_EXT + '</span>' + sylBookLink(it[0], c) + '</div>';
    }).join("");
    out += '<details class="book folder" style="--sh:var(' + col + ')"' + (open ? ' open' : '') + ' data-fold="syl:' + esc(g.name) + '"><summary><span class="bi" style="background:var(' + col + ')">' + ico("list", 24) + '</span><span class="bt"><b>' + esc(g.name) + '</b><span>' + items.length + ' subject file' + (items.length === 1 ? '' : 's') + (q ? ' match' : '') + '</span></span>' + ico("chev", 16, "car") + '</summary><div class="chs" style="border-top:2px solid var(--gl)">' + rows + '</div></details>';
  });
  return {n:n, html: out || '<div class="card" style="box-shadow:0 6px 0 var(--a1)">No subject found. Try another name.</div>'};
}
ST.sq = "";
VIEWS.syllabus = function(){
  var c = ST.cls || "10", key = SYLKEY[c], body, intro = "";
  var crumb = '<div class="crumb"><a href="#/home">Home</a> / <a href="#/class">Study shelf</a> / <b>Syllabus</b></div>';
  var cbse = '<a class="btn" href="https://cbseacademic.nic.in/curriculum_2027.html" target="_blank" rel="noopener" style="margin-top:12px">Open CBSE curriculum page ' + IC_EXT + '</a>';
  if (!key) {
    body = '<div class="card" style="--sh:var(--a3)"><h3 style="font-size:22px">No CBSE syllabus PDFs for Class ' + c + '</h3><div class="meta">CBSE publishes syllabus PDFs for Classes 9 to 12 only. For Class ' + c + ', the NCERT textbooks are the best guide to what is taught.</div><a class="btn dark" href="#/books" style="margin-top:12px">Open NCERT books</a></div>';
  } else if (!SYL) {
    body = '<div class="card" style="--sh:var(--a1)">' + (ST.sylFail ? 'The syllabus list could not be loaded. You can open it on CBSE directly.' + cbse : 'Loading syllabus...') + '</div>';
  } else {
    var part = SYL.parts[key];
    intro = '<a class="card sm" href="' + part.intro + '" target="_blank" rel="noopener" style="--sh:var(--a5);margin-bottom:20px"><h3 role="heading" aria-level="2">Read this first</h3><div class="meta">CBSE\'s introduction to the ' + (key === "XI-XII" ? "senior secondary" : "secondary") + ' curriculum explains how the syllabus, marks and subject groups work.</div><span class="more">Open PDF ' + IC_EXT + '</span></a>';
    body = intro +
     '<div class="search" style="max-width:560px;margin-bottom:16px"><label for="sq" style="position:absolute;left:-9999px">Search subjects</label><input id="sq" type="search" placeholder="Search subjects" value="' + esc(ST.sq) + '" autocomplete="off"></div>' +
     '<div class="grid" id="slist" style="grid-template-columns:repeat(auto-fit,minmax(min(380px,100%),1fr));align-items:start">' + sylHtml(c, ST.sq.trim().toLowerCase()).html + '</div>';
  }
  var lead = !key ? 'CBSE publishes syllabus PDFs for Classes 9 to 12.' : 'Official CBSE syllabus for Class ' + c + ', session 2026-27' + (+c >= 11 ? '. One PDF per subject covers both Class 11 and 12. ' + ST.stream + ' subjects are listed first.' : '. Pick a subject to open its PDF.');
  return '<div class="wrap sec">' + crumb +
   '<div class="head"><div class="tile" style="background:var(--a2)">' + ico("list", 28) + '</div><div style="flex:1 1 320px"><h1 id="pg" tabindex="-1" style="font-size:clamp(34px,5vw,54px)">Syllabus</h1><p>' + lead + '</p></div></div>' + body +
   '<p class="note" style="margin-top:24px;color:var(--mut);font-size:15px">CBSE can change the syllabus during the year. <a href="#/updates?type=Syllabus%20Change" style="font-weight:700;text-decoration:underline">See syllabus change notices</a>.</p></div>';
};

var PMAIN = {
  X: /^(science|mathematics|social science|english|hindi|sanskrit|urdu)/i,
  XII: /^(physics|chemistry|biology|mathematics|applied math|english|hindi|accountancy|business studies|economics|history|geography|political science|computer science|informatics|physical education|psychology|sociology)/i
};
ST.pt = "sample"; ST.py = ""; ST.pe = "main"; ST.pq = "";
function chipRow(label, act, opts, cur){
  return '<div class="chips" role="group" aria-label="' + label + '" style="margin-bottom:14px">' + opts.map(function(o){ return '<button class="f" data-act="' + act + '" data-v="' + esc(o[0]) + '" aria-pressed="' + (cur === o[0] ? "true" : "false") + '">' + esc(o[1]) + '</button>'; }).join("") + '</div>';
}
function pillA(href, text){ var dl = /^download/i.test(text); return '<a class="fpill' + (/marking|solution|answer|scheme/i.test(text) ? ' alt' : '') + (dl ? ' dl' : '') + '" href="' + href + '" target="_blank" rel="noopener">' + text + (dl ? '' : IC_EXT) + '</a>'; }
function papRows(items, mk, q, cls, open1){
  var main = [], other = [];
  items.forEach(function(it){
    if (q && it[0].toLowerCase().indexOf(q) === -1) return;
    (PMAIN[cls].test(it[0]) && (cls !== "XII" || inStream(it[0])) && !q ? main : other).push(it);
  });
  function grp(name, list, col, open){
    if (!list.length) return "";
    return '<details class="book folder" style="--sh:var(' + col + ')"' + (open || q || ST.bfold["pap:" + name] ? ' open' : '') + ' data-fold="pap:' + name + '"><summary><span class="bi" style="background:var(' + col + ')">' + ico("doc", 24) + '</span><span class="bt"><b>' + name + '</b><span>' + list.length + ' subject' + (list.length === 1 ? '' : 's') + (q ? ' match' : '') + '</span></span>' + ico("chev", 16, "car") + '</summary><div class="chs" style="border-top:2px solid var(--gl)">' +
      list.map(function(it){ return '<div class="frow"><div class="fn">' + esc(it[0]) + '</div><div class="fps">' + mk(it) + '</div></div>'; }).join("") + '</div></details>';
  }
  var html = q ? grp("Matching subjects", other, "--a3", true) : grp(cls === "XII" && hasStreams(ST.cls) ? ST.stream + " subjects" : "Main subjects", main, "--a3", true) + grp("Other subjects", other, "--a1", false);
  return html || '<div class="card" style="box-shadow:0 6px 0 var(--a1)">No subject found. Try another name.</div>';
}
function papBody(c){
  var key = c === "10" ? "X" : "XII", q = ST.pq.trim().toLowerCase(), out;
  if (ST.pt === "sample") {
    var sq = PAP.sqp[key];
    out = papRows(sq.items, function(it){
      return (it[1] ? pillA(sq.base + it[1], "Sample paper") : "") + (it[2] ? pillA(sq.base + it[2], "Marking scheme") : "");
    }, q, key);
  } else {
    var years = Object.keys(PAP.pyq[key]).sort().reverse();
    if (years.indexOf(ST.py) < 0) ST.py = years[0];
    var yd = PAP.pyq[key][ST.py];
    if (!yd[ST.pe]) ST.pe = yd.main ? "main" : "comp";
    var slot = yd[ST.pe];
    out = papRows(slot.items, function(it){
      var kind = /\.pdf$/i.test(it[1]) ? "PDF" : "ZIP";
      return pillA(slot.base + it[1], "Download " + kind + (it[2] ? " · " + (it[2] < 1 ? "under 1" : Math.round(it[2])) + " MB" : "") + "");
    }, q, key);
  }
  return out;
}
function papCtl(c){
  var key = c === "10" ? "X" : "XII", html = ST.pm ? "" : chipRow("Paper type", "pt", [["sample", "Sample papers 2026-27"], ["pyq", "Previous years"]], ST.pt);
  if (ST.pt === "pyq") {
    var years = Object.keys(PAP.pyq[key]).sort().reverse();
    if (years.indexOf(ST.py) < 0) ST.py = years[0];
    var yd = PAP.pyq[key][ST.py], second = key === "X" && ST.py === "2026";
    html += chipRow("Year", "py", years.map(function(y){ return [y, y]; }), ST.py);
    var ex = [["main", "Main exam"]]; if (yd.comp) ex.push(["comp", second ? "Second board exam" : "Compartment"]);
    html += chipRow("Exam", "pe", ex, ST.pe);
  }
  return html;
}
VIEWS.papers = function(){
  var c = ST.cls || "10", ok = c === "10" || c === "12", body;
  if (!ok) {
    body = '<div class="card" style="--sh:var(--a3)"><h3 style="font-size:22px">Board papers are for Class 10 and 12</h3><div class="meta">CBSE sets board exam papers for Class 10 and Class 12 only. <a href="#/welcome" style="font-weight:700;text-decoration:underline">Change class</a> to see them.</div></div>';
  } else if (!PAP) {
    body = '<div class="card" style="--sh:var(--a1)">' + (ST.papFail ? 'The papers list could not be loaded. You can open CBSE directly.<a class="btn" href="https://www.cbse.gov.in/cbsenew/question-paper.html" target="_blank" rel="noopener" style="margin-top:12px">Open CBSE question papers ' + IC_EXT + '</a>' : 'Loading papers...') + '</div>';
  } else {
    body = '<div id="pctl">' + papCtl(c) + '</div>' +
      '<div class="search" style="max-width:560px;margin-bottom:16px"><label for="pq" style="position:absolute;left:-9999px">Search subjects</label><input id="pq" type="search" placeholder="Search subjects" value="' + esc(ST.pq) + '" autocomplete="off"></div>' +
      '<div class="grid" id="plist" style="grid-template-columns:repeat(auto-fit,minmax(min(380px,100%),1fr));align-items:start">' + papBody(c) + '</div>';
  }
  var lead = !ok ? 'Sample papers and previous years\' board papers, straight from CBSE.' : ST.pt === "sample" ? 'Official CBSE sample papers and marking schemes for the 2026-27 session, Class ' + c + '.' : 'Past board exam question papers for Class ' + c + ', from CBSE.';
  return '<div class="wrap sec"><div class="crumb"><a href="#/home">Home</a> / <a href="#/class">Study shelf</a> / ' + (ST.pm ? '<a href="#/papers">Papers</a> / <b>' + (ST.pm === "sample" ? "Sample papers" : "Previous years") + '</b>' : '<b>Papers</b>') + '</div>' +
   '<div class="head"><div class="tile" style="background:var(--a4)">' + ico("doc", 28) + '</div><div style="flex:1 1 320px"><h1 id="pg" tabindex="-1" style="font-size:clamp(34px,5vw,54px)">' + (ST.pm === "sample" ? "Sample papers 2026-27" : ST.pm === "pyq" ? "Previous year papers" : "Papers") + '</h1><p>' + lead + (ok && hasStreams(c) ? ' ' + ST.stream + ' subjects are listed first.' : '') + '</p></div></div>' + body +
   '<p class="note" style="margin-top:24px;color:var(--mut);font-size:15px">' + (ok && ST.pt === "pyq" ? 'Each previous-year file is a ZIP (or PDF) with that subject\'s papers, and may hold more than one set.' : '') + '</p></div>';
};

/* ---------- question bank ---------- */
var QB = null;
ST.qq = "";
function qbIcon(k){ k = String(k); return /ex/.test(k) && !/items/.test(k) ? "flask" : /apq/.test(k) ? "notes" : /cbse/.test(k) ? "qb" : /items/.test(k) ? "target" : /pyq/.test(k) ? "clock" : /syl/.test(k) ? "list" : "doc"; }
function qbGrp(key, name, count, unit, col, inner, q, open){
  if (!inner) return "";
  return '<details class="book folder" style="--sh:var(' + col + ')"' + (open || q || ST.bfold["qb:" + key] ? ' open' : '') + ' data-fold="qb:' + key + '"><summary><span class="bi" style="background:var(' + col + ')">' + ico(qbIcon(key), 24) + '</span><span class="bt"><b>' + esc(name) + '</b><span>' + count + ' ' + unit + (count === 1 ? '' : 's') + (q ? ' match' : '') + '</span></span>' + ico("chev", 16, "car") + '</summary><div class="chs" style="border-top:2px solid var(--gl)">' + inner + '</div></details>';
}
function qbRow(name, pills){
  return '<div class="frow"><div class="fn">' + esc(name) + '</div><div class="fps">' + pills + '</div></div>';
}
function qbHit(name, q){ return !q || name.toLowerCase().indexOf(q) > -1; }
function qbMb(m){ return m ? " \u00b7 " + (m < 1 ? "under 1" : Math.round(m)) + " MB" : ""; }
function qbSplit(list, mk){
  var mine = list.filter(function(r){ return inStream(r[0]); }), other = list.filter(function(r){ return !inStream(r[0]); });
  return mine.map(mk).join("") + (other.length ? otherBlk(other.map(mk).join(""), other.length) : "");
}
function qbBody(c){
  var q = ST.qq.trim().toLowerCase(), n = +c, B = QB.base, html = "", cnt;
  if (QB.cbse[c]){
    var rows = QB.cbse[c].filter(function(r){ return qbHit(r[0], q); });
    html += qbGrp("cbse", "CBSE question bank", rows.length, "subject", "--a2", qbSplit(rows, function(r){ return qbRow(r[0], pillA(B.cbse + r[1], "Open PDF" + qbMb(r[2]) + "")); }), q, true);
  }
  if (QB.apq[c]){
    var ys = Object.keys(QB.apq[c]);
    ys.forEach(function(y, i){
      var rs = QB.apq[c][y].filter(function(r){ return qbHit(r[0], q); });
      html += qbGrp("apq" + y, "Practice questions " + y, rs.length, "subject", "--a4", qbSplit(rs, function(r){ return qbRow(r[0], r[1].map(function(l){ return pillA(B.apq + l[1], esc(l[0]) + ""); }).join("")); }), q, false);
    });
  }
  if (QB.items[c]){
    var it = QB.items[c].filter(function(r){ return qbHit(r[0], q); });
    html += qbGrp("items", "Competency-based questions", it.length, "subject", "--a1", qbSplit(it, function(r){ return qbRow(r[0], r[1].map(function(l){ return pillA(B.items + l[1], esc(l[0]) + qbMb(l[2]) + ""); }).join("")); }), q, !QB.cbse[c]);
  }
  if (QB.ex[c]){
    var exOther = "", exN = 0;
    QB.ex[c].forEach(function(sj, i){
      var name = sj[0], hit = qbHit(name, q);
      function list(a){ return a.filter(function(l){ return hit || qbHit(l[0], q); }).map(function(l){ return '<a href="' + B.ex + l[1] + '" target="_blank" rel="noopener" class="frow ex"><span>' + esc(l[0]) + '</span><span class="go">' + IC_EXT + '</span></a>'; }).join(""); }
      var en = list(sj[1]), hi = list(sj[2]);
      if (!en && !hi) return;
      var inner = en + (hi ? '<div style="font-weight:700;margin:16px 0 0;padding-bottom:4px">\u0939\u093f\u0928\u094d\u0926\u0940 (Hindi medium)</div>' + hi : "");
      var eg = qbGrp("ex" + name, "NCERT Exemplar: " + name, (sj[1].length + sj[2].length), "file", "--a3", inner, q, false);
      if (inStream(name)) html += eg; else { exOther += eg; exN++; }
    });
    if (exOther) html += otherBlk('<div style="display:grid;gap:16px;margin-top:8px">' + exOther + '</div>', exN);
  }
  return html || '<div class="card" style="box-shadow:0 6px 0 var(--a1)">Nothing found. Try another subject name.</div>';
}
VIEWS.qbank = function(){
  var c = ST.cls || "10", n = +c, ok = n >= 6, body;
  if (!ok){
    body = '<div class="card" style="--sh:var(--a3)"><h3 style="font-size:22px">Question banks start from Class 6</h3><div class="meta">CBSE and NCERT publish question banks and exemplar problems from Class 6 onward. For Class ' + c + ', the NCERT books are the best practice. <a href="#/welcome" style="font-weight:700;text-decoration:underline">Change class</a> if you need.</div></div>';
  } else if (!QB){
    body = '<div class="card" style="--sh:var(--a1)">' + (ST.qbFail ? 'The question bank list could not be loaded. You can open CBSE directly.<a class="btn" href="https://cbseacademic.nic.in/" target="_blank" rel="noopener" style="margin-top:12px">Open CBSE Academic ' + IC_EXT + '</a>' : 'Loading question bank...') + '</div>';
  } else {
    body = '<div class="search" style="max-width:560px;margin-bottom:16px"><label for="qq" style="position:absolute;left:-9999px">Search subjects</label><input id="qq" type="search" placeholder="Search subjects" value="' + esc(ST.qq) + '" autocomplete="off"></div>' +
      '<div class="grid" id="qlist" style="grid-template-columns:repeat(auto-fit,minmax(min(380px,100%),1fr));align-items:start">' + qbBody(c) + '</div>';
  }
  var lead = !ok ? 'Question banks and practice questions, straight from CBSE and NCERT.' : n === 10 || n === 12 ? 'CBSE\'s own question bank and practice questions with marking schemes, plus NCERT Exemplar problems for Class ' + c + '.' : n === 11 ? 'NCERT Exemplar problems for Class 11 Maths, Physics, Chemistry and Biology.' : 'CBSE competency-based questions and NCERT Exemplar problems for Class ' + c + '.';
  return '<div class="wrap sec"><div class="crumb"><a href="#/home">Home</a> / <a href="#/class">Study shelf</a> / <b>Question bank</b></div>' +
   '<div class="head"><div class="tile" style="background:var(--a2)">' + ico("qb", 28) + '</div><div style="flex:1 1 320px"><h1 id="pg" tabindex="-1" style="font-size:clamp(34px,5vw,54px)">Question bank</h1><p>' + lead + (hasStreams(c) ? ' ' + ST.stream + ' subjects are listed first.' : '') + '</p></div></div>' + body +
   '<p class="note" style="margin-top:24px;color:var(--mut);font-size:15px">' + (ok && (n === 10 || n === 12) ? 'CBSE adds practice questions by session, so the newest ones may take a while to appear here.' : '') + '</p></div>';
};

/* ---------- subject pages (Class 9 to 12) ---------- */
function slug(s){ return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); }
var SUBALIAS = {"Mathematics":"(mathematics|applied math)", "Social Science":"social science"};
function subRe(f){ return new RegExp("^" + (SUBALIAS[f] || f.toLowerCase().replace(/[^a-z0-9 ]/g, ""))); }
function subjectFolds(c, byStream){
  var seen = [];
  classBooks(c).forEach(function(b){ var f = foldOf(b); if (f !== "Other books" && (!byStream || streamOk(b)) && seen.indexOf(f) < 0) seen.push(f); });
  var od = hasStreams(c) ? (byStream ? FOLD12S[(ST.stream || "Science").charAt(0)] : FOLD12) : FOLD10;
  return seen.sort(function(a, b){ var x = od.indexOf(a), y = od.indexOf(b); return (x < 0 ? 99 : x) - (y < 0 ? 99 : y); });
}
function subjectOf(r){
  var c = r.cls || ST.cls, found = null;
  if (!c || +c < 9) return null;
  subjectFolds(c, false).forEach(function(f){ if (slug(f) === r.arg) found = f; });
  return found;
}
function subHit(re){ return function(r){ return re.test(String(r[0]).toLowerCase()); }; }
function subSyl(c, re){
  var out = [];
  SYL.parts[SYLKEY[c]].groups.forEach(function(g){ g.items.forEach(function(it){ if (re.test(it[0].toLowerCase())) out.push(it); }); });
  return out;
}
function subSample(c, re){
  var sq = PAP.sqp[c === "10" ? "X" : "XII"];
  return sq.items.filter(subHit(re)).map(function(it){
    return qbRow(it[0], (it[1] ? pillA(sq.base + it[1], "Sample paper") : "") + (it[2] ? pillA(sq.base + it[2], "Marking scheme") : ""));
  });
}
function subPyq(c, re){
  var key = c === "10" ? "X" : "XII", out = "", cnt = 0;
  Object.keys(PAP.pyq[key]).sort().reverse().forEach(function(y){
    var yd = PAP.pyq[key][y], pills = "";
    ["main", "comp"].forEach(function(e){
      var slot = yd[e]; if (!slot) return;
      var hits = slot.items.filter(subHit(re));
      hits.forEach(function(it){
        var kind = /\.pdf$/i.test(it[1]) ? "PDF" : "ZIP", lab = e === "main" ? "Main exam" : (key === "X" && y === "2026" ? "Second board exam" : "Compartment");
        pills += pillA(slot.base + it[1], lab + (hits.length > 1 ? " \u00b7 " + esc(it[0]) : "") + " \u00b7 " + kind + (it[2] ? " \u00b7 " + (it[2] < 1 ? "under 1" : Math.round(it[2])) + " MB" : "") + "");
        cnt++;
      });
    });
    if (pills) out += qbRow(y, pills);
  });
  return {n: cnt, html: out};
}
function subExList(a){
  return a.map(function(l){ return '<a href="' + QB.base.ex + l[1] + '" target="_blank" rel="noopener" class="frow ex"><span>' + esc(l[0]) + '</span><span class="go">' + IC_EXT + '</span></a>'; }).join("");
}
function subQb(c, re, sg){
  var B = QB.base, out = [], hit = subHit(re), k = sg + ":";
  if (QB.cbse[c]){ var rows = QB.cbse[c].filter(hit); out.push(qbGrp(k + "cbse", "CBSE question bank", rows.length, "file", "--a2", rows.map(function(r){ return qbRow(r[0], pillA(B.cbse + r[1], "Open PDF" + qbMb(r[2]) + "")); }).join(""), "", false)); }
  if (QB.apq[c]) Object.keys(QB.apq[c]).forEach(function(y){
    var rs = QB.apq[c][y].filter(hit);
    out.push(qbGrp(k + "apq" + y, "Practice questions " + y, rs.length, "file", "--a4", rs.map(function(r){ return qbRow(r[0], r[1].map(function(l){ return pillA(B.apq + l[1], esc(l[0]) + ""); }).join("")); }).join(""), "", false));
  });
  if (QB.items[c]){ var it = QB.items[c].filter(hit); out.push(qbGrp(k + "items", "Competency-based questions", it.length, "file", "--a1", it.map(function(r){ return qbRow(r[0], r[1].map(function(l){ return pillA(B.items + l[1], esc(l[0]) + qbMb(l[2]) + ""); }).join("")); }).join(""), "", false)); }
  if (QB.ex[c]) QB.ex[c].filter(hit).forEach(function(sj){
    var inner = subExList(sj[1]) + (sj[2].length ? '<div style="font-weight:700;margin:16px 0 0;padding-bottom:4px">\u0939\u093f\u0928\u094d\u0926\u0940 (Hindi medium)</div>' + subExList(sj[2]) : "");
    out.push(qbGrp(k + "ex", "NCERT Exemplar: " + sj[0], sj[1].length + sj[2].length, "file", "--a3", inner, "", false));
  });
  return out.join("");
}
VIEWS.subject = function(r){
  var c = r.cls || ST.cls || "10", n = +c, f = subjectOf(r), cn = "Class " + c;
  var crumb = '<div class="crumb"><a href="#/home">Home</a> / <a href="#/class">Study shelf</a> / <b>' + (f ? esc(f) : 'Subject') + '</b></div>';
  if (!f){
    return '<div class="wrap sec">' + crumb + '<h1 id="pg" tabindex="-1" style="font-size:clamp(34px,5vw,52px)">' + (ST.booksLoaded ? 'Subject not found' : 'Loading...') + '</h1>' +
      '<div class="card" style="--sh:var(--a1)">' + (ST.booksLoaded ? 'There is no such subject page for ' + cn + '. <a href="#/class" style="font-weight:700;text-decoration:underline">Go to the study shelf</a>.' : 'Loading books...') + '</div></div>';
  }
  var sg = slug(f), re = subRe(f), col = subCol(f), cards = [];
  var bks = classBooks(c).filter(function(b){ return foldOf(b) === f; });
  if (n === 10) bks.sort(function(x, y){ return ORDER10.indexOf(x.code) - ORDER10.indexOf(y.code); });
  var chn = 0; bks.forEach(function(b){ chn += b.ch.length; });
  bks.forEach(function(b){ cards.push(bookBlock(b, b.ch, "", bks.length > 1 ? (b.short || b.title) : undefined, true)); });
  var loading = (!SYL && !ST.sylFail) || (!PAP && !ST.papFail && (n === 10 || n === 12)) || (!QB && !ST.qbFail);
  if (SYL){
    var sy = subSyl(c, re);
    cards.push(qbGrp(sg + ":syl", "Syllabus 2026-27", sy.length, "file", "--a3", sy.map(function(it){ return '<div class="chr"><span class="no">PDF</span><a class="tt" style="font-weight:700" href="' + it[1] + '" target="_blank" rel="noopener">' + esc(it[0]) + '</a><span aria-hidden="true">' + IC_EXT + '</span></div>'; }).join(""), "", true));
  }
  if (PAP && (n === 10 || n === 12)){
    var sm = subSample(c, re); cards.push(qbGrp(sg + ":sqp", "Sample papers 2026-27", sm.length, "paper", "--a4", sm.join(""), "", true));
    var py = subPyq(c, re); cards.push(qbGrp(sg + ":pyq", "Past board papers", py.n, "file", "--a1", py.html, "", false));
  }
  if (QB && n >= 9) cards.push(subQb(c, re, sg));
  var others = subjectFolds(c, false).filter(function(x){ return x !== f; });
  var lead = cn + ' ' + f + ' has ' + bks.length + ' NCERT book' + (bks.length === 1 ? '' : 's') + ' with ' + chn + ' chapters on the official site' + (bks.length ? ': ' + bks.map(function(b){ return esc(b.title); }).join(', ') : '') + '. The syllabus, papers and practice questions for this subject are below, all linked from the official sites.';
  return '<div class="wrap sec">' + crumb +
   '<div class="head"><div class="tile" style="background:var(' + col + ')">' + subIcon(f) + '</div><div style="flex:1 1 320px"><h1 id="pg" tabindex="-1" style="font-size:clamp(34px,5vw,54px)">' + cn + ' ' + esc(f) + '</h1><p>' + lead + '</p></div></div>' +
   '<div class="card" style="--sh:var(--a3);gap:10px;margin-bottom:22px;padding:20px 24px"><div data-prog="sub" data-c="' + c + '" data-f="' + esc(f) + '" style="display:flex;flex-direction:column;gap:10px">' + progInner(c, f) + '</div><div class="meta">Tick chapters as you finish them. Saved only on this device.</div></div>' +
   '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(380px,100%),1fr));align-items:start">' + cards.join("") + '</div>' +
   (loading ? '<div class="card" style="--sh:var(--a1);margin-top:20px">Loading the syllabus, papers and practice questions...</div>' : '') +
   (others.length ? '<h2 style="margin-top:48px">More ' + cn + ' subjects</h2><div style="display:flex;flex-wrap:wrap;gap:10px">' + others.map(function(x){ return '<a class="pill" href="#/subject/' + slug(x) + '" style="background:var(' + subCol(x) + ');padding:6px 16px;font-size:15px">' + esc(x) + '</a>'; }).join("") + '</div>' : '') +
   '<p class="note" style="margin-top:24px;color:var(--mut);font-size:15px">' + (hasStreams(c) ? 'The syllabus PDF covers both Class 11 and 12. ' : '') + '<a href="#/class" style="font-weight:700;text-decoration:underline">Back to the study shelf</a>.</p></div>';
};

/* ---------- calculator ---------- */
var CT = {to: 0, tm: 0}, CIRC = 2 * Math.PI * 52;
function calcRow(i){
  return '<div class="crow"><span class="cn">' + i + '</span><input inputmode="decimal" data-calc="o" aria-label="Marks obtained, subject ' + i + '" placeholder="Marks"><span aria-hidden="true">/</span><input inputmode="decimal" data-calc="m" value="100" aria-label="Out of, subject ' + i + '"><button class="rm" type="button" data-act="calcrm" aria-label="Remove subject ' + i + '">\u00d7</button><div class="rbar" aria-hidden="true"><i></i></div></div>';
}
function num(v){ var x = parseFloat(String(v).replace(",", ".")); return isFinite(x) ? x : null; }
function fx(x){ return (Math.round(x * 100) / 100).toString(); }
function calcGauge(pct){
  var v = $("#cgv"), t = $("#cgt"); if (!v) return;
  v.style.strokeDashoffset = pct === null ? CIRC : CIRC * (1 - Math.max(0, Math.min(100, pct)) / 100);
  t.innerHTML = pct === null ? "\u2013" : fx(pct) + "<small>%</small>";
}
function calcRun(){
  var out = $("#calcout"); if (!out) return;
  var list = [], bad = 0, best = +($('[data-calc="best"]') || {}).value || 0, all = 0;
  D.querySelectorAll("#calc .crow").forEach(function(r){
    var o = num(r.querySelector('[data-calc="o"]').value), m = num(r.querySelector('[data-calc="m"]').value), bar = r.querySelector(".rbar i");
    r.classList.remove("off", "bad"); bar.style.width = "0";
    if (o === null || m === null) return;
    if (m <= 0 || o < 0 || o > m){ bad++; r.classList.add("bad"); return; }
    bar.style.width = (o * 100 / m) + "%";
    list.push({o: o, m: m, row: r}); all++;
  });
  var used = list;
  if (best && list.length > best){ used = list.slice().sort(function(a, b){ return b.o / b.m - a.o / a.m; }).slice(0, best); }
  list.forEach(function(x){ if (used.indexOf(x) < 0) x.row.classList.add("off"); });
  var warn = bad ? bad + ' subject' + (bad === 1 ? ' was' : 's were') + ' left out: marks must be between 0 and the maximum.' : "";
  var to = 0, tm = 0; used.forEach(function(x){ to += x.o; tm += x.m; });
  CT = {to: to, tm: tm};
  calcGauge(tm ? to * 100 / tm : null);
  $("#cgm").innerHTML = tm ? '<b>' + fx(to) + ' out of ' + fx(tm) + '</b><span>in ' + used.length + ' subject' + (used.length === 1 ? '' : 's') + (used.length < all ? ' (best ' + used.length + ' of ' + all + ')' : '') + '</span>' : '<span>Type your marks to see the percentage.</span>';
  $("#cgw").textContent = warn;
  calcPlan();
}
function calcPlan(){
  var o = $("#planout"); if (!o) return;
  var tp = num(($('[data-calc="tp"]') || {}).value), rm = num(($('[data-calc="rm"]') || {}).value);
  if (tp === null || rm === null || rm <= 0 || tp < 0 || tp > 100){ o.textContent = "Enter a target percentage and the marks still to come."; return; }
  if (!CT.tm){ o.textContent = "Add your marks in the first card, then come back here."; return; }
  var need = tp / 100 * (CT.tm + rm) - CT.to;
  if (need <= 0) o.innerHTML = '<b>You are already there.</b> Even with zero in what is left, you stay at or above ' + fx(tp) + '%.';
  else if (need > rm) o.innerHTML = '<b>Out of reach.</b> Full marks in what is left gives ' + fx((CT.to + rm) * 100 / (CT.tm + rm)) + '% overall.';
  else o.innerHTML = 'You need <b>' + fx(need) + ' out of ' + fx(rm) + '</b> (' + fx(need * 100 / rm) + '%) to reach ' + fx(tp) + '% overall.';
}
function calcInput(t){
  var k = t.dataset.calc;
  if (k === "cg" || k === "pc" || k === "sl"){
    var v = num(t.value), cg = $('[data-calc="cg"]'), pc = $('[data-calc="pc"]'), sl = $('[data-calc="sl"]');
    if (v === null || v < 0){ if (k === "cg") pc.value = ""; else if (k === "pc") cg.value = ""; return; }
    var g = k === "pc" ? v / 9.5 : v;
    if (k !== "cg") cg.value = fx(g);
    if (k !== "pc") pc.value = fx(g * 9.5);
    if (k !== "sl") sl.value = Math.min(10, g);
    return;
  }
  if (k === "tp" || k === "rm"){ calcPlan(); return; }
  calcRun();
}
VIEWS.calculator = function(){
  var rows = ""; for (var i = 1; i <= 5; i++) rows += calcRow(i);
  var lab = 'display:flex;flex-direction:column;gap:6px;font-weight:600';
  return '<div class="wrap sec" style="max-width:860px"><div class="crumb"><a href="#/home">Home</a> / <b>Calculator</b></div>' +
   '<div class="head"><div class="tile" style="background:var(--a3)">' + ico("calc", 28) + '</div><div style="flex:1 1 320px"><h1 id="pg" tabindex="-1" style="font-size:clamp(34px,5vw,52px)">Percentage calculator</h1><p style="margin:6px 0 0;color:var(--mut)">Work out your percentage, convert CGPA, or plan the marks you still need. Nothing you type is saved or sent anywhere.</p></div></div>' +
   '<div style="display:flex;flex-direction:column;gap:22px">' +
   '<section class="card" style="--sh:var(--a2);gap:10px;padding:24px 26px"><h2 style="font-size:24px;margin:0">How to use these tools</h2><ol style="margin:0;padding-left:22px;display:flex;flex-direction:column;gap:6px"><li><b>Marks to percentage:</b> enter your marks and the maximum for each subject. Use Add subject for more, and Count to use only your best subjects.</li><li><b>Marks you still need:</b> fill the first card, then set a target percentage and the marks still to come.</li><li><b>CGPA and percentage:</b> type in either box, or slide, and the other updates.</li></ol><div class="meta">Nothing you type is saved or sent anywhere.</div></section>' +
   '<section class="card" id="calc" style="--sh:var(--a3);gap:14px;padding:24px 26px"><h2 style="font-size:24px;margin:0">Marks to percentage</h2><div class="meta">Enter the marks you got and the maximum marks for each subject.</div>' +
   '<div id="crows">' + rows + '</div>' +
   '<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center"><button class="btn" type="button" data-act="calcadd" style="padding:10px 20px">Add subject</button>' +
   '<label style="display:flex;align-items:center;gap:8px;font-weight:600">Count <select class="cin" data-calc="best" style="width:auto"><option value="0">all subjects</option><option value="5">best 5</option><option value="4">best 4</option><option value="3">best 3</option></select></label></div>' +
   '<div id="calcout" class="cout" aria-live="polite"><div class="cgauge"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="trk" cx="60" cy="60" r="52"/><circle class="val" id="cgv" cx="60" cy="60" r="52" transform="rotate(-90 60 60)"/></svg><div class="cv" id="cgt">\u2013</div></div><div class="cside"><div id="cgm" class="cm"><span>Type your marks to see the percentage.</span></div><div id="cgw" class="cw"></div></div></div>' +
   '<div class="meta">Some schools and colleges count only your best five subjects. Check the rule that applies to you.</div></section>' +
   '<section class="card" style="--sh:var(--a4);gap:12px;padding:24px 26px"><h2 style="font-size:24px;margin:0">Marks you still need</h2><div class="meta">Set a target for your overall percentage and the marks that are still to come. It uses the marks from the card above.</div>' +
   '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px"><label style="' + lab + '">Target percentage<input class="cin" inputmode="decimal" data-calc="tp" placeholder="e.g. 90"></label><label style="' + lab + '">Marks still to come<input class="cin" inputmode="decimal" data-calc="rm" value="100" placeholder="e.g. 100"></label></div>' +
   '<div id="planout" class="plan" aria-live="polite">Add your marks in the first card, then come back here.</div></section>' +
   '<section class="card" style="--sh:var(--a1);gap:12px;padding:24px 26px"><h2 style="font-size:24px;margin:0">CGPA and percentage</h2><div class="meta">CBSE says the overall indicative percentage of marks is 9.5 times the CGPA. Type in either box or slide.</div>' +
   '<input class="slide" type="range" min="0" max="10" step="0.1" value="0" data-calc="sl" aria-label="CGPA slider">' +
   '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px"><label style="' + lab + '">CGPA (out of 10)<input class="cin" inputmode="decimal" data-calc="cg" placeholder="e.g. 9.2"></label>' +
   '<label style="' + lab + '">Percentage<input class="cin" inputmode="decimal" data-calc="pc" placeholder="e.g. 87.4"></label></div>' +
   '<div class="meta">Source: <a href="https://www.cbse.gov.in/helpline/FAQs.pdf" target="_blank" rel="noopener" style="font-weight:700;text-decoration:underline">CBSE frequently asked questions (PDF) ' + IC_EXT + '</a>. CBSE calls this figure indicative, so confirm with the school or college that asks for it.</div></section>' +
   '</div><p class="note" style="margin-top:24px;color:var(--mut);font-size:15px">GraphPaper is not run by CBSE. This tool is a helper, and your marksheet is the official record.</p></div>';
};

/* ---------- chapter pages ---------- */
function chapterOf(r){
  var c = r.cls || ST.cls, found = null;
  if (!c || +c < 9) return null;
  classBooks(c).forEach(function(b){
    if (b.code !== r.ck || slug(foldOf(b)) !== r.arg) return;
    b.ch.forEach(function(h, i){ if (h[0] === r.cn) found = {b: b, h: h, i: i}; });
  });
  return found;
}
VIEWS.chapter = function(r){
  var ch = chapterOf(r), c = r.cls || ST.cls || "10";
  if (!ch){
    return '<div class="wrap sec"><div class="crumb"><a href="#/home">Home</a> / <a href="#/class">Study shelf</a> / <b>Chapter</b></div><h1 id="pg" tabindex="-1" style="font-size:clamp(34px,5vw,52px)">' + (ST.booksLoaded ? 'Chapter not found' : 'Loading...') + '</h1>' +
      '<div class="card" style="--sh:var(--a1)">' + (ST.booksLoaded ? 'There is no such chapter. <a href="#/class" style="font-weight:700;text-decoration:underline">Go to the study shelf</a>.' : 'Loading books...') + '</div></div>';
  }
  var b = ch.b, h = ch.h, f = foldOf(b), k = dk(b, h), on = !!DONE[k], col = subCol(f);
  var title = h[1] || (b.label + " " + h[0]);
  var d = 0; b.ch.forEach(function(x){ if (DONE[dk(b, x)]) d++; });
  function nav(x, kind){
    if (!x) return "";
    return '<a class="card sm" href="#/chapter/' + b.code + '-' + x[0] + '" style="--sh:var(' + col + ')"><div class="meta">' + kind + ' · ' + b.label + ' ' + x[0] + '</div><h3>' + esc(x[1] || (b.label + " " + x[0])) + '</h3><span class="more">Open <span class="arr" aria-hidden="true">' + IC_ARR + '</span></span></a>';
  }
  var pdf = h[2] ? '<a class="btn dark" href="' + pdfUrl(b, h[2]) + '" target="_blank" rel="noopener" style="align-self:flex-start">Open chapter PDF ' + IC_EXT + '</a>' : '<div class="meta">NCERT\'s chapter PDF could not be matched for this chapter.</div><a class="btn" href="' + BPORTAL + '" target="_blank" rel="noopener" style="align-self:flex-start">Open NCERT textbook page ' + IC_EXT + '</a>';
  var nb = bks_label(b);
  return '<div class="wrap sec" style="max-width:860px"><div class="crumb"><a href="#/home">Home</a> / <a href="#/class">Study shelf</a> / <a href="#/subject/' + slug(f) + '">' + esc(f) + '</a> / <b>' + b.label + ' ' + h[0] + '</b></div>' +
   '<div class="head"><div class="tile" style="background:var(' + col + ')">' + subIcon(f) + '</div><div style="flex:1 1 320px"><h1 id="pg" tabindex="-1" style="font-size:clamp(30px,5vw,48px)">' + esc(title) + '</h1><p>Class ' + c + ' ' + esc(f) + ' · ' + esc(nb) + ' · ' + b.label + ' ' + h[0] + ' of ' + b.ch.length + '</p></div></div>' +
   '<div style="display:flex;flex-direction:column;gap:22px">' +
   '<section class="card" style="--sh:var(' + col + ');gap:12px;padding:24px 26px"><h2 style="font-size:24px;margin:0">Official NCERT chapter</h2>' + pdf + (b.zip ? zipBtn(b).replace('margin-top:12px', 'margin-top:0;align-self:flex-start') : '') + '<div class="meta">Opens on ncert.nic.in. GraphPaper does not host NCERT files.</div></section>' +
   '<section class="card" style="--sh:var(--a3);gap:12px;padding:24px 26px"><h2 style="font-size:24px;margin:0">Your progress</h2><button class="btn' + (on ? '' : ' dark') + '" type="button" data-act="tick" data-k="' + esc(k) + '" data-big="1" aria-pressed="' + (on ? 'true' : 'false') + '" style="align-self:flex-start">' + (on ? 'Done ' + IC_OK + ' (tap to undo)' : 'Mark as done') + '</button><div class="meta" data-prog="book" data-code="' + b.code + '">' + d + ' of ' + b.ch.length + ' chapters of this book done</div><div class="meta">Saved only on this device.</div></section>' +
   '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))">' + nav(b.ch[ch.i - 1], "Previous") + nav(b.ch[ch.i + 1], "Next") + '</div>' +
   '<a class="card" href="#/subject/' + slug(f) + '" style="--sh:var(--a4)"><h3 style="font-size:22px">Class ' + c + ' ' + esc(f) + '</h3><div class="meta">All chapters, the 2026-27 syllabus, papers and practice questions for this subject.</div><span class="more">Open <span class="arr" aria-hidden="true">' + IC_ARR + '</span></span></a>' +
   '</div></div>';
};
function bks_label(b){ return b.short || b.title; }
var BOARDS = {
  "CBSE":{c:"--a1", l:"C", soon:false, url:"https://www.cbse.gov.in/", line:"The Central Board of Secondary Education runs the Class 10 and 12 board exams and publishes circulars, date sheets and results."},
  "ICSE":{c:"--a4", l:"I", soon:true, line:"ICSE notices are not on GraphPaper yet."},
  "State boards":{c:"--a2", l:"S", soon:true, line:"State board notices are not on GraphPaper yet."}
};
VIEWS.board = function(r){
  var name = BOARDS[r.arg] ? r.arg : "CBSE", b = BOARDS[name];
  var btns, body = "";
  if (b.soon) {
    btns = '<a class="btn dark" href="#/updates" style="display:inline-flex">See CBSE notices</a>';
    body = '<div class="card" style="--sh:var(--a4)"><h3 style="font-size:22px">Coming soon</h3><div class="meta">For now GraphPaper covers CBSE notices and NCERT books for Class 9 to 12.</div></div>';
  } else {
    btns = '<a class="btn dark" href="' + b.url + '" target="_blank" rel="noopener" style="display:inline-flex">Open official site ' + IC_EXT + '</a>';
    var counts = TYPE_KEYS.map(function(k){ var n = ST.items.filter(function(x){ return x.tag === k; }).length; return '<a class="card sm" href="#/updates?type=' + encodeURIComponent(k) + '" style="--sh:var(' + TYPES[k].c + ')"><h3>' + TYPES[k].plural + '</h3><div class="meta">' + n + ' notice' + (n === 1 ? '' : 's') + '</div><span class="more">See all <span class="arr" aria-hidden="true">' + IC_ARR + '</span></span></a>'; }).join("");
    body = '<h2>Browse CBSE by type</h2><div class="grid g4" style="margin-bottom:48px">' + counts + '</div><h2>Latest from CBSE</h2><div class="grid g3">' + (ST.items.length ? ST.items.slice(0, 3).map(function(x){ return noticeCard(x, true); }).join("") : loadingOrEmpty("No notices yet.")) + '</div>';
  }
  return '<div class="wrap sec"><div class="crumb"><a href="#/home">Home</a> / <a href="#/home?s=boards">Boards</a> / <b>' + esc(name) + '</b></div>' +
   '<div class="head"><div class="tile" style="background:var(' + b.c + ')">' + b.l + '</div><div style="flex:1 1 320px;min-width:0"><h1 id="pg" tabindex="-1" style="font-size:clamp(34px,5vw,54px)">' + esc(name) + '</h1><p style="margin-bottom:14px">' + esc(b.line) + '</p>' +
   (b.url ? '<div class="badge" style="margin-bottom:18px">Official source: ' + esc(host(b.url)) + '</div>' : '') + '<div style="display:flex;flex-wrap:wrap;gap:12px">' + btns + '</div></div></div>' + body + '</div>';
};


/* sample papers and previous-year papers each get their own page (same data as Papers) */
function papMode(mode, r){ ST.pm = mode; ST.pt = mode; var h = VIEWS.papers(r); ST.pm = ""; return h; }
VIEWS.sqp = function(r){ return papMode("sample", r); };
VIEWS.pyq = function(r){ return papMode("pyq", r); };
