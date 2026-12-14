// O login GitHub passa por um pequeno Worker OAuth (workers/decap-oauth). Endereço por ambiente.
var AUTH = {
  producao: "https://auth.figueirahome.pt",
  teste: "https://figueira-home-oauth.miguel-germano.workers.dev"
};
var host = location.hostname;
var producao = host === "figueirahome.pt" || host === "www.figueirahome.pt";
var local = host === "localhost" || host === "127.0.0.1";
CMS.init({
  config: local ? {} : { backend: { name: "github", repo: "imogermano-dotcom/figueirahome_site", branch: "main", base_url: producao ? AUTH.producao : AUTH.teste } }
});

// Faixa de estado do deploy: consulta a Action "deploy-blog" com o token do utilizador logado.
(function () {
  var REPO = "imogermano-dotcom/figueirahome_site";
  var bar = document.createElement("div");
  bar.setAttribute("role", "status");
  bar.style.cssText = "position:fixed;bottom:0;left:0;right:0;z-index:99999;padding:10px 16px;font:14px system-ui,sans-serif;color:#fff;display:none;text-align:center";
  document.body.appendChild(bar);
  function token() {
    try {
      var u = JSON.parse(localStorage.getItem("decap-cms-user") || localStorage.getItem("netlify-cms-user") || "null");
      return u && u.token;
    } catch (e) { return null; }
  }
  function show(bg, html) { bar.style.background = bg; bar.innerHTML = html; bar.style.display = "block"; }
  function poll() {
    var t = token();
    if (!t) { bar.style.display = "none"; return; }
    fetch("https://api.github.com/repos/" + REPO + "/actions/workflows/deploy-blog.yml/runs?per_page=1", {
      cache: "no-store",
      headers: { Authorization: "Bearer " + t, Accept: "application/vnd.github+json" }
    }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      var run = d && d.workflow_runs && d.workflow_runs[0];
      if (!run) return;
      var mins = Math.round((Date.now() - new Date(run.updated_at)) / 60000);
      var link = ' · <a style="color:#fff" target="_blank" rel="noopener" href="' + run.html_url + '">detalhes</a>';
      if (run.status !== "completed") show("#b45309", "A publicar no site… demora cerca de 3 a 5 minutos" + link);
      else if (run.conclusion === "success" && mins <= 30) show("#15803d", "Online ✓ site atualizado há " + mins + " min · <a style=\"color:#fff\" target=\"_blank\" rel=\"noopener\" href=\"/blog\">ver blog</a>");
      else if (run.conclusion === "failure" && mins <= 120) show("#b91c1c", "Falhou ✗ o site NÃO foi atualizado. Avisar o Miguel" + link);
      else bar.style.display = "none";
    }).catch(function () {});
  }
  poll();
  setInterval(poll, 5000);
  document.addEventListener("click", function () { setTimeout(poll, 2000); setTimeout(poll, 6000); });
})();
