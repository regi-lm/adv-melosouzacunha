import test from 'node:test';
import assert from 'node:assert/strict';
import { validateLead, buildWhatsAppURL, normalizePhone, cleanText, subjects } from '../js/form.js';
const valid={nome:'Pessoa de Teste',telefone:'(91) 99999-9999',perfil:'medico',assunto:'contencioso'};
test('valida um contato brasileiro com e sem código de país',()=>{
  for(const telefone of ['(91) 99999-9999','+55 91 99999-9999','91 3333-4444']) assert.deepEqual(validateLead({...valid,telefone}).errors,{});
  assert.equal(normalizePhone('+55 91 99999-9999'),'91999999999');
});
test('DDD 55 não é removido de um telefone nacional',()=>assert.equal(normalizePhone('55 99999-9999'),'55999999999'));
test('campos ausentes, telefone curto e valores fora das listas são rejeitados',()=>{
  assert.equal(Object.keys(validateLead({}).errors).length,4);
  for(const telefone of ['123','00000000000','99999999999','+1 202 555 1234567']) assert.ok(validateLead({...valid,telefone}).errors.telefone);
  assert.ok(validateLead({...valid,perfil:'constructor'}).errors.perfil);
  assert.ok(validateLead({...valid,assunto:'toString'}).errors.assunto);
  assert.ok(validateLead({...valid,nome:'12345'}).errors.nome);
});
test('nome mantém acentos e remove controles e delimitadores',()=>{
  assert.equal(cleanText('  Tainá\n Cunha <> '),'Tainá Cunha');
  assert.ok(validateLead({...valid,nome:'A'.repeat(101)}).errors.nome);
});
test('todos os serviços geram uma mensagem codificada ao destinatário correto',()=>{
  for(const assunto of Object.keys(subjects)){
    const url=new URL(buildWhatsAppURL({...valid,assunto,nome:'Teste & revisão'}));
    assert.equal(url.origin,'https://wa.me');assert.equal(url.pathname,'/5591986320557');
    assert.equal([...url.searchParams].length,1);
    assert.ok(url.searchParams.get('text').includes(subjects[assunto]));
    assert.ok(url.searchParams.get('text').includes('Nome: Teste & revisão\n'));
  }
});
test('aposentado pode solicitar IRPF; dados inválidos não geram URL',()=>{
  assert.deepEqual(validateLead({...valid,perfil:'aposentado',assunto:'irpf'}).errors,{});
  assert.throws(()=>buildWhatsAppURL({...valid,telefone:'123'}));
});
