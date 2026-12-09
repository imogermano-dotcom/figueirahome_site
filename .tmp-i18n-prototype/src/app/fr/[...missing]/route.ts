export function GET() {
  return new Response('<!doctype html><html lang="fr-FR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page introuvable | Figueira Home</title></head><body><main><h1>Page introuvable</h1><p>La page demandée est indisponible.</p><a href="/fr">Retour à Figueira Home</a></main></body></html>', { status: 404, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}
