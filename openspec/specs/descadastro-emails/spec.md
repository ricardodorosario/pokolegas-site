# descadastro-emails Specification

## Purpose

Oferece uma tela pública para que o destinatário de um comunicado por e-mail se descadastre, informando o motivo, por meio do link recebido.

## Requirements

### Requirement: Tela de descadastro por link
O site SHALL responder na rota `/descadastrar` lendo o token do parâmetro `t` e exibindo a tela de descadastro. Abrir a rota MUST NOT descadastrar nem chamar a operação de descadastro.

#### Scenario: Abertura do link
- **WHEN** o usuário abre `/descadastrar?t=TOKEN`
- **THEN** a tela é exibida com a caixa de motivo e o botão de confirmação, sem nenhum descadastro efetuado

#### Scenario: Link sem token
- **WHEN** o usuário abre `/descadastrar` sem o parâmetro `t`
- **THEN** a tela informa que o link é inválido e não oferece a confirmação

### Requirement: Motivo obrigatório
A tela SHALL exigir o motivo em uma caixa de texto com ao menos 5 caracteres, desconsiderando espaços no início e no fim. O botão de confirmação MUST permanecer desabilitado enquanto o motivo for inválido.

#### Scenario: Motivo curto
- **WHEN** o motivo tem menos de 5 caracteres após remover os espaços nas pontas
- **THEN** o botão fica desabilitado e a tela indica o mínimo exigido

#### Scenario: Motivo válido
- **WHEN** o motivo tem 5 ou mais caracteres
- **THEN** o botão é habilitado

### Requirement: Confirmação do descadastro
Ao confirmar, a tela SHALL enviar o token e o motivo ao endpoint público do gerenciador, configurado em constante de configuração, e MUST impedir envios repetidos enquanto a chamada está em andamento.

#### Scenario: Sucesso
- **WHEN** o usuário confirma e a API responde sucesso
- **THEN** a tela mostra a confirmação do descadastro e oculta o formulário

#### Scenario: Duplo clique
- **WHEN** o usuário clica duas vezes em confirmar
- **THEN** apenas uma requisição é enviada

### Requirement: Estados de erro
A tela SHALL tratar com mensagem clara o link inválido (resposta 400 do token), o excesso de requisições (429) e a falha de rede ou servidor, permitindo tentar novamente nos dois últimos casos, sem expor detalhes técnicos.

#### Scenario: Token inválido
- **WHEN** a API responde que o token é inválido
- **THEN** a tela informa que o link é inválido ou está incompleto e oculta o formulário

#### Scenario: Falha de rede
- **WHEN** a chamada falha por rede ou erro de servidor
- **THEN** a tela mostra uma mensagem de erro, mantém o motivo digitado e permite tentar de novo
