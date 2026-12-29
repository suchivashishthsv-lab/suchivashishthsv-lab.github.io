// Local editing helper for classroom lesson data. Never commit a key or decrypted files.
// Run with Node 20+. Read one JSON object from the record in a named data file:
//   node lesson-pack.mjs read dec28-data.js </path/to/private-input >/tmp/lesson.json
// To update the encrypted file after editing that JSON:
//   node lesson-pack.mjs write dec28-data.js /tmp/lesson.json </path/to/private-input
// Supply the full class link or its fragment value via stdin, outside the repository.
// Use the same link to preserve existing device access. No student progress is in these files.
import {readFile,writeFile} from 'node:fs/promises';
import {webcrypto,randomBytes} from 'node:crypto';
const [mode,file,json]=process.argv.slice(2);
if(!['read','write'].includes(mode)||!file)throw Error('Expected read or write and a data file.');
let entry='';
for await(const chunk of process.stdin)entry+=chunk;
const value=entry.trim().split('#class=').at(-1);
if(!/^[\w-]{43}$/.test(value))throw Error('The full personal class link is required on stdin.');
const key=await webcrypto.subtle.importKey('raw',Buffer.from(value,'base64url'),'AES-GCM',false,['decrypt','encrypt']);
const text=await readFile(file,'utf8');
const [,name,b64]=text.match(/\["(\w+)"\] = "([a-zA-Z0-9+/=]+)";/)||[];
if(!name)throw Error('Unknown classroom data file.');
const bytes=Buffer.from(b64,'base64'),algo={name:'AES-GCM',iv:bytes.subarray(0,12),additionalData:Buffer.from(name)};
const clear=JSON.parse(Buffer.from(await webcrypto.subtle.decrypt(algo,key,bytes.subarray(12))).toString());
if(mode==='read')console.log(JSON.stringify(clear,null,2));
else {
  const updated=JSON.parse(await readFile(json,'utf8'));
  if(!updated||Object.keys(clear).some(k=>!(k in updated)))throw Error('Check for missing lesson fields.');
  const iv=randomBytes(12);
  const sealed=await webcrypto.subtle.encrypt({...algo,iv},key,Buffer.from(JSON.stringify(updated)));
  await writeFile(file,text.replace(b64,Buffer.concat([iv,Buffer.from(sealed)]).toString('base64')));
}
