import { build } from 'esbuild';
import { mkdir, copyFile } from 'node:fs/promises';
await mkdir('dist/client',{recursive:true});
await copyFile('src/index.html','dist/client/index.html');
await build({entryPoints:['src/client.mjs'],bundle:true,outfile:'dist/client/game.js'});
await build({entryPoints:['src/server.mjs'],bundle:true,platform:'node',format:'cjs',outfile:'dist/server/index.cjs',packages:'external'});
