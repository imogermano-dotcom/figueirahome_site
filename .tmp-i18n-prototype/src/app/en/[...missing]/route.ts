export function GET() {
  return new Response('<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | Figueira Home</title></head><body><main><h1>Page not found</h1><p>The requested page is unavailable.</p><a href="/en">Return to Figueira Home</a></main></body></html>', { status: 404, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}
