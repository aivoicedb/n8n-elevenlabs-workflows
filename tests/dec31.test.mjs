import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {runInNewContext} from 'node:vm';

const dir = new URL('../workflows/',import.meta.url);
const load = name => JSON.parse(readFileSync(new URL(name,dir),'utf8'));
const lab = load('dec31-migration-lab.json');
const run = (i,items=[]) => JSON.parse(JSON.stringify(runInNewContext(
  '(function(){'+lab.nodes[i].parameters.jsCode+'})()', {$input:{all:()=>items}}, {timeout:2000}
)));
const prefix='https://api.elevenlabs.io/v1/text-to-speech/';
const brian='nPczCjzI2devNBz1zQrb';
const node = (id,method='POST')=>({type:'n8n-nodes-base.httpRequest',parameters:{url:prefix+id,method}});
const check = nodes => run(2,[{json:{nodes}}])[0].json;

test('workflow exports parse',()=>{
  for(const name of readdirSync(dir).filter(n=>n.endsWith('.json'))) {
    const wf=load(name);
    assert.ok(wf.nodes.length && wf.connections,name);
  }
});
test('manual fixture graph has no trigger other than manual and no provider calls',()=>{
  assert.equal(lab.active,false);
  assert.deepEqual(lab.nodes.map(n=>n.type),['manualTrigger','code','code'].map(s=>'n8n-nodes-base.'+s));
  assert.ok(lab.versionId && !lab.id);
  for (const [i,n] of lab.nodes.entries()) {
    assert.ok(!n.credentials);
    assert.doesNotMatch(n.parameters.jsCode??'',/\b(?:require|import|fetch|process|XMLHttpRequest|helpers|eval)\b/);
    if(i<2) assert.equal(lab.connections[n.name].main[0][0].node,lab.nodes[i+1].name);
  }
});
test('rehearse Brian and Sarah, preserve migrated ID and flag legacy Adam',()=>{
  const fixtures=run(1);
  const original=structuredClone(fixtures);
  const output=run(2,fixtures);
  assert.deepEqual(fixtures,original);
  assert.deepEqual(output.map(i=>i.json.previews[0].status),['retiring_default','retiring_default','already_migrated','manual_review']);
  assert.equal(output[0].json.previews[0].replacement_id,'8dEUmyPMdDdK91vboYih');
  assert.equal(output[1].json.previews[0].replacement_id,'OZ0L6eISlOejga3XjDFt');
  assert.deepEqual(output.map(i=>i.json.review_required),[true,true,false,true]);
});
test('all 19 pairs match the independently checked Dec 16 table and produce idempotent targets',()=>{
  const pairs=JSON.parse(lab.nodes[2].parameters.jsCode.match(/new Map\((\[[\s\S]*?\])\);/)[1]);
  assert.equal(new Map(pairs).size,19);
  assert.equal(createHash('sha256').update(JSON.stringify([...pairs].sort())).digest('hex'),'8b8e3cd5ec844a677f702e932d871ce90d2674a00b76da3e080178e4f52a79d7');
  for(const [old,id] of pairs) {
    const proposal=check([{},node(old)]).previews[0];
    const path='/nodes/1/parameters/url';
    assert.deepEqual(proposal.patch,[
      {op:'test',path:'/nodes/1/type',value:'n8n-nodes-base.httpRequest'},
      {op:'test',path:'/nodes/1/parameters/method',value:'POST'},
      {op:'test',path,value:prefix+old},{op:'replace',path,value:prefix+id}
    ]);
    assert.deepEqual(check([node(id)]).previews,[{index:0,status:'already_migrated',patch:[]}]);
  }
});
test('unknown hosts, dynamic URLs, wrong method, private query and aliases remain unchanged',()=>{
  const result=check([node('sarah'),node(brian.toLowerCase()),node(brian+'?key=private-marker'),node(brian,'GET'),
    node('={{$json.id}}'),{...node(brian),parameters:{url:'https://example.org/'+brian,method:'POST'}}]);
  assert.equal(result.previews.length,6);
  assert.ok(result.previews.every(p=>p.status==='manual_review' && !p.patch.length));
  assert.doesNotMatch(JSON.stringify(result),/private-marker/);
  assert.ok(check([{},null]).review_required);
});
test('public online example is manual and sends only a public lookup',()=>{
  const wf=load('n8n-public-voice-plan.json');
  assert.equal(wf.active,false);
  assert.equal(wf.nodes[0].type,'n8n-nodes-base.manualTrigger');
  assert.equal(wf.nodes.length,2);
  assert.ok(!wf.nodes[1].credentials);
  const p=wf.nodes[1].parameters;
  assert.equal(p.url,'https://aivoicedb.com/api/voice-plan');
  assert.deepEqual(JSON.parse(p.jsonBody),{platform:'n8n',source_id:brian,node_index:0});
});
