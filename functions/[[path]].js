export async function onRequest(context) {

  const url = new URL(context.request.url);

  // Redirection uniquement de la page d'accueil
  if (url.pathname === "/") {
    return Response.redirect("https://www.waaatch.art/", 301);
  }

  return new Response(`<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,follow">
<title>Page introuvable</title>

<style>
:root{
--primary:#6366f1;
--primary-hover:#4f46e5;
--text:#1f2937;
--muted:#6b7280;
--bg:#f8fafc;
--card:#fff;
}

*{margin:0;padding:0;box-sizing:border-box;}

body{
font-family:Arial,sans-serif;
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
padding:45px;
border-radius:18px;
box-shadow:0 15px 40px rgba(0,0,0,.08);
text-align:center;
}

.badge{
display:inline-block;
padding:8px 16px;
background:#fee2e2;
color:#b91c1c;
border-radius:999px;
font-weight:bold;
margin-bottom:25px;
}

.icon{
font-size:64px;
margin-bottom:20px;
}

h1{
margin-bottom:20px;
font-size:2rem;
}

p{
color:var(--muted);
line-height:1.8;
margin-bottom:18px;
}

.box{
background:#f3f4f6;
padding:20px;
border-radius:10px;
margin:30px 0;
text-align:left;
}

.box ul{
margin-left:20px;
line-height:1.8;
}

.btn{
display:inline-block;
margin-top:15px;
padding:14px 30px;
background:var(--primary);
color:#fff;
text-decoration:none;
font-weight:bold;
border-radius:8px;
transition:.2s;
}

.btn:hover{
background:var(--primary-hover);
}

small{
display:block;
margin-top:25px;
color:#9ca3af;
}

</style>

</head>

<body>

<div class="card">

<div class="badge">
Erreur 410
</div>

<div class="icon">🎬</div>

<h1>Cette page n'est plus disponible</h1>

<p>
L'adresse que vous recherchez appartenait à une ancienne version de notre site.
</p>

<p>
Notre site a évolué. Retrouvez désormais toutes les actualités cinéma, séries TV, critiques, nouveautés et plateformes de streaming sur notre nouveau site.
</p>

<div class="box">

<strong>Vous pouvez :</strong>

<ul>
<li>Consulter les derniers films et séries.</li>
<li>Découvrir les nouveautés streaming.</li>
<li>Lire nos critiques et dossiers.</li>
<li>Rechercher rapidement une œuvre.</li>
</ul>

</div>

<a class="btn" href="https://www.waaatch.art/">
Accéder au nouveau site
</a>

<small>
Si vous aviez enregistré cette page dans vos favoris, pensez à les mettre à jour.
</small>

</div>

</body>
</html>`, {
    status: 410,
    headers: {
      "Content-Type": "text/html; charset=UTF-8",
      "Cache-Control": "public, max-age=86400",
      "X-Robots-Tag": "noindex, follow"
    }
  });

}