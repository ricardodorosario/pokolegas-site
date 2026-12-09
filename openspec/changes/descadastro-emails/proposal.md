# Proposal

## Why

O gerenciador passará a enviar comunicados por e-mail, e cada mensagem leva um link para o destinatário deixar de recebê-los. Essa tela precisa existir em um endereço público e estável, e o site é o lugar natural.

## What Changes

- Nova rota `/descadastrar` que lê o token da URL (`?t=`) e mostra a tela de descadastro.
- Abrir o link apenas exibe a tela; o descadastro só acontece ao clicar em "Confirmar descadastro", para que pré-visualizações e verificadores de link de e-mail não descadastrem ninguém.
- Caixa de texto para o **motivo**, obrigatória, com ao menos 5 caracteres (desconsiderando espaços nas pontas). O botão fica desabilitado enquanto o motivo for inválido.
- Chamada ao endpoint público do gerenciador com token e motivo, e exibição dos estados: sucesso, já descadastrado, link inválido e erro de rede.
- URL da API em constante de configuração (`src/config/api.js`), como no Clube da Conta.

## Capabilities

### New Capabilities
- `descadastro-emails`: tela pública de descadastro de comunicados por e-mail, com motivo obrigatório e confirmação explícita.

### Modified Capabilities

## Impact

- `src/config/routes.jsx` (nova rota), nova página e estilos, `src/config/api.js`, README.
- Depende da change `envio-emails` do `gerenciador-pokolegas`, que define o endpoint, o token e o CORS.
- Fora de escopo: reinscrição, preferências por sistema e área logada.
