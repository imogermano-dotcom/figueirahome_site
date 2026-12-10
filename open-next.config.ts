import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Cache read-only nos assets do Worker: serve o HTML pré-gerado das páginas estáticas
// em vez de as renderizar a cada pedido. O projeto não usa ISR/revalidate.
export default defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache });
