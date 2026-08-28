import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
const html=await readFile('index.html','utf8');
test('opções dos selects são válidas e correspondem às listas do formulário',async()=>{
  const {profiles,subjects}=await import('../js/form.js');
  assert.doesNotMatch(html,/<\/option\s+[^>]+>/);
  for(const [id,expected] of [['perfil',profiles],['assunto',subjects]]){
    const content=html.match(new RegExp(`<select id="${id}"[^>]*>(.*?)</select>`,'s'))[1];
    const options=[...content.matchAll(/<option value="([^"]*)">([^<]*)<\/option>/g)].filter(m=>m[1]).map(m=>[m[1],m[2]]);
    assert.deepEqual(options,Object.entries(expected));
  }
});
test('seções, links internos e IDs têm referências válidas',()=>{
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(ids.length,new Set(ids).size);
  for(const match of html.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(match[1]),match[1]);
  for(const match of html.matchAll(/aria-(?:controls|describedby|labelledby)="([^"]+)"/g))for(const id of match[1].split(' '))assert.ok(ids.includes(id),id);
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert.equal((html.match(/class="service-chapter"/g)||[]).length,5);
  assert.equal((html.match(/class="faq-item"/g)||[]).length,6);
  assert.ok(html.indexOf('id="localizacao"')>html.indexOf('id="faq"'));
});
test('assets locais existem; links externos abrem com proteção',async()=>{
  for(const match of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) assert.match(match[0],/rel="noopener noreferrer"/);
  for(const match of html.matchAll(/src="(assets\/[^"?]+)"/g))await access(match[1]);
});
test('dados estruturados não contêm avaliações inventadas',()=>{
  const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.equal(schema['@type'],'LegalService');assert.equal(schema.employee.name,'Tainá Cunha');assert.equal(schema.address.addressLocality,'Belém');
  assert.ok(!schema.aggregateRating);assert.ok(!schema.review);
});
