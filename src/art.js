/* Hero artwork for Classes 9 to 12: Earth, Water, Fire, Air. One arched window per class, drawn as plain inline SVG in layers
   (sky, far, middle, near). Each layer fades up once on load (.lay), the layers drift a few pixels with the mouse on desktop (.dp),
   and a few slow loops run in app.css (a-* classes). --age keeps every loop in step when the page redraws. */
var ART_T0 = 0;
function artAge(){
  var n = window.performance && performance.now ? performance.now() : 0;
  if (!ART_T0) ART_T0 = n || 1;
  return ((n - ART_T0) / 1000).toFixed(2);
}
function aL(i, s){ return '<g class="lay' + (i ? '' : ' lay0') + '" style="--i:' + i + '">' + s + '</g>'; }
function aD(k, s){ return '<g class="dp dp' + k + '">' + s + '</g>'; }
/* A band of wave, one 240-unit period repeated, so a slow sideways drift can loop without a jump. */
function aWave(y, amp, line){
  var d = "M-10 " + y, x = -10, i;
  for (i = 0; i < 3; i++){
    d += "C" + (x + 30) + " " + (y - amp) + " " + (x + 90) + " " + (y - amp) + " " + (x + 120) + " " + y +
         "C" + (x + 150) + " " + (y + amp) + " " + (x + 210) + " " + (y + amp) + " " + (x + 240) + " " + y;
    x += 240;
  }
  return line ? d : d + "V540H-10Z";
}
/* Arch frame: outer line, a finer line inside it, and a sill the window stands on. */
function aFrame(ink, sill){
  return '<path d="M2 520V210A208 208 0 0 1 418 210V520" fill="none" stroke="' + sill + '" stroke-width="5"/>' +
    '<path d="M14 520V210A196 196 0 0 1 406 210V520" fill="none" stroke="' + ink + '" stroke-width="1.5" opacity=".35"/>' +
    '<rect x="-6" y="520" width="432" height="13" rx="3" fill="' + sill + '"/><rect x="-6" y="529" width="432" height="4" rx="2" fill="' + ink + '" opacity=".22"/>';
}
function aShell(n, label, defs, body, ink, sill){
  return '<svg viewBox="-10 0 440 536" role="img" aria-label="' + label + '"><defs><clipPath id="ar' + n + '"><path d="M2 520V210A208 208 0 0 1 418 210V520Z"/></clipPath>' + defs + '</defs>' +
    '<g clip-path="url(#ar' + n + ')">' + body + '</g>' + aFrame(ink, sill) + '</svg>';
}
function aGrad(id, a, b, c){
  return '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/>' + (c ? '<stop offset=".55" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/>' : '<stop offset="1" stop-color="' + b + '"/>') + '</linearGradient>';
}
function aGlow(id, col, op){
  return '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + col + '" stop-opacity="' + op + '"/><stop offset="1" stop-color="' + col + '" stop-opacity="0"/></radialGradient>';
}
function aDots(id, dark, light){
  return '<pattern id="' + id + '" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="1.6" cy="1.6" r=".7" fill="' + dark + '" opacity=".14"/><circle cx="5.2" cy="5" r=".55" fill="' + light + '" opacity=".22"/></pattern>';
}

