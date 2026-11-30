# Matias Alanis — Developer Portfolio

**Semi-Senior Full-Stack Developer | Computer Sciences Student**

Welcome to my personal developer portfolio repository. This project showcases my professional experience, technical skills, selected projects, and approach to software development.

The portfolio is designed to give recruiters, hiring managers, and technical professionals a clear overview of my background and capabilities.

<img width="1919" height="923" alt="image" src="https://github.com/user-attachments/assets/8154bf31-19db-4278-ab0c-bd1c2911e8d2" />

## Overview

The portfolio is built with React and TypeScript, focusing on a clean interface, reusable components, structured content, and an experience tailored to different audiences.

![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Styled Components](https://img.shields.io/badge/Styled--Components-DB7093?style=for-the-badge&logo=styledcomponents&logoColor=white)
![Sanity CMS](https://img.shields.io/badge/Sanity_CMS-F03E2F?style=for-the-badge&logo=sanity&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Prettier](https://img.shields.io/badge/Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=black)

It features two dedicated viewing modes:

- **Recruiter View:** Highlights professional experience, technical skills, career background, and key qualifications.
- **Hiring Manager View:** Provides more technical context about projects, responsibilities, implementation decisions, and development experience.

The goal is to make it easier for visitors to understand not only what I have worked with, but also the problems I have contributed to solving and the value I can bring to a development team.

## Key Features

- **Dual Audience Experience:** Dedicated content and navigation for recruiters and hiring managers.
- **Professional Case Studies:** Selected development experiences presented with project context, responsibilities, and technologies.
- **Technical Skills Overview:** Organized technologies, frameworks, databases, and development tools.
- **Professional Experience:** Work history, responsibilities, and educational background.
- **Project Showcase:** Selected projects and repositories with direct links to their source code.
- **Dynamic Content Management:** Portfolio content integrated with Sanity CMS.
- **Build-Time Content Snapshot:** Provides an initial content source while live CMS content loads.
- **Responsive Interface:** Layout designed to provide a consistent experience across screen sizes.
- **Downloadable Résumé:** Direct access to my professional résumé.

## Technology Stack

The project uses the following technologies:

| Technology | Purpose |
|---|---|
| React 18 | Component-based user interface |
| TypeScript | Static typing and maintainable code |
| Vite | Development server and production bundling |
| Styled Components | Component-level styling |
| Sanity CMS | Portfolio content management |
| Node.js | Development tooling and scripts |
| Prettier | Code formatting |

### Development Practices

Some of the development concepts applied throughout this project include:

- Component-based architecture.
- Reusable React components.
- TypeScript interfaces and structured data models.
- Separation of application logic and content.
- Responsive UI development.
- State management using React Context and hooks.
- Dynamic content rendering.
- Integration with external content services.
- Production build optimization.

## Project Structure

The repository follows a modular structure:

```text
portfolio/
├── design-concepts/
├── matias-alanis-portfolio/
├── public/
├── scripts/
├── src/
│   ├── components/
│   ├── lens/
│   ├── sanity/
│   ├── App.tsx
│   ├── types.ts
│   └── useSiteContent.ts
├── .gitignore
├── .prettierrc
├── index.html
├── package.json
├── sanity.config.ts
├── sanity.cli.ts
├── sanity-seed.ndjson
├── tsconfig.json
└── vite.config.mts
```

## Content Management

The portfolio integrates with **Sanity CMS** to manage structured content independently of the UI components.

The application initially renders content from a build-time snapshot and then attempts to retrieve updated content from Sanity.

If the live content request fails, the application continues using the available snapshot.

The repository also includes scripts for content synchronization and Sanity Studio development.

## About Me

I'm a Semi-Senior Full-Stack Developer with professional experience building web and mobile applications.

Previously, I worked at **Vortex**(https://vortex-it.com/) as a Semi-Senior Front-End Developer, contributing to production software projects involving React, React Native, TypeScript, reusable UI components, state management, and collaborative Agile workflows.

My technical experience also includes backend development with Node.js and Express, REST APIs, and database technologies such as MongoDB and SQL.

I'm currently pursuing a Computer Sciences degree at the **Universidad Nacional de Río Cuarto**, strengthening my foundations in programming, software engineering, data management, and systems analysis.

I'm particularly interested in frontend development, application architecture, user interface engineering, and building maintainable software solutions.

## Let's Connect

I'm always interested in connecting with recruiters, hiring managers, developers, and teams working on challenging software projects.

| Platform | Link |
|---|---|
| GitHub | [Matias-Alanis](https://github.com/Matias-Alanis) |
| LinkedIn | [linkedin.com/in/matiasalanis](https://www.linkedin.com/in/matiasalanis) |
| Email | [matias.alanis.job@gmail.com](mailto:matias.alanis.job@gmail.com) |

---

**Thank you for visiting my portfolio repository!**

*Built with React, TypeScript, and a passion for software development.*

— Matias Alanis
