<img src="assets/headers/header.svg" width="100%" alt="Alex Davi · Desenvolvedor full stack">

[English](README.md) · **Português do Brasil**

Sou **Alex Davi**, desenvolvedor full stack em formação. Criei o **AgendaLec** para organizar minha semana e aprender a proteger os dados de cada usuário. No **Chat Omnia**, trabalho em equipe para mostrar as respostas da IA à medida que são geradas.

## 01　Projetos em destaque

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/illustrations/calendar-dark.svg">
  <img align="right" width="23%" src="assets/illustrations/calendar-light.svg" alt="Calendário com uma data marcada">
</picture>

### [AgendaLec](https://github.com/Aleczinho/AgendaLec)

*Projeto pessoal · Em desenvolvimento*

Posso planejar o mês, abrir a agenda de um dia e conferir tarefas recorrentes. O desafio foi garantir que duas pessoas usando o mesmo banco de dados só vejam seus próprios compromissos.

Usei **políticas de acesso por linha no PostgreSQL** para controlar quais registros cada usuário pode consultar. A aplicação também oferece autenticação em dois fatores e códigos de recuperação.

[Arquitetura](https://github.com/Aleczinho/AgendaLec#readme) · [Segurança](https://github.com/Aleczinho/AgendaLec/blob/main/docs/security.md) · [Backup e restauração](https://github.com/Aleczinho/AgendaLec/blob/main/docs/backup-and-restore.md)

[![Visão mensal do AgendaLec com seis compromissos de exemplo](assets/projects/agendalec/calendar.png)](assets/projects/agendalec/calendar.png)
<sub>AgendaLec em execução local com compromissos fictícios.</sub>

<img src="assets/dividers/rule-star-dark.svg" width="100%" alt="">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/illustrations/chat-dark.svg">
  <img align="right" width="23%" src="assets/illustrations/chat-light.svg" alt="Conversa com indicador de digitação">
</picture>

### [Chat Omnia](https://github.com/Aleczinho/chat-mia)

*Projeto em equipe · Em desenvolvimento*

Nossa equipe desenvolve um assistente de IA que pode ser incorporado a outras aplicações. Ajudei a estruturar o projeto, documentei o fluxo de versionamento e configurei a integração contínua.

No backend, trabalhei na validação das requisições e no processamento de mensagens compartilhado entre HTTP e **Server-Sent Events (SSE)**. Assim, o chat pode exibir o começo da resposta enquanto a IA ainda gera o restante.

[Estrutura inicial](https://github.com/Aleczinho/chat-mia/commit/ea2cf84faa76da154cc8628607cbb13c1c70b1be) · [Implementação de SSE](https://github.com/Aleczinho/chat-mia/commit/ec16ad6c0f566b4625e4d4d4ac99fafc54301f24)

## 02　Ferramentas e entrega

| Área | Ferramentas que uso |
| --- | --- |
| Linguagens | TypeScript, JavaScript, Python |
| Frontend | React, Vite, HTML, CSS |
| Backend | Node.js, Express, NestJS, REST, SSE |
| Dados | PostgreSQL, Prisma, Supabase |
| Testes e segurança | Vitest, Better Auth, PostgreSQL RLS |
| Infraestrutura | Docker, Portainer, GitHub Container Registry |
| Desenvolvimento e CI/CD | Git, Prettier, GitHub Actions |

**Como publico o AgendaLec.** O GitHub Actions executa os testes e verifica os tipos. Quando essas etapas passam na `main`, o fluxo publica as imagens Docker no GHCR, atualiza a aplicação no Portainer e verifica a saúde dos serviços. [Ver fluxo](https://github.com/Aleczinho/AgendaLec/blob/main/.github/workflows/ci-cd.yml)

## 03　Atividade no GitHub

[![Calendário de contribuições, dias ativos e maior sequência do período](assets/generated/activity-pt.svg)](https://github.com/Aleczinho?tab=overview)

**Foco atual** · Testar a restauração do banco do AgendaLec e estudar como lidar com interrupções no fluxo de mensagens do chat.

<img src="assets/dividers/rule-star-dark.svg" width="100%" alt="">

**Contato** · [@Aleczinho](https://github.com/Aleczinho) · [Conversar sobre o AgendaLec](https://github.com/Aleczinho/AgendaLec/issues) · [Questões sobre o Chat Omnia](https://github.com/Aleczinho/chat-mia/issues)