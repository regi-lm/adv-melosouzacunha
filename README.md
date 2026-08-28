# MSC — Melo Souza Cunha

Landing page estática para Tainá Cunha, com atuação em Direito Médico e da Saúde. HTML5 semântico, CSS modular, JavaScript ES modules, GSAP 3.13.0 e ScrollTrigger locais. Sem frameworks, backend, banco de dados, cookies de rastreamento ou SPA.

## Executar e publicar

Requer Node.js 20 ou superior para os utilitários de desenvolvimento. Não há dependências npm para instalar.

```sh
npm run dev
npm test
npm run build
```

A prévia responde em http://127.0.0.1:4173. O build gera `dist/`, verifica referências locais e configura SEO. Na Vercel, importar o diretório, escolher preset **Other** e manter o comando `npm run build` e saída `dist`, já presentes em `vercel.json`. O resultado servido é somente estático.

Antes de publicar no domínio definitivo, definir **SITE_URL** nas variáveis de ambiente da Vercel com a origem HTTPS real, sem caminho. Fazer novo deploy. Canonical, OG URL, imagem social absoluta e sitemap são gerados automaticamente. Sem SITE_URL, o build não inventa domínio: omite canonical e URLs sociais absolutas e gera sitemap vazio.

No PowerShell, para gerar uma versão local com SEO definitivo:

```powershell
$env:SITE_URL = 'https://seu-dominio-real'
npm run build
```

O projeto não foi publicado automaticamente. Publicação requer a conta/projeto Vercel do titular e o domínio a definir. A skill Sites foi consultada; o scaffold e a hospedagem com runtime de servidor não foram aplicados para preservar a exigência explícita de site estático puro preparado para Vercel.

## Organização

- `index.html`: conteúdo, títulos, metadados e JSON-LD LegalService/Person/PostalAddress.
- `css/variables.css`: paleta, fontes, espaçamentos e curva de animação.
- `css/`: reset, estilos gerais, header, hero, seções editoriais, serviços, formulário e regras responsivas.
- `js/animations.js`: intro, coreografias por seção, pin dos serviços, transições e matchMedia.
- `js/navigation.js`: header, menu com foco contido, Escape, âncoras e WhatsApp flutuante.
- `js/form.js`: validação, limpeza e composição segura da mensagem.
- `js/faq.js`: accordion acessível.
- `assets/`: imagens originais, cinco imagens WebP de serviços, ícone e bibliotecas locais.
- `scripts/`: prévia HTTP estática e empacotamento para deploy.
- `tests/`: testes de validação, mensagem, referências e estrutura.

## Imagens e fontes

Foto da Tainá e identidade MSC fornecidas pelo cliente e preservadas sem alteração de rosto. A foto recebida tem 379 × 473 pixels; uma versão em maior resolução melhoraria a nitidez em telas grandes. A imagem original da marca também é usada no compartilhamento social quando SITE_URL está definido.

As cinco fotografias de serviços são ilustrativas; não representam clientes nem equipe do escritório. Foram baixadas em WebP, com até 1000px de largura, do Pexels:

| Arquivo | Fonte / autoria |
|---|---|
| contencioso.webp | [Ivan S — 4989132](https://www.pexels.com/photo/a-doctor-writing-on-a-folder-4989132/) |
| prevencao-clinicas.webp | [Medical Professionals Talking Together — 5452190](https://www.pexels.com/photo/medical-professionals-talking-together-5452190/) |
| direito-medico.webp | [Antoni Shkraba — 5214968](https://www.pexels.com/photo/doctor-writing-on-a-clipboard-5214968/) |
| inss.webp | [Tima Miroshnichenko — 8376245](https://www.pexels.com/photo/a-doctor-writing-on-a-paper-8376245/) |
| irpf.webp | [SHVETS production — 7545296](https://www.pexels.com/photo/an-elderly-man-holding-documents-7545296/) |

Observar a [licença Pexels](https://www.pexels.com/license/) e não sugerir endosso dos modelos. As fotos de documentação são contextuais, não comprovantes previdenciários reais. Ícone WhatsApp: Simple Icons 15.0.0, pacote CC0 (marca pertencente ao respectivo titular). Fontes Cormorant Garamond e Manrope via Google Fonts, com `display=swap` e fallbacks locais. Google recebe a requisição das fontes. É possível hospedar as fontes localmente antes de produção.

## Motion e acessibilidade

Intro inferior a 2 segundos com proteção CSS de encerramento. A imagem e as linhas do hero têm revelação coordenada. No desktop, um painel dos serviços fica pinned enquanto os cinco conteúdos seguem o fluxo do documento; as fotos são reveladas por clip-path com scrub. A prevenção transforma escala; sobre e mapa usam máscaras; o processo revela progressão; formulário e rodapé são mais silenciosos.

Desktop >=1024px usa pin/parallax. Tablet e mobile usam imagens e narrativa vertical sem pin. `gsap.matchMedia()` reverte as animações após mudanças de breakpoint ou de `prefers-reduced-motion`. Reduced motion desliga intro, parallax, pin e scrub. Não foi necessário Lenis; a rolagem permanece nativa.

Conteúdo principal já está no HTML. Sem GSAP, fica estático e legível. Sem JavaScript, FAQ fica expandido e há acesso direto ao WhatsApp. Skip link, labels, foco visível, teclado, Escape, menu com isolamento do conteúdo, mensagens de erro e estados ARIA implementados.

Referências técnicas: [GSAP matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()) e [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/). Bibliotecas sob a [licença padrão GSAP](https://gsap.com/standard-license/); avisos originais preservados nos arquivos.

## Formulário, privacidade e contato

WhatsApp de destino: **5591986320557**. Campos: nome, telefone, perfil e assunto. O perfil Aposentado(a) foi incluído para atender a quinta área. Dados só existem nos campos da página e não são armazenados em cookie, localStorage, servidor ou banco.

Após validação, a mensagem usa `encodeURIComponent` e abre via `window.open` com `noopener,noreferrer`. Um link visível permite continuar quando a janela é bloqueada. Abrir o WhatsApp não envia a mensagem automaticamente. O próprio visitante confirma o envio no serviço. Não há analytics, pixel ou requisição de formulário. Dados sensíveis e de pacientes são desaconselhados no contato inicial.

## Mapa

Google Maps embed com lazy loading e link externo para o Edifício Evolution, Tv. Dom Romualdo de Seixas, 1476, Umarizal, Belém/PA. O iframe e fontes externas podem receber metadados de conexão do visitante e estão sujeitos às políticas dos respectivos serviços. O mapa pode depender da disponibilidade e das configurações de privacidade do navegador.

## Antes da publicação definitiva

Confirmar dados institucionais, endereço, telefone, credenciais e a UF da inscrição OAB, não fornecida no briefing. Revisar o conteúdo com a responsável. Nenhuma afirmação de resultado, avaliação, cliente, currículo, prêmio ou prazo de resposta foi inventada. Metas de Core Web Vitals precisam ser medidas na hospedagem e com tráfego real; não representam resultados certificados desta entrega.
