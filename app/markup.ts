// All page markup. Edit text here.
export const markup = `
<canvas class="fx" id="fx" style="z-index:1" aria-hidden="true"></canvas>
<div id="fall" style="position:fixed;inset:0;z-index:1;pointer-events:none;overflow:hidden" aria-hidden="true"></div>
<section id="intro" aria-label="Your invitation">
  <div class="wm scr" aria-hidden="true">Noël</div>
  <p class="inv scr">You're invited</p>
  <p class="inv-sub ser">to a Christmas Eve of carols</p>
  <div id="stage"></div>
  <p class="tap"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M9 11V5a2 2 0 0 1 4 0v5l4 .6a2 2 0 0 1 1.7 2.3L18 18a3 3 0 0 1-3 3h-3.5a3 3 0 0 1-2.5-1.3L6 15.5a1.6 1.6 0 0 1 2.5-2L9 14"/></svg>Tap the seal to open</p>
  <p class="dear ser">Dear</p>
  <p class="gname scr" id="gname">Guest</p>
  <p class="sorry">We apologise for any misspelling of names or titles</p>
  <button class="open" id="open" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>Open invitation</button>
</section>
<div class="envl hide" id="eb" style="z-index:2"><div class="envin"><div class="back"></div></div></div>

<main id="main" style="position:relative;z-index:3">
<article id="letter" class="hide" aria-label="Invitation letter">
  <div class="lt"><img src="/img/l-top.webp" alt=""><div class="hd"><div class="h-t scr"><span>Christmas</span><span>Eve</span></div><div class="h-s">carols by candlelight</div></div><i class="sheen" id="sheen"></i></div>
  <div class="lm">
    <p class="lead">The Adeyemi family warmly invites you to spend Christmas Eve with us: an evening of carols, candlelight and fellowship</p>
    <p class="date">Thursday, 24 December 2026</p>
    <p class="tv">6:00 PM · The Garden Hall, Maitama, Abuja</p>
    <p class="sample">Sample names, date and venue for this preview</p>
    <div class="div rv"><i></i><img src="/img/leaf1.webp" alt=""><img src="/img/berry1.webp" alt=""><i></i></div>
    <h2 class="rv">Counting down</h2>
    <p class="sub rv">Until we gather on Christmas Eve</p>
    <div class="cd rv"><div><b id="d">0</b><span>days</span></div><div><b id="h">0</b><span>hours</span></div><div><b id="m">0</b><span>mins</span></div><div><b id="s">0</b><span>secs</span></div></div>
    <div class="div rv"><i></i><img src="/img/leaf2.webp" alt=""><img src="/img/berry2.webp" alt=""><i></i></div>
    <h2 class="rv">When and where</h2>
    <p class="sub rv">Come early for a warm drink and a seat by the tree</p>
    <div class="det">
      <div class="row rv"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></span><div><h3>Thursday, 24 December 2026</h3><p>The night before Christmas</p></div></div>
      <div class="row rv"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><div><h3>5:30 PM arrival, 6:00 PM start</h3><p>Ends around 8:30 PM, with Christmas Eve dinner after</p></div></div>
      <div class="row rv"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg></span><div><h3>The Garden Hall</h3><p>Maitama, Abuja</p></div></div>
    </div>
    <div class="btns rv">
      <a class="btn" target="_blank" rel="noopener" href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Christmas%20Eve%20Carols%20by%20Candlelight&dates=20261224T163000Z/20261224T193000Z&details=A%20Christmas%20Eve%20of%20carols%2C%20candlelight%20and%20fellowship&location=The%20Garden%20Hall%2C%20Maitama%2C%20Abuja"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M12 13v5M9.5 15.5h5"/></svg>Add to calendar</a>
      <a class="btn alt" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=Maitama%2C%20Abuja"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m3 11 18-8-8 18-2-8z"/></svg>Directions</a>
    </div>
    <div class="div rv"><i></i><img src="/img/cone.webp" alt=""><img src="/img/star.webp" alt=""><i></i></div>
    <h2 class="rv">Order of service</h2>
    <p class="sub rv">Nine lessons and carols, in the old tradition</p>
    <div class="tl" id="tl"><span class="fill" id="fill"></span></div>
    <div class="div rv"><i></i><img src="/img/leaf1.webp" alt=""><img src="/img/berry3.webp" alt=""><i></i></div>
    <h2 class="rv">Dress code</h2>
    <p class="sub rv">Festive elegance, with a touch of the season</p>
    <div class="dress" id="dress">
      <div class="sw"><i style="background:#7a1626"></i>Wine red</div>
      <div class="sw"><i style="background:#143426"></i>Evergreen</div>
      <div class="sw"><i style="background:#d2ae66"></i>Antique gold</div>
    </div>
    <div class="notes">
      <div class="row rv"><span class="ic"><svg class="flame" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 3c2 2.6 2.5 3.8 2.5 5a2.5 2.5 0 0 1-5 0c0-1.2.5-2.4 2.5-5zM9.5 13h5v8h-5z"/></svg></span><div><h3>Candles provided</h3><p>Everyone receives a candle for the lighting of Silent Night</p></div></div>
      <div class="row rv"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="9" width="18" height="12" rx="1"/><path d="M3 13h18M12 9v12M12 9c-2-4-6-4-6-1s6 1 6 1 6 2 6-1-4-3-6 1"/></svg></span><div><h3>Gift exchange, optional</h3><p>Bring one wrapped gift to place under the tree</p></div></div>
      <div class="row rv"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 0 6 1.8 6 5.5"/></svg></span><div><h3>Family welcome</h3><p>Children are welcome, with a quiet corner for little ones</p></div></div>
    </div>
    <div class="div rv"><i></i><img src="/img/leaf2.webp" alt=""><img src="/img/berry1.webp" alt=""><i></i></div>
    <div class="sign">
      <p class="w rv">With love,</p>
      <p class="n scr rv">the Adeyemi family</p>
      <img class="rv" src="/img/seal.webp" alt="">
      <p class="mc scr rv">Merry Christmas</p>
    </div>
  </div>
  <div class="lb"><img src="/img/l-bot.webp" alt=""></div>
</article>
<footer id="foot" style="height:75vh;display:flex;align-items:flex-end;justify-content:center;padding-bottom:28px;font-size:13px;color:#8d877a">Designed by Eventlybuilt</footer>
</main>

<div class="envl hide" id="ef" style="z-index:4"><div class="envin">
  <img class="pocket" src="/img/envelope.webp" alt="">
  <div id="flap"><i class="ff"></i><i class="fb"></i></div>
  <div class="hit" id="hit" aria-hidden="true"></div>
  <img id="seal" src="/img/seal.webp" alt="Gold wax seal, tap to open">
  <div id="glint"></div>
  <img class="sp" id="spl" src="/img/spray-l.webp" alt="">
  <img class="sp" id="spr" src="/img/spray-r.webp" alt="">
</div></div>
<canvas class="fx" id="fx2" style="z-index:7" aria-hidden="true"></canvas>
`;
