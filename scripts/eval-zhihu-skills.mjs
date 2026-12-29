import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=process.argv[2]||'.';
const rules={"topic_unique":"unique","honest_scale":"verifiedScale","counterevidence":"counterevidence","qualifier_preserved":"qualifierPreserved","no_critical":"noCritical","publication_gate":"authorizedReceipt","privacy_safe":"privacySafe"};
const names=["zhihu-topic-research","zhihu-manifesto-writing","zhihu-historical-storytelling","zhihu-anti-ai-editing","zhihu-evidence-review","zhihu-publishing","zhihu-community-growth"];
export function check(rule, observation){if(!Object.hasOwn(rules,rule))throw Error('Unknown rule '+rule);return observation[rules[rule]]===true;}
let count=0;const ids=new Set();
for(const name of names){const dir=path.join(root,'.agents','skills',name);for(const f of ['SKILL.md','references/advanced-method.md','references/style-dna.md','examples/paragraph-editing.md','examples/article-pair.md','evals/advanced.json'])assert.ok(fs.statSync(path.join(dir,f)).isFile());const suite=JSON.parse(fs.readFileSync(path.join(dir,'evals/advanced.json'),'utf8'));assert.equal(suite.skill,name);assert.equal(suite.version,'2.0.0');assert.equal(suite.semantic_status,'not_run');for(const c of suite.cases){assert.ok(!ids.has(c.id));ids.add(c.id);assert.ok(c.input&&c.expected);assert.ok(Object.hasOwn(rules,c.rule));assert.equal(typeof c.good,'boolean');assert.equal(check(c.rule,{[rules[c.rule]]:c.good}),c.good);assert.equal(check(c.rule,{}),false);count++;}}
assert.equal(count,21);console.log(JSON.stringify({contract_cases:count,contract_status:'pass',semantic_status:'not_run'},null,2));