/* ---------- Class 9, Earth: layered terrain with contour lines, paper grain and a strip of soil ---------- */
var E_R1 = "M-10 332C60 296 124 304 192 322S330 304 430 318V540H-10Z";
var E_R2 = "M-10 374C70 334 150 352 222 368S352 346 430 364V540H-10Z";
var E_R3 = "M-10 414C82 376 172 398 252 406S372 386 430 400V540H-10Z";
var E_R4 = "M-10 456C92 428 192 450 282 454S382 440 430 450V540H-10Z";
function eLines(d, n, gap, op){
  var s = "";
  for (var i = 1; i <= n; i++) s += '<path d="' + d.replace(/V540H-10Z$/, "") + '" transform="translate(0 ' + (i * gap) + ')" fill="none" stroke="#fff" stroke-width="1" opacity="' + (op / i).toFixed(2) + '"/>';
  return s;
}
var EARTH = aShell(9, "Layered green hills with contour lines, a tree, drifting leaves and a low sun, seen through an arched window",
  aGrad("e9s", "#CFE0C2", "#F2ECD0") + aGlow("e9h", "#F3D27A", ".75") + aDots("e9d", "#27412E", "#fff"),
  aL(0, '<rect width="440" height="540" x="-10" fill="url(#e9s)"/>') +
  aD(1, aL(1, '<circle class="a-halo" cx="300" cy="268" r="130" fill="url(#e9h)"/><circle cx="300" cy="268" r="44" fill="#E4BC5C"/><circle cx="300" cy="268" r="44" fill="#fff" opacity=".12"/>')) +
  aD(1, aL(2, '<path d="' + E_R1 + '" fill="#C2D2AA"/><path d="' + E_R1 + '" fill="url(#e9d)"/>' + eLines(E_R1, 2, 8, .35))) +
  aD(2, aL(3, '<path d="' + E_R2 + '" fill="#A0BA89"/><path d="' + E_R2 + '" fill="url(#e9d)"/>' + eLines(E_R2, 3, 8, .34))) +
  aD(2, aL(4,
    '<path d="' + E_R3 + '" fill="#7E9F6D"/><path d="' + E_R3 + '" fill="url(#e9d)"/>' + eLines(E_R3, 3, 9, .3) +
    '<g class="a-tree"><path d="M246 412C247 384 245 356 249 326" fill="none" stroke="#5B4733" stroke-width="6" stroke-linecap="round"/>' +
    '<ellipse cx="228" cy="318" rx="34" ry="28" fill="#4F7650"/><ellipse cx="272" cy="316" rx="34" ry="28" fill="#5C8458"/><ellipse cx="250" cy="296" rx="38" ry="32" fill="#46694A"/>' +
    '<ellipse cx="250" cy="296" rx="38" ry="32" fill="url(#e9d)"/><ellipse cx="228" cy="318" rx="34" ry="28" fill="url(#e9d)"/><ellipse cx="272" cy="316" rx="34" ry="28" fill="url(#e9d)"/></g>')) +
  aD(3, aL(5, '<path d="' + E_R4 + '" fill="#5E8454"/><path d="' + E_R4 + '" fill="url(#e9d)"/>' + eLines(E_R4, 2, 9, .28))) +
  aD(3, aL(6,
    '<path d="M-10 484C90 474 190 492 290 484S390 478 430 486V540H-10Z" fill="#7A5C3E"/>' +
    '<path d="M-10 500C100 492 200 508 300 500S390 496 430 502V540H-10Z" fill="#9A7A52"/>' +
    '<path d="M-10 514C110 508 210 520 310 514S400 510 430 516V540H-10Z" fill="#6A5036"/>' +
    '<rect x="-10" y="470" width="440" height="70" fill="url(#e9d)"/>' +
    '<circle cx="70" cy="506" r="3" fill="#D6C096" opacity=".7"/><circle cx="160" cy="512" r="2.2" fill="#D6C096" opacity=".6"/><circle cx="262" cy="504" r="3.2" fill="#D6C096" opacity=".7"/><circle cx="350" cy="511" r="2.4" fill="#D6C096" opacity=".6"/>')) +
  '<g class="a-leaf1"><path d="M96 190c10-8 22-4 24 8-12 6-22 2-24-8z" fill="#7C9E6C"/></g>' +
  '<g class="a-leaf2"><path d="M330 150c10-8 22-4 24 8-12 6-22 2-24-8z" fill="#8FAE7C"/></g>',
  "#2C4733", "#EAE4CC");

