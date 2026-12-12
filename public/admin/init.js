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
