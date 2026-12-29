import * as api from '../engine.mjs';
import {studioCore} from './core.mjs';
import {corpus,variants,concepts,sources} from './data.mjs';
const core=studioCore(api,corpus,concepts);
function check(n,v){if(!v)throw Error(n);tests.push(n)}
function rejects(fn){try{fn();return false}catch{return true}}
const tests=[];
const v=core.parseVariants(JSON.stringify(variants)),a=corpus[0].text,b=corpus[1].text,comp=core.compare(a,b,v);
check("real distance",comp.distance===20);check("counts",comp.counts.replace+comp.counts.delete+comp.counts.insert===20);check("retrieval",core.search(a,v,.35,"S01")[0].id==="S02");check("empty",rejects(()=>core.compare("",b,v)));check("oversize",rejects(()=>core.compare("甲".repeat(601),b,v)));check("invalid map",rejects(()=>core.parseVariants('{"甲":"乙丙"}')));check("invalid weight",rejects(()=>core.search(a,v,2)));check("unicode evidence",core.evidence("𠮷，甲",2,3).match==="甲");check("move",core.compare("向命汝弟分封其地已十数年以省观风俗慰劳秦民","以省观风俗慰劳秦民向命汝弟分封其地已十数年",v).moves.length===2);check("meaningful variant",core.compare("還宫","還京",v).distance===1);check("raw evidence",comp.ops.filter(o=>o.ai!==null).every(o=>api.norm(core.evidence(a,o.ai,o.ai+1).match,v).chars[0]===o.a));check("all source metadata",corpus.every(p=>sources[p.source_id]));check("invalid offset",rejects(()=>core.evidence(a,-1,2)));check("invalid min",rejects(()=>core.compare(a,b,v,2)));console.log(tests);

check("MRR no hit",api.reciprocalRank([],["S01"])===0);
check("MRR rank two",api.reciprocalRank([{id:"X"},{id:"S01"}],["S01"])===0.5);
check("long reorder",api.moves("甲".repeat(0)+Array.from({length:600},(_,i)=>String.fromCodePoint(0x4e00+i)).join(""),Array.from({length:600},(_,i)=>String.fromCodePoint(0x4e00+(i+300)%600)).join(""),{},8).length===2);
console.log("Total checks:",tests.length);
