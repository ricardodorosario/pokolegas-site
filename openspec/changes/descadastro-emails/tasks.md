# Tasks

## 1. Configuração e rota

- [x] 1.1 Adicionar `API_URL` em `src/config/api.js` e documentá-la no README; verificar que `npm run build` conclui com o valor embutido
- [x] 1.2 Registrar a rota `/descadastrar` em `src/config/routes.jsx`; verificar abrindo `/#/descadastrar?t=abc` e que a rota `/` continua intacta

## 2. Tela de descadastro

- [x] 2.1 Criar a página com leitura do token, caixa de motivo (mínimo de 5 caracteres sem espaços nas pontas) e botão desabilitado enquanto inválido; verificar manualmente motivo vazio, com 4 caracteres, com espaços e com 5 caracteres
- [x] 2.2 Implementar a confirmação por `POST` ao endpoint do gerenciador, com bloqueio de duplo clique e estados de sucesso, link inválido, 429 e falha de rede preservando o motivo; verificar contra um servidor falso e contra o gerenciador local
- [x] 2.3 Estilizar a tela reaproveitando o CSS existente; verificar em largura de celular e de desktop

## 3. Integração

- [x] 3.1 Rodar `npm run build` sem erros; verificar que o build conclui
- [ ] 3.2 Seguir o link de um e-mail real de teste do gerenciador e concluir o descadastro; verificar que a identidade passa a ter opt-out

## Workflow follow-up

- Arquivar esta change junto com `envio-emails` do `gerenciador-pokolegas`.
