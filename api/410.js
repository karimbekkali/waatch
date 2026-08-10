module.exports = (req, res) => {
  const host = req.headers.host || '';
  
  // ⚠️ REMPLACE CES DOMAINES PAR TES VRAIS DOMAINES
  const domainMapping = {
    'waaatch.art': 'https://www.waaatch.art',
    'skmovies.art': 'https://www.skmovies.art',
    
    'ipnstreaming.bond': 'https://vip.ipnstreaming.bond',
    'filmsplay.net': 'https://www.filmsplay.net',
    'v.filmsplay.net': 'https://www.filmsplay.net',
    'cleenvib.bond': 'https://www.cleenvib.bond',
    'mazenbek.bond': 'https://www.mazenbek.bond',
    'mediapere.bond': 'https://www.mediapere.bond',
    'modiaup.biz': 'https://www.modiaup.biz',
    'videaplay.monster': 'https://www.videaplay.monster',
    'videxit.vip': 'https://www.videxit.vip',
    'vipliens.bond': 'https://www.vipliens.bond',
    'zoomoviz.quest': 'https://www.zoomoviz.quest',
    'allostreaming.click': 'https://www.allostreaming.click',
    'zoomoviz.quest': 'https://www.zoomoviz.quest',
    'cmatube.com': 'https://www.cmatube.com',
    'i.cmatube.com': 'https://www.cmatube.com',
    'daylimoviz.com': 'https://www.daylimoviz.com',
    'i.daylimoviz.com': 'https://www.daylimoviz.com',
    'wwv.daylimoviz.com': 'https://www.daylimoviz.com',
    'deos.club': 'https://www.deos.club',
    'film-streaming-hd.cc': 'https://www.film-streaming-hd.cc',
    'boom.film-streaming-hd.cc': 'https://www.film-streaming-hd.cc',
    'embed.film-streaming-hd.cc': 'https://www.film-streaming-hd.cc',
    'findmovies.me': 'https://www.findmovies.me',
    'v.findmovies.me': 'https://www.findmovies.me',
    'findmovies.vip': 'https://www.findmovies.vip',
    'club.findmovies.vip': 'https://www.findmovies.vip',
    'gptfims.com': 'https://www.gptfims.com',
    'mezatube.click': 'https://www.mezatube.click',
    'in.mezatube.click': 'https://www.mezatube.click',
    'cinema.mezatube.click': 'https://www.mezatube.click',
    'skmovies.live': 'https://www.skmovies.live',
    'i.skmovies.live': 'https://www.skmovies.live',
    'ww1.skmovies.live': 'https://www.skmovies.live',
    'ww31.skmovies.live': 'https://www.skmovies.live',
    'mix.sortieshd.com': 'https://sortieshd.com',
    'i.sortieshd.com': 'https://sortieshd.com',
    'wwv.sortieshd.com': 'https://sortieshd.com',
    'streambox.club': 'https://www.streambox.club',
    'flux.streambox.club': 'https://www.streambox.club',
    'fr.streambox.club': 'https://www.streambox.club',
    'vlc.streambox.club': 'https://www.streambox.club',
    'streamgold.club': 'https://www.streamgold.club',
    'en.streamgold.club': 'https://www.streamgold.club',
    'fr.streamgold.club': 'https://www.streamgold.club',
    'streamlink.club': 'https://www.streamlink.club',
    'top.streamlink.club': 'https://www.streamlink.club',
    'sk.streamlink.club': 'https://www.streamlink.club',
    'waaatch.com': 'https://www.waaatch.com',
    'fr.waaatch.com': 'https://www.waaatch.com',
    'film.waaatch.com': 'https://www.waaatch.com',
    'findstream.quest': 'https://www.findstream.quest',
    'miqq.click': 'https://www.miqq.click',
    'mplanet.bond': 'https://www.mplanet.bond',
    'vidstem.art': 'https://www.vidstem.art',
    'ilmtub.com': 'https://www.ilmtub.com',
    '9.ilmtub.com': 'https://www.ilmtub.com',
    'f.ilmtub.com': 'https://www.ilmtub.com',
    'v.ilmtub.com': 'https://www.ilmtub.com',
    'streamingjoy.com': 'https://www.streamingjoy.com',
    'fr.streamingjoy.com': 'https://www.streamingjoy.com',
    'us.streamingjoy.com': 'https://www.streamingjoy.com',
    'vidstem.com': 'https://www.vidstem.com',
    'giga.vidstem.com': 'https://www.vidstem.com',
    'ola.vidstem.com': 'https://www.vidstem.com',
    'us.vidstem.com': 'https://www.vidstem.com',
    'wwv.vidstem.com': 'https://www.vidstem.com',
    'derniersvod.click': 'https://www.derniersvod.click',
    'filmtub.in': 'https://www.filmtub.in',
    'ww31.filmtub.in': 'https://www.filmtub.in',
    'french-streaming.xyz': 'https://www.french-streaming.xyz',
    'goozl.click': 'https://www.goozl.click',
    'ipnstreaming.click': 'https://www.ipnstreaming.click',
    'club.ipnstreaming.click': 'https://www.ipnstreaming.click',
    'vip.ipnstreaming.click': 'https://www.ipnstreaming.click',
    'ww6.mezaflix.com': 'https://mezaflix.com',
    'i.mezaflix.com': 'https://mezaflix.com',
    'mezatube.xyz': 'https://www.mezatube.xyz',
    'smartv-streaming.com': 'https://www.smartv-streaming.com',
    'univer-telechargement.xyz': 'https://www.univer-telechargement.xyz',
    
    'cinhub.vip': 'https://www.cinhub.vip',
    'cinewow.vip': 'https://www.cinewow.vip'
  };
  
  const newDomain = domainMapping[host] || 'https://cinmov.com/';
  
  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">

  <!-- 410 conservé uniquement ici (invisible pour le visiteur) -->
  <title>410 — Nouvelle version du site, redirection en cours</title>
  <meta name="status" content="410 Gone">
  <meta name="description" content="Cette ancienne page a été remplacée par la nouvelle version du site.">
  <!-- ⚠️ Gardez cette valeur égale à DUREE dans le script -->
  <meta http-equiv="refresh" content="5;url=${newDomain}">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <style>
    :root{
      --bg:#070708;
      --surface:#0e0e11;
      --ink:#f4efe6;
      --muted:#9a938a;
      --amber:#ffb347;
      --green:#5ee6a0;
      --line:rgba(244,239,230,.10);
    }
    *{box-sizing:border-box;margin:0;padding:0}
    html{-webkit-text-size-adjust:100%}
    body{
      min-height:100vh;min-height:100svh;
      background:var(--bg);color:var(--ink);
      font-family:"Instrument Sans",system-ui,sans-serif;
      display:grid;place-items:center;
      padding:32px 16px;
      overflow-x:hidden;position:relative;
      -webkit-tap-highlight-color:transparent;
    }
    :focus-visible{outline:2px solid var(--amber);outline-offset:3px;border-radius:4px}

    /* ---------- Décor léger autour de la carte ---------- */
    .bg-glow{
      position:fixed;inset:0;pointer-events:none;z-index:0;
      background:
        radial-gradient(600px 400px at 50% 30%,rgba(255,179,71,.10),transparent 70%),
        radial-gradient(500px 380px at 70% 80%,rgba(255,92,56,.05),transparent 70%);
    }
    .grid-bg{
      position:fixed;inset:0;pointer-events:none;z-index:0;opacity:.22;
      background-image:
        linear-gradient(var(--line) 1px,transparent 1px),
        linear-gradient(90deg,var(--line) 1px,transparent 1px);
      background-size:64px 64px;
      -webkit-mask-image:radial-gradient(ellipse 60% 55% at 50% 45%,#000 20%,transparent 100%);
              mask-image:radial-gradient(ellipse 60% 55% at 50% 45%,#000 20%,transparent 100%);
    }
    .noise{
      position:fixed;inset:-50%;pointer-events:none;z-index:3;opacity:.045;
      background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E");
      animation:grain .7s steps(2) infinite;
    }
    @keyframes grain{0%{transform:translate(0,0)}50%{transform:translate(-2%,3%)}100%{transform:translate(3%,-2%)}}

    /* Petites étincelles */
    .spark{position:fixed;z-index:1;color:var(--amber);pointer-events:none;animation:twinkle 3s ease-in-out infinite}
    .s1{top:26%;left:calc(50% - 300px);font-size:14px}
    .s2{bottom:24%;left:calc(50% + 280px);font-size:18px;animation-delay:1.4s}
    .s3{top:18%;left:calc(50% + 240px);font-size:11px;animation-delay:.7s;color:var(--ink)}
    @keyframes twinkle{0%,100%{opacity:.15;transform:scale(.8)}50%{opacity:.9;transform:scale(1.15)}}

    /* Ligne de progression tout en haut */
    .progress{
      position:fixed;top:0;left:0;height:3px;width:100%;z-index:6;
      background:linear-gradient(90deg,var(--amber),#ff5c38);
      transition:width 1s linear;
    }

    /* ---------- Bordure lumineuse tournante ---------- */
    .beam{
      position:relative;z-index:2;
      width:min(440px,100%);
      border-radius:22px;padding:1.5px;overflow:hidden;
      animation:appear .9s cubic-bezier(.2,.7,.2,1) both;
      box-shadow:0 30px 80px rgba(0,0,0,.6),0 0 60px rgba(255,179,71,.07);
    }
    @keyframes appear{from{opacity:0;transform:translateY(18px) scale(.97)}}
    .beam::before{
      content:"";position:absolute;inset:-120%;
      background:conic-gradient(transparent 0deg,transparent 285deg,rgba(255,179,71,.95) 320deg,transparent 355deg);
      animation:spin 4s linear infinite;
    }
    @keyframes spin{to{transform:rotate(1turn)}}

    /* ---------- Carte ---------- */
    .card{
      position:relative;border-radius:20.5px;
      background:var(--surface);
      border:1px solid var(--line);
      padding:36px 32px 26px;
      text-align:center;
    }
    .badge{
      display:inline-flex;align-items:center;gap:8px;
      font-family:"JetBrains Mono",monospace;font-size:10.5px;letter-spacing:.18em;text-transform:uppercase;
      color:var(--green);
      border:1px solid rgba(94,230,160,.3);background:rgba(94,230,160,.07);
      padding:7px 14px;border-radius:999px;margin-bottom:22px;
    }
    .badge::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--green);animation:pulse 1.5s ease-in-out infinite}
    @keyframes pulse{50%{box-shadow:0 0 0 5px rgba(94,230,160,.18)}}

    h1{
      font-family:"Syne",sans-serif;font-weight:800;
      font-size:clamp(1.55rem,6vw,1.95rem);line-height:1.2;
      margin-bottom:14px;min-height:1.2em;
    }
    h1 em{font-style:normal;color:var(--amber)}
    .lead{color:var(--muted);font-size:.95rem;line-height:1.7;margin-bottom:24px}
    .lead strong{color:var(--ink);font-weight:600}

    /* Compte à rebours compact */
    .count{
      display:flex;align-items:center;justify-content:center;gap:14px;
      background:rgba(255,179,71,.05);border:1px solid rgba(255,179,71,.16);
      border-radius:14px;padding:13px 18px;margin-bottom:20px;
    }
    .mini-dial{position:relative;width:52px;height:52px;flex-shrink:0}
    .mini-dial svg{width:100%;height:100%;transform:rotate(-90deg)}
    .mini-dial .track{fill:none;stroke:rgba(244,239,230,.1);stroke-width:4}
    .mini-dial .ring{
      fill:none;stroke:var(--amber);stroke-width:4;stroke-linecap:round;
      stroke-dasharray:150.8;stroke-dashoffset:0;
      transition:stroke-dashoffset 1s linear;
      filter:drop-shadow(0 0 4px rgba(255,179,71,.5));
    }
    .mini-dial b{
      position:absolute;inset:0;display:grid;place-content:center;
      font-family:"Syne",sans-serif;font-weight:800;font-size:1.15rem;color:var(--ink);
    }
    .mini-dial b.tick{animation:pop .45s cubic-bezier(.2,.7,.2,1)}
    @keyframes pop{30%{transform:scale(1.25);color:var(--amber)}}
    .count-text{text-align:left}
    .count-label{font-family:"JetBrains Mono",monospace;font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}
    .count-line{font-size:.92rem;color:var(--ink);font-weight:500;margin-top:3px}
    .count-line span{color:var(--amber);font-weight:600}

    /* Bouton principal */
    .cta{
      position:relative;overflow:hidden;
      display:flex;align-items:center;justify-content:center;gap:12px;
      width:100%;
      background:var(--amber);color:#0a0a0a;text-decoration:none;
      font-family:"Syne",sans-serif;font-weight:700;font-size:1.02rem;
      padding:17px 24px;border-radius:14px;
      box-shadow:0 10px 30px rgba(255,179,71,.28);
      transition:transform .25s cubic-bezier(.2,.7,.2,1),box-shadow .25s;
      touch-action:manipulation;
    }
    .cta:hover{transform:translateY(-2px);box-shadow:0 16px 40px rgba(255,179,71,.42)}
    .cta:active{transform:translateY(0)}
    .cta-arrow{transition:transform .25s}
    .cta:hover .cta-arrow{transform:translateX(5px)}
    .cta::after{
      content:"";position:absolute;top:0;left:-80%;width:50%;height:100%;
      background:linear-gradient(105deg,transparent,rgba(255,255,255,.55),transparent);
      transform:skewX(-20deg);
    }
    .cta:hover::after{animation:shine .8s forwards}
    @keyframes shine{to{left:130%}}

    /* Pied de carte */
    .card-foot{
      display:flex;align-items:center;justify-content:space-between;gap:12px;
      border-top:1px solid var(--line);
      margin-top:24px;padding-top:16px;
    }
    .dest{
      font-family:"JetBrains Mono",monospace;font-size:10px;color:var(--muted);
      white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
    }
    .dest code{color:var(--amber)}
    .ghost{
      font-family:"Instrument Sans",sans-serif;font-size:.8rem;font-weight:500;
      color:var(--muted);background:none;border:none;cursor:pointer;
      text-decoration:underline;text-underline-offset:3px;
      padding:6px 2px;flex-shrink:0;
      transition:color .25s;touch-action:manipulation;
    }
    .ghost:hover{color:var(--amber)}

    /* ---------- Mobile ---------- */
    @media (max-width:600px){
      .s1{left:8%}.s2{left:auto;right:8%}.s3{left:auto;right:16%}
      .card{padding:30px 22px 22px}
      .card-foot{flex-direction:column;gap:8px}
      .dest{white-space:normal;text-align:center;word-break:break-all}
    }

    /* ---------- Mouvement réduit ---------- */
    @media (prefers-reduced-motion: reduce){
      .beam::before{animation:none;opacity:.4}
      .noise,.spark{animation:none}
      .beam{animation:none}
      .cta,.cta-arrow,.ghost{transition:none}
    }
  </style>
</head>
<body>

  <div class="progress" id="progress"></div>
  <div class="bg-glow"></div>
  <div class="grid-bg"></div>
  <div class="noise"></div>
  <span class="spark s1" aria-hidden="true">✦</span>
  <span class="spark s2" aria-hidden="true">✦</span>
  <span class="spark s3" aria-hidden="true">✦</span>

  <div class="beam">
    <div class="card">
      <div class="badge">Nouvelle version en ligne</div>

      <h1 id="scramble" data-text="Le site fait peau neuve !">Le site fait <em>peau neuve</em> !</h1>

      <p class="lead">
        Cette page a été remplacée par une toute nouvelle version :
        <strong>design repensé, plus rapide, plus de contenu</strong>.
        Suivez-nous, tout se passe là-bas !
      </p>

      <div class="count">
        <div class="mini-dial" aria-hidden="true">
          <svg viewBox="0 0 52 52">
            <circle class="track" cx="26" cy="26" r="24"/>
            <circle class="ring" id="ring" cx="26" cy="26" r="24"/>
          </svg>
          <b id="timer" role="timer" aria-live="off">5</b>
        </div>
        <div class="count-text">
          <div class="count-label">Redirection automatique</div>
          <div class="count-line">dans <span id="timerText">5</span> secondes</div>
        </div>
      </div>

      <a href="${newDomain}" class="cta">
        <span>Découvrir le nouveau site</span>
        <span class="cta-arrow">→</span>
      </a>

      <div class="card-foot">
        <div class="dest">Destination : <code>${newDomain}</code></div>
        <button class="ghost" id="pauseBtn" type="button">Suspendre</button>
      </div>
    </div>
  </div>

  <script>
    /* ====== Compte à rebours ====== */
    const DUREE = 5;   // ⚠️ doit correspondre au meta refresh ci-dessus
    const CIRC  = 150.8; // périmètre du cercle (r = 24)

    let remaining = DUREE;
    let paused = false;
    let iv = null;

    const timerEl   = document.getElementById('timer');
    const timerText = document.getElementById('timerText');
    const ring      = document.getElementById('ring');
    const progress  = document.getElementById('progress');
    const pauseBtn  = document.getElementById('pauseBtn');

    function render(){
      const r = Math.max(remaining, 0);
      timerEl.textContent = r;
      timerText.textContent = r;
      timerEl.classList.remove('tick');
      void timerEl.offsetWidth; // relance l'animation
      timerEl.classList.add('tick');
      ring.style.strokeDashoffset = CIRC * (1 - remaining / DUREE);
      progress.style.width        = (remaining / DUREE * 100) + '%';
    }

    function tick(){
      remaining--;
      render();
      if (remaining <= 0){
        clearInterval(iv);
        window.location.href = '${newDomain}';
      }
    }

    iv = setInterval(tick, 1000);
    render();
    timerEl.classList.remove('tick'); // pas d'animation au premier affichage

    /* Suspendre / reprendre la redirection */
    pauseBtn.addEventListener('click', () => {
      if (!paused){
        paused = true;
        clearInterval(iv);
        document.querySelector('meta[http-equiv="refresh"]')?.remove();
        pauseBtn.textContent = 'Reprendre';
      } else {
        paused = false;
        iv = setInterval(tick, 1000);
        pauseBtn.textContent = 'Suspendre';
      }
    });

    /* ====== Effet "décodage" du titre ======
       Les caractères aléatoires sont désormais tirés de ${newDomain} :
       pendant l'animation, on devine des fragments de la nouvelle adresse. */
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduceMotion){
      const el = document.getElementById('scramble');
      const original = el.dataset.text; 
      const glyphs = ('${newDomain}').replace(/\s/g, '') || '█▓▒░<>/#*+—';
      const duration = 1000;
      const start = performance.now();
      (function frame(now){
        const p = Math.min((now - start) / duration, 1);
        const revealed = Math.floor(p * original.length);
        let out = '';
        for (let i = 0; i < original.length; i++){
          const ch = original[i];
          out += (i < revealed || ch === ' ') ? ch : glyphs[Math.floor(Math.random() * glyphs.length)];
        }
        // on réinjecte le <em> une fois terminé seulement
        if (p < 1) el.textContent = out;
        else el.innerHTML = 'Le site fait <em>peau neuve</em> !';
      })(start);
    }
  </script>
</body>
</html>`;

  // Envoie le vrai code HTTP 410 pour Google
  res.status(410).send(html);
};