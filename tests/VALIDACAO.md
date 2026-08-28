# Registro de validação — 27/08/2026

## Verificado

- `npm test`: 9 testes aprovados. Validação, DDD 55, código de país, sanitização, enumerações, cinco assuntos, perfil aposentado, destino e codificação do WhatsApp; estrutura HTML, referências ARIA e arquivos locais.
- `npm run build`: saída estática gerada; referências locais de HTML e CSS verificadas.
- Navegador integrado: revisão visual do hero desktop 1440×900 e mobile 390×844, imagens dos serviços, processo, contato, mapa e rodapé.
- Larguras efetivamente observadas: 320, 360, 375, 390, 414, 430, 768, 820, 1024, 1280, 1366, 1440, 1536 e 1920. Em todas, `scrollWidth - clientWidth = 0`.
- Alternância de tamanhos: narrativa vertical abaixo de 1024 e painel de serviços com motion acima desse limite.
- Menu mobile: abrir, foco no primeiro link, `aria-expanded`, fechar por Escape.
- Formulário vazio: envio bloqueado, mensagem visível, primeiro campo marcado inválido.
- FAQ: alternância de `aria-expanded` e exibição da resposta.
- Mapa carregado com indicação do Edifício Evolution. URL de rota inclui o endereço fornecido.
- Imagens carregadas na revisão, sem arquivos quebrados observados.
- Sem erros ou avisos de JavaScript na inspeção realizada.

## Ajustes realizados durante a revisão

- Ordem da cascata CSS: regras responsivas carregadas por último.
- Ícone de WhatsApp com contraste sobre fundo escuro.
- A rolagem suave ficou restrita às âncoras acionadas pelo visitante, para não interferir nos reposicionamentos de ScrollTrigger durante refresh/resize.
- Script de testes compatível com o tratamento de caminhos do Windows.
- Perfil aposentado adicionado para permitir contato do público do serviço de IRPF.

## Limites da verificação

- Não foi enviada mensagem real nem testada a conta destinatária no WhatsApp. A mensagem e o endereço foram verificados por testes locais, sem transmissão.
- Firefox, Safari, Edge e dispositivos físicos não foram testados nesta sessão.
- Reduced motion e ausência de JavaScript foram implementados com fallback; não houve emulação desses estados no navegador integrado disponível.
- Não foram aferidos Core Web Vitals reais, Lighthouse ou desempenho da futura hospedagem.
- Domínio não informado; canonical e sitemap definitivo dependem de SITE_URL. Nenhuma publicação externa foi realizada.
- UF da OAB não fornecida. Recomenda-se confirmar com a profissional antes da publicação definitiva.
