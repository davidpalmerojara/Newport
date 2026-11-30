import fs from 'node:fs';
import assert from 'node:assert/strict';
import {Core} from './tesela/tesela-core.mjs';
// Verify the shipped decode-only module, not the production encoder. This catches
// format/version drift between image.tsl and the browser's actual decoder.
const mod=await WebAssembly.compile(fs.readFileSync(new URL('../assets/tesela/tesela-dec.wasm',import.meta.url)));
const imports={};
for(const imp of WebAssembly.Module.imports(mod))(imports[imp.module]??={})[imp.name]=()=>{throw new Error(imp.name)};
const core=new Core((await WebAssembly.instantiate(mod,imports)).exports);
for (const asset of ['image', 'arch-photo']) {
  const bytes=fs.readFileSync(new URL(`../assets/art/${asset}.tsl`,import.meta.url));
  const decoded=core.decode(bytes);
  assert.equal(decoded.width,1000);assert.equal(decoded.height,800);assert.equal(decoded.rgba.length,3200000);
  assert.ok(decoded.rgba.some((value,index)=>index%4!==3&&value<100),'Decoded image contains dark geometry');
  assert.throws(()=>core.decode(bytes.subarray(0,20)),'Truncated files must fail');
}
console.log('Shipped WASM decoder: both demo files decoded at 1000×800; truncated files rejected.');
