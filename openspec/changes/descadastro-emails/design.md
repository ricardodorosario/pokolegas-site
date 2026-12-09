# Design

## Context

O site é um SPA React (Vite) com `HashRouter` e uma única rota `/`, sem chamadas de API hoje. O link do e-mail precisa funcionar em hospedagem estática. Ver proposal.md - Why.

## Goals / Non-Goals

**Goals:**
- Tela mínima, acessível e independente da página inicial.

**Non-Goals:**
- Nova dependência de rede (axios etc.), autenticação, reinscrição.

## Decisions

- **Rota dentro do `HashRouter`.** O link gerado pelo gerenciador será `<site>/#/descadastrar?t=TOKEN`, que funciona em hospedagem estática sem configurar reescrita no servidor. O token é lido de `useSearchParams`. Alternativa: `BrowserRouter`; descartada por exigir fallback no servidor e alterar a navegação atual.
- **Confirmação explícita por botão.** Evita descadastro por scanners e pré-visualizações de e-mail.
- **Validação do motivo no cliente com `trim().length >= 5`**, espelhando a regra do servidor, que continua sendo a fonte de verdade.
- **`fetch` nativo** para `POST` JSON em `${API_URL}/publico/descadastro`, com estado local (`useState`) e sem Redux, pois o estado não é compartilhado.
- **Página isolada** em componente próprio, sem o cabeçalho de seções da página inicial, reaproveitando os estilos existentes.
- **URL da API em constante** `API_URL` em `src/config/api.js`, no mesmo padrão do Clube da Conta (produção ativa, local comentada), documentada no README. Alternativa: variável `VITE_`; descartada para seguir o padrão do cdc.

## Risks / Trade-offs

- [Token na URL aparece no histórico do navegador] → o token só permite descadastrar aquela identidade.
- [CORS mal configurado no gerenciador] → combinar a origem do site em `POKOLEGAS_SITE_URL` e testar ponta a ponta.
- [Hash no link] → URL menos limpa, aceita em troca de compatibilidade com hospedagem estática.
