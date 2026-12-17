<img src="assets/headers/header.svg" width="100%" alt="Alex Davi · Full-stack developer">

**English** · [Português do Brasil](README.pt-BR.md)

I'm **Alex Davi**, a full-stack developer in training. I built **AgendaLec** to organize my week and learn how to keep each person's calendar private. On **Chat Omnia**, I work with a team to deliver AI responses as they’re generated.

## 01　Selected projects

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/illustrations/calendar-dark.svg">
  <img align="right" width="23%" src="assets/illustrations/calendar-light.svg" alt="Calendar with a selected date">
</picture>

### [AgendaLec](https://github.com/Aleczinho/AgendaLec)

*Personal project · In development*

I can plan the month, switch to a single day and check recurring tasks. One design challenge was making sure that two people using the same database only see their own appointments.

I use **PostgreSQL row-level security** to check which records each user can access. The app also supports two-factor authentication and recovery codes.

[Architecture](https://github.com/Aleczinho/AgendaLec#readme) · [Security](https://github.com/Aleczinho/AgendaLec/blob/main/docs/security.md) · [Backup and restore](https://github.com/Aleczinho/AgendaLec/blob/main/docs/backup-and-restore.md)

[![AgendaLec month view with six example appointments](assets/projects/agendalec/calendar.png)](assets/projects/agendalec/calendar.png)
<sub>AgendaLec running locally with sample appointments.</sub>

<img src="assets/dividers/rule-star-dark.svg" width="100%" alt="">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/illustrations/chat-dark.svg">
  <img align="right" width="23%" src="assets/illustrations/chat-light.svg" alt="Chat with a typing indicator">
</picture>

### [Chat Omnia](https://github.com/Aleczinho/chat-mia)

*Team project · In development*

Our team is building an AI assistant that other applications can embed. I helped set up the project structure, documented how we version changes and configured continuous integration.

On the backend, I worked on request validation and shared message handling for HTTP and **Server-Sent Events (SSE)**. That lets the chat display the first part of an answer while the rest is still being generated.

[Initial structure](https://github.com/Aleczinho/chat-mia/commit/ea2cf84faa76da154cc8628607cbb13c1c70b1be) · [Streaming implementation](https://github.com/Aleczinho/chat-mia/commit/ec16ad6c0f566b4625e4d4d4ac99fafc54301f24)

## 02　Tools and delivery

| Area | Tools I work with |
| --- | --- |
| Languages | TypeScript, JavaScript, Python |
| Frontend | React, Vite, HTML, CSS |
| Backend | Node.js, Express, NestJS, REST, SSE |
| Data | PostgreSQL, Prisma, Supabase |
| Testing and security | Vitest, Better Auth, PostgreSQL RLS |
| Infrastructure | Docker, Portainer, GitHub Container Registry |
| Development and CI/CD | Git, Prettier, GitHub Actions |

**How I ship AgendaLec.** GitHub Actions runs the tests and type checks. After those pass on `main`, the workflow publishes Docker images to GHCR, updates the Portainer stack and checks the running services. [View workflow](https://github.com/Aleczinho/AgendaLec/blob/main/.github/workflows/ci-cd.yml)

## 03　GitHub activity

[![GitHub contribution calendar, active days and longest streak in the period](assets/generated/activity-en.svg)](https://github.com/Aleczinho?tab=overview)

**Current focus** · Testing database restores in AgendaLec and studying how to handle interrupted streams in chat applications.

<img src="assets/dividers/rule-star-dark.svg" width="100%" alt="">

**Get in touch** · [@Aleczinho](https://github.com/Aleczinho) · [Discuss AgendaLec](https://github.com/Aleczinho/AgendaLec/issues) · [Chat Omnia issues](https://github.com/Aleczinho/chat-mia/issues)