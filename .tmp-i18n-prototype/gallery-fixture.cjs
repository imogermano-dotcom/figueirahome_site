// Create/remove an isolated, clearly marked test route inside the ignored prototype.
const fs = require('node:fs');
const dir = 'src/app/en/test-gallery-local';
const file = `${dir}/page.tsx`;
const marker = '// LOCAL_GALLERY_TEST_ONLY';
if (process.argv[2] === 'create') {
  if (fs.existsSync(file)) throw new Error('Test route already exists');
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(file, `${marker}\nimport { PropertyGallery } from "@/components/property-gallery";\nexport default function Page() { return <main className="container pt-28"><PropertyGallery locale="en" contentLanguage="en-GB" title="Test" images={[{url:"/logo-figueirahome-2026.webp",alt:"",sort_order:0,is_primary:true},{url:"/logo-figueirahome-2026.webp",alt:"",sort_order:1,is_primary:false}]} /></main>; }\n`, {flag:'wx'});
} else if (process.argv[2] === 'remove') {
  if (!fs.readFileSync(file,'utf8').startsWith(marker)) throw new Error('Unexpected test route');
  fs.unlinkSync(file);
  fs.rmdirSync(dir);
} else throw new Error('Expected create or remove');