/* ---------- Class 10, Water: translucent bands of wave, a pale sun and its reflection ---------- */
var WATER = aShell(10, "Layers of translucent blue waves with a pale sun, its shimmering reflection and slow ripples, seen through an arched window",
  aGrad("w10s", "#D2E8F1", "#EEF6F8") + aGlow("w10h", "#FFFFFF", ".85"),
  aL(0, '<rect width="440" height="540" x="-10" fill="url(#w10s)"/>') +
  aD(1, aL(1, '<circle class="a-halo" cx="140" cy="206" r="120" fill="url(#w10h)"/><circle cx="140" cy="206" r="40" fill="#fff" opacity=".95"/>' +
    '<ellipse class="a-wisp1" cx="300" cy="150" rx="86" ry="9" fill="#fff" opacity=".55"/><ellipse class="a-wisp2" cx="90" cy="108" rx="64" ry="7" fill="#fff" opacity=".5"/>')) +
  aD(1, aL(2, '<g class="a-wv1"><path d="' + aWave(334, 9) + '" fill="#8EC3D9" opacity=".6"/></g>')) +
  aD(2, aL(3, '<g class="a-wv2"><path d="' + aWave(358, 11) + '" fill="#62A8C6" opacity=".65"/><path d="' + aWave(358, 11, 1) + '" fill="none" stroke="#fff" stroke-width="1.6" opacity=".55"/></g>' +
    '<g class="a-shim"><rect x="112" y="344" width="56" height="3" rx="1.5" fill="#fff" opacity=".7"/><rect x="118" y="356" width="44" height="3" rx="1.5" fill="#fff" opacity=".6"/><rect x="124" y="369" width="32" height="3" rx="1.5" fill="#fff" opacity=".55"/><rect x="129" y="383" width="22" height="3" rx="1.5" fill="#fff" opacity=".5"/></g>')) +
  aD(2, aL(4, '<g class="a-wv3"><path d="' + aWave(392, 13) + '" fill="#3E8DB0" opacity=".72"/><path d="' + aWave(392, 13, 1) + '" fill="none" stroke="#fff" stroke-width="1.6" opacity=".45"/></g>')) +
  aD(3, aL(5, '<g class="a-wv4"><path d="' + aWave(430, 15) + '" fill="#2776A0" opacity=".82"/><path d="' + aWave(430, 15, 1) + '" fill="none" stroke="#fff" stroke-width="1.5" opacity=".35"/></g>' +
    '<ellipse class="a-rip" cx="300" cy="452" rx="30" ry="6" fill="none" stroke="#fff" stroke-width="1.4"/><ellipse class="a-rip a-rip2" cx="110" cy="484" rx="30" ry="6" fill="none" stroke="#fff" stroke-width="1.4"/>')) +
  aD(3, aL(6, '<g class="a-wv5"><path d="' + aWave(470, 14) + '" fill="#15506C" opacity=".94"/><path d="' + aWave(470, 14, 1) + '" fill="none" stroke="#9AD0E4" stroke-width="1.4" opacity=".4"/></g>')),
  "#15506C", "#E4F0F5");

/* ---------- Class 11, Fire: a controlled glow, rim-lit ridges and seams that pulse softly, a few embers ---------- */
var F_R1 = "M-10 352L70 300L136 344L224 290L312 338L380 306L430 332V540H-10Z";
var F_R2 = "M-10 396L84 346L172 392L262 342L352 388L430 360V540H-10Z";
var F_R3 = "M-10 442L104 400L204 440L304 396L430 436V540H-10Z";
var F_R4 = "M-10 488L120 462L246 490L370 464L430 480V540H-10Z";
function fRim(d, col, w){
  return '<path d="' + d.replace(/V540H-10Z$/, "") + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linejoin="round" opacity=".8"/>';
}
var FIRE = aShell(11, "A glowing sun behind rim-lit ridges of orange and burgundy with softly glowing seams and a few rising embers, seen through an arched window",
  aGrad("f11s", "#FBE5C2", "#F7BC7B", "#F2995A") + aGlow("f11h", "#FFC766", ".7") + aGlow("f11c", "#FFE9A8", "1") + aDots("f11d", "#4A1A18", "#FFD9A0"),
  aL(0, '<rect width="440" height="540" x="-10" fill="url(#f11s)"/>') +
  aD(1, aL(1, '<g class="a-rays" opacity=".16"><path d="M210 290L150-120L270-120Z" fill="#fff"/><path d="M210 290L-140 110L-100 40Z" fill="#fff"/><path d="M210 290L560 110L520 40Z" fill="#fff"/><path d="M210 290L-140 400L-110 470Z" fill="#fff"/><path d="M210 290L560 400L530 470Z" fill="#fff"/></g>' +
    '<circle class="a-halo" cx="210" cy="292" r="190" fill="url(#f11h)"/><circle cx="210" cy="292" r="76" fill="#F6AC45"/><circle cx="210" cy="292" r="76" fill="url(#f11c)" opacity=".7"/><circle class="a-core" cx="210" cy="292" r="50" fill="#FFE3A0"/>')) +
  aD(1, aL(2, '<path d="' + F_R1 + '" fill="#EAA46C"/><path d="' + F_R1 + '" fill="url(#f11d)"/>' + fRim(F_R1, "#FFE0A8", 1.6))) +
  aD(2, aL(3, '<path d="' + F_R2 + '" fill="#CB6230"/><path d="' + F_R2 + '" fill="url(#f11d)"/>' + fRim(F_R2, "#FFC878", 1.6))) +
  aD(2, aL(4, '<path d="' + F_R3 + '" fill="#9A3F25"/><path d="' + F_R3 + '" fill="url(#f11d)"/>' + fRim(F_R3, "#F3A252", 1.5) +
    '<g class="a-seam"><path d="M104 418L132 436L128 462M204 440L196 468L222 494M304 414L322 444L308 474" fill="none" stroke="#FFB45A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".28"/>' +
    '<path d="M104 418L132 436L128 462M204 440L196 468L222 494M304 414L322 444L308 474" fill="none" stroke="#FFD27A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>')) +
  aD(3, aL(5, '<path d="' + F_R4 + '" fill="#5F2222"/><path d="' + F_R4 + '" fill="url(#f11d)"/>' + fRim(F_R4, "#E58A45", 1.4))) +
  '<g transform="translate(96 440)"><path class="a-em e1" d="M0-8l6 8-6 8-6-8z" fill="#FFC15E"/></g><g transform="translate(160 456)"><path class="a-em e2" d="M0-7l5 7-5 7-5-7z" fill="#FFD27A"/></g>' +
  '<g transform="translate(250 450)"><path class="a-em e3" d="M0-8l6 8-6 8-6-8z" fill="#FFB04A"/></g><g transform="translate(322 458)"><path class="a-em e4" d="M0-7l5 7-5 7-5-7z" fill="#FFC15E"/></g><g transform="translate(372 444)"><path class="a-em e5" d="M0-6l4.5 6-4.5 6-4.5-6z" fill="#FFD27A"/></g>',
  "#5F2222", "#FBE9CE");

/* ---------- Class 12, Air: banks of cloud in translucent layers, wind curves, fine rain and a faint flash ---------- */
var AIR_RAIN = (function(){
  var s = "", r, c, x;
  for (r = -2; r < 10; r++) for (c = -2; c < 14; c++){
    x = c * 36 + (r % 2 ? 18 : 0);
    s += "M" + x + " " + (r * 46) + "l-7 17";
  }
  return s;
})();
var AIR = aShell(12, "Layered banks of grey cloud, curling wind, fine rain and a faint flash of lightning, seen through an arched window",
  aGrad("a12s", "#4D5C73", "#8497AE", "#CBD6E2") + aGlow("a12h", "#E9F0F8", ".55"),
  aL(0, '<rect width="440" height="540" x="-10" fill="url(#a12s)"/>') +
  aD(1, aL(1, '<ellipse class="a-halo" cx="300" cy="236" rx="170" ry="96" fill="url(#a12h)"/>' +
    '<path class="a-flash2" d="M-10 0H430V400H-10Z" fill="#E8F0FA"/>' +
    '<path class="a-bolt" d="M286 120l-20 56 18-4-22 62" fill="none" stroke="#F4F8FF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>')) +
  aD(1, aL(2, '<g class="a-cl2"><path d="M-30 262C-10 236 30 236 48 252C66 226 122 226 138 254C160 236 206 238 218 262C240 248 280 250 292 270V300H-30Z" fill="#B4C2D3" opacity=".55"/></g>')) +
  aD(2, aL(3, '<g class="a-cl1"><path d="M30 196C28 160 70 140 106 156C122 120 186 118 204 152C238 138 280 160 272 198C296 204 300 236 274 242H52C26 240 18 208 30 196Z" fill="#27313F" opacity=".92"/><path d="M52 178C62 160 90 152 112 162" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".22"/></g>')) +
  aD(2, aL(4, '<g class="a-cl3"><path d="M180 330C176 304 212 292 236 304C248 278 300 276 312 304C340 296 372 312 364 336C386 340 388 364 366 368H198C170 366 166 340 180 330Z" fill="#46556A" opacity=".8"/></g>' +
    '<g class="a-wd1"><path d="M0 262H196C236 262 252 234 228 226C208 220 192 240 210 250" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".55"/></g>' +
    '<g class="a-wd2"><path d="M40 296H200C230 296 244 276 226 270" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".45"/></g>')) +
  aD(3, aL(5, '<g class="a-rain"><path d="' + AIR_RAIN + '" fill="none" stroke="#DCE6F2" stroke-width="1.1" stroke-linecap="round" opacity=".24"/></g>' +
    '<g class="a-cl2"><path d="M-30 372C0 350 44 352 62 370C84 348 140 350 158 374C186 358 238 362 250 384C280 366 330 370 346 388C376 374 420 380 440 392V430H-30Z" fill="#DDE6EF" opacity=".5"/></g>')) +
  aD(3, aL(6, '<path d="M-10 430C80 418 180 438 280 428S390 420 430 430V540H-10Z" fill="#7B8CA2" opacity=".85"/><path d="M-10 470C90 460 190 478 290 470S390 464 430 472V540H-10Z" fill="#3A4658"/><path d="M-10 500C110 494 200 506 300 500S400 496 430 502V540H-10Z" fill="#232C39"/>')),
  "#232C39", "#DAE2EB");

var SXART = {"9": EARTH, "10": WATER, "11": FIRE, "12": AIR};
