// Worker mínimo de login GitHub para o painel /admin (Decap CMS). Sem estado: o «state» vai num cookie.
// Segredos (wrangler secret put): GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET.
// Variáveis: ALLOWED_ORIGINS (origens do site que podem receber o token), ALLOWED_USERS (logins GitHub autorizados).
interface Env {
  GITHUB_CLIENT_ID: string;
  GITHUB_CLIENT_SECRET: string;
  ALLOWED_ORIGINS: string;
  ALLOWED_USERS: string;
}

const csv = (value: string) => value.split(",").map((v) => v.trim()).filter(Boolean);
const html = (body: string, headers: HeadersInit = {}) => new Response(body, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", ...headers } });

function page(env: Env, payload: { token?: string; error?: string }) {
  const message = payload.token ? `authorization:github:success:${JSON.stringify({ token: payload.token, provider: "github" })}` : `authorization:github:error:${JSON.stringify({ message: payload.error ?? "erro" })}`;
  // O token só é entregue a uma origem autorizada (e.origin é confirmado no browser).
  return html(`<!doctype html><meta charset="utf-8"><title>Login</title><p>A concluir o login…</p><script>
(function () {
  var allowed = ${JSON.stringify(csv(env.ALLOWED_ORIGINS))};
  var message = ${JSON.stringify(message)};
  window.addEventListener("message", function (e) {
    if (allowed.indexOf(e.origin) === -1) return;
    window.opener.postMessage(message, e.origin);
    window.close();
  });
  window.opener.postMessage("authorizing:github", "*");
})();
</script>`, { "set-cookie": "oauth_state=; Max-Age=0; Path=/; Secure; HttpOnly; SameSite=Lax" });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/auth") {
      const state = crypto.randomUUID();
      const authorize = new URL("https://github.com/login/oauth/authorize");
      authorize.search = new URLSearchParams({ client_id: env.GITHUB_CLIENT_ID, redirect_uri: `${url.origin}/callback`, scope: "repo,user", state }).toString();
      return new Response(null, { status: 302, headers: { location: authorize.toString(), "set-cookie": `oauth_state=${state}; Max-Age=600; Path=/; Secure; HttpOnly; SameSite=Lax` } });
    }

    if (url.pathname === "/callback") {
      const code = url.searchParams.get("code");
      const state = url.searchParams.get("state");
      const cookie = /(?:^|;\s*)oauth_state=([^;]+)/.exec(request.headers.get("cookie") ?? "")?.[1];
      if (!code || !state || state !== cookie) return page(env, { error: "pedido inválido" });

      const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({ client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code, redirect_uri: `${url.origin}/callback` })
      });
      const { access_token: token } = (await tokenResponse.json()) as { access_token?: string };
      if (!token) return page(env, { error: "o GitHub recusou o login" });

      const me = await fetch("https://api.github.com/user", { headers: { authorization: `Bearer ${token}`, "user-agent": "figueira-home-oauth", accept: "application/vnd.github+json" } });
      const login = ((await me.json()) as { login?: string }).login?.toLowerCase();
      if (!login || !csv(env.ALLOWED_USERS).map((u) => u.toLowerCase()).includes(login)) return page(env, { error: "esta conta GitHub não tem acesso ao painel" });
      return page(env, { token });
    }

    return new Response("Not found", { status: 404 });
  }
};
