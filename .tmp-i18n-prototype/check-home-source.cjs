// Revisit the localised preview whenever its original source components change.
const fs=require('node:fs');
const crypto=require('node:crypto');
const hashes=JSON.parse(fs.readFileSync('home-source.json','utf8'));
for(const [file,expected] of Object.entries(hashes)) {
  const actual=crypto.createHash('sha256').update(fs.readFileSync('../'+file)).digest('hex');
  if(actual!==expected) throw new Error(`Home source changed: ${file}`);
}
console.log('Home preview sources: current');
