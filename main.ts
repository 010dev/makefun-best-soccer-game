import {cpSync,mkdirSync,writeFileSync,statSync} from 'node:fs';
import {resolve,join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {buildDossier} from './vendor/makefun-game.ts';
const root=dirname(fileURLToPath(import.meta.url));
const output=resolve(process.env.MAKEFUN_OUTPUT_DIR||'/output');
try {
 mkdirSync(output,{recursive:true});
 for(const folder of ['game','screenshots'])cpSync(join(root,folder),join(output,folder),{recursive:true});
 const dossier=buildDossier(output,{text_max_bytes:163840,screenshots:{max:4,max_bytes:262144},game_max_files:993,game_max_bytes:50331648,game_path_max_bytes:1000});
 writeFileSync(join(output,'dossier.json'),dossier);
 console.log(`Dossier ready: ${join(output,'dossier.json')} (${statSync(join(output,'dossier.json')).size} bytes); game/ and screenshots/ copied.`);
}catch(error){console.error(`Entry refused: ${error instanceof Error?error.message:String(error)}`);process.exitCode=1;}
