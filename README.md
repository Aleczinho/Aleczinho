<img src="assets/headers/header.svg" width="100%" alt="Alex Davi · DevOps em formação">

Sou **Alex Davi** e estou construindo minha carreira em **DevOps**. Desenvolvo aplicações web e cuido da entrega, desde os testes no GitHub Actions até a implantação de contêineres Docker pelo Portainer.

> **Meu foco agora** é testar a restauração de backups do PostgreSQL e estudar como reverter uma implantação quando um serviço falha.

## <img src="assets/headers/tecnologias.svg" width="100%" alt="Tecnologias que uso">

| Área | Ferramentas que uso nos projetos |
| --- | --- |
| **Infraestrutura** | `Docker` `Portainer` |
| **Integração e entrega contínuas** | `GitHub Actions` `GHCR` `Git` |
| **Linguagens** | `TypeScript` `JavaScript` `Python` |
| **APIs e serviços** | `Node.js` `Express` `NestJS` `REST` `SSE` |
| **Banco de dados** | `PostgreSQL` `Prisma` `Supabase` |
| **Testes e segurança** | `Vitest` `Better Auth` `PostgreSQL RLS` |
| **Interfaces** | `React` `Vite` `HTML` `CSS` |

## <img src="assets/headers/projetos.svg" width="100%" alt="Projetos em destaque">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/illustrations/calendar-dark.svg">
  <img align="right" width="23%" src="assets/illustrations/calendar-light.svg" alt="Calendário com uma data marcada">
</picture>

### [AgendaLec](https://github.com/Aleczinho/AgendaLec)

*Projeto pessoal · Agenda e organização de tarefas*

Criei o AgendaLec para organizar minha semana. Usei **React** na interface e **PostgreSQL** para manter os compromissos de cada pessoa separados por políticas de acesso por linha.

**Como automatizei a entrega**

<img src="assets/illustrations/entrega.svg" width="100%" alt="Testes no GitHub Actions, imagens Docker no GHCR e implantação pelo Portainer">

No **GitHub Actions**, valido a aplicação e o backup em um banco temporário. Quando os testes passam na `main`, o fluxo publica as imagens Docker no **GitHub Container Registry**, atualiza os serviços pelo **Portainer** e verifica se estão respondendo.

[Ver automação](https://github.com/Aleczinho/AgendaLec/blob/main/.github/workflows/ci-cd.yml) · [Segurança](https://github.com/Aleczinho/AgendaLec/blob/main/docs/security.md) · [Backup e restauração](https://github.com/Aleczinho/AgendaLec/blob/main/docs/backup-and-restore.md)

<details>
<summary>Ver o calendário do AgendaLec</summary>

[![Visão mensal do AgendaLec com seis compromissos de exemplo](assets/projects/agendalec/calendar-9e491425.png)](assets/projects/agendalec/calendar-9e491425.png)
<sub>AgendaLec em execução local, com compromissos fictícios e cores personalizadas para o portfólio.</sub>

</details>

<img src="assets/dividers/rule-star-dark.svg" width="100%" alt="">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/illustrations/chat-dark.svg">
  <img align="right" width="23%" src="assets/illustrations/chat-light.svg" alt="Conversa com indicador de digitação">
</picture>

### [Chat Omnia](https://github.com/Aleczinho/chat-mia)

*Projeto em equipe · Em desenvolvimento*

Desenvolvemos um assistente de IA para integrar a outras aplicações. Minha parte incluiu configurar a **integração contínua**, organizar a estrutura inicial do projeto e documentar como a equipe versiona as mudanças.

Também trabalhei na validação das requisições e na integração de **Server-Sent Events (SSE)**. Assim, o chat exibe o início da resposta enquanto a IA gera o restante.

[Estrutura inicial](https://github.com/Aleczinho/chat-mia/commit/ea2cf84faa76da154cc8628607cbb13c1c70b1be) · [Implementação de SSE](https://github.com/Aleczinho/chat-mia/commit/ec16ad6c0f566b4625e4d4d4ac99fafc54301f24)

## <img src="assets/headers/atividade.svg" width="100%" alt="Atividade no GitHub">

[![Calendário de contribuições, dias ativos e maior sequência do período](assets/generated/activity-pt.svg)](https://github.com/Aleczinho?tab=overview)

<img src="assets/dividers/rule-star-dark.svg" width="100%" alt="">

**Contato** · [@Aleczinho](https://github.com/Aleczinho) · [Conversar sobre o AgendaLec](https://github.com/Aleczinho/AgendaLec/issues) · [Questões sobre o Chat Omnia](https://github.com/Aleczinho/chat-mia/issues)
