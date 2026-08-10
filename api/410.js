// api/410.js

export default function handler(req, res) {
  const html = `
<!DOCTYPE html>
<html lang="fr">
<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">

<title>Notre site évolue</title>

<meta name="description" content="Notre site a évolué. Retrouvez désormais toutes nos actualités cinéma, séries TV, critiques et plateformes de streaming sur notre nouveau site.">

<meta name="robots" content="noindex,follow">

<link rel="canonical" href="https://www.waaatch.art/">

<meta http-equiv="refresh" content="5;url=https://www.waaatch.art/">

<style>

:root{
--primary:#6366f1;
--primary-hover:#4f46e5;
--bg:#f8fafc;
--card:#ffffff;
--text:#111827;
--muted:#6b7280;
}

*{
margin:0;
padding:0;
box-sizing:border-box;
}

body{

font-family:Inter,Arial,sans-serif;

background:linear-gradient(135deg,#eef2ff,#f8fafc);

display:flex;

justify-content:center;

align-items:center;

min-height:100vh;

padding:30px;

color:var(--text);

}

.card{

max-width:760px;

width:100%;

background:var(--card);

padding:50px;

border-radius:20px;

box-shadow:0 20px 45px rgba(0,0,0,.08);

text-align:center;

}

.logo{

font-size:70px;

margin-bottom:20px;

}

h1{

font-size:2rem;

margin-bottom:20px;

}

p{

font-size:1.05rem;

line-height:1.8;

color:var(--muted);

margin-bottom:20px;

}

.btn{

display:inline-block;

margin-top:15px;

padding:15px 35px;

background:var(--primary);

color:#fff;

font-weight:700;

text-decoration:none;

border-radius:10px;

transition:.25s;

}

.btn:hover{

background:var(--primary-hover);

}

.countdown{

margin-top:25px;

font-size:.95rem;

color:#9ca3af;

}

</style>

<script>

let s=5;

function tick(){

document.getElementById("sec").textContent=s;

if(s===0){

location.href="https://www.waaatch.art/";

}

s--;

}

window.onload=function(){

tick();

setInterval(tick,1000);

};

</script>

</head>

<body>

<div class="card">

<div class="logo">
🎬
</div>

<h1>Bienvenue sur notre nouveau site</h1>

<p>

Notre plateforme a évolué afin de proposer une expérience plus moderne consacrée aux films, aux séries TV, au streaming et aux dernières actualités du cinéma.

</p>

<p>

Vous allez être redirigé automatiquement vers notre nouvelle adresse dans
<strong><span id="sec">5</span> secondes</strong>.

</p>

<a class="btn" href="https://www.waaatch.art/">

Accéder immédiatement au nouveau site

</a>

<div class="countdown">

Si la redirection ne fonctionne pas, cliquez simplement sur le bouton ci-dessus.

</div>

</div>

</body>
</html>
  `;

  // C'est ici que la magie opère : on envoie le statut 410 + le HTML
  res.status(410).send(html);
}