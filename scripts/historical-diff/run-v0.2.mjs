import {readFileSync,writeFileSync} from 'node:fs';
import {experiment,htmlReport} from './engine.mjs';
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),'utf8'));
const d=experiment(read('corpus.json'),read('development-queries.json'),read('variants.json'),read('concepts.json'));
if(!htmlReport({...d,original:{a:'<script>',b:'&'}}).includes('&lt;script&gt;'))throw Error('escape');d.tests.push({name:'HTML escaping',pass:true});
writeFileSync(new URL('results-v0.2.json',import.meta.url),JSON.stringify(d,null,2)+'\n');writeFileSync(new URL('report.html',import.meta.url),htmlReport(d));console.log(d.metrics);
