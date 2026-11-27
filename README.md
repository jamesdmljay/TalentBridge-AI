# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.









# TalentBridge AI

**Unlocking displaced talent through skills, opportunities, and meaningful connections.**

TalentBridge AI is a Kenya-first digital platform prototype designed to help skilled refugees and displaced individuals discover career pathways, showcase their abilities, access useful resources, and connect with professional development opportunities.

The project focuses on supporting talented individuals in refugee-hosting communities, beginning with Kakuma and other communities in Kenya.

## Project Vision

To make skills, professional opportunities, and career development resources more accessible to displaced talent, regardless of their background or circumstances.

## Key Features

### 1. Dashboard
A central overview of the platform, including profile progress, skills, opportunities, and quick navigation.

### 2. My Profile
Allows users to create and manage their professional profiles, personal information, and work experience.

### 3. SkillVerify
Enables users to list their skills, proficiency levels, qualifications, and supporting evidence.

### 4. AccessPath
Provides a searchable collection of illustrative resources relating to employment, legal access, financial inclusion, and support services.

### 5. NetworkConnect
Demonstrates a space for discovering professional networking opportunities and potential mentors.

### 6. Career Assistant
Uses rule-based skill matching to suggest career pathways and identify skills users may want to develop.

### 7. Opportunities
Displays sample job, internship, freelance, and volunteering opportunities, with search, filtering, bookmarking, and application-status tracking.

### 8. Mentorship
Provides illustrative mentor profiles, expertise filters, bookmarking, and personal mentorship goals.

### 9. Settings
Allows users to manage locally saved preferences and notification settings.

## Technology Stack

- React
- Vite
- JavaScript
- CSS
- Lucide React
- Browser LocalStorage

## Getting Started

### Prerequisites

- Node.js
- npm
- Visual Studio Code or another code editor

### Installation

Clone the repository:

bash
git clone https://github.com/YOUR-GITHUB-USERNAME/TalentBridge-AI.git


Navigate into the project directory:

bash
cd TalentBridge-AI


Install dependencies:

bash
npm install


Start the development server:

bash
npm run dev


Open the local URL displayed in your terminal, usually:


http://localhost:5173/

## Project Structure


TalentBridge-AI/
├── docs/
│   ├── feature-requirements.md
│   ├── project-blueprint.md
│   └── system-architecture.md
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── SkillVerify.jsx
│   ├── AccessPath.jsx
│   ├── NetworkConnect.jsx
│   ├── CareerAssistant.jsx
│   ├── MyProfile.jsx
│   ├── Opportunities.jsx
│   ├── Mentorship.jsx
│   ├── Settings.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md


## Current Project Status

TalentBridge AI is currently a front-end prototype.

The platform demonstrates its main user journeys and interactive features. It is intended as a foundation for further development and real-world testing.

## Important Limitations

- The current prototype does not have a production backend or online authentication.
- User information and preferences are stored locally in the browser.
- Career recommendations use rule-based matching rather than a live AI model.
- Job opportunities and mentor profiles are illustrative demonstration data, not verified live listings or real mentor accounts.
- The platform does not submit actual job applications or contact mentors.
- Evidence files are selected locally; they are not uploaded to a server.
- Notification and privacy settings are prototype preferences, not active online services.

A production version will require secure authentication, a backend database, verified opportunities, appropriate privacy protections, and real integrations.

## Future Development

- AI-powered career recommendations.
- Secure user authentication and profile management.
- Cloud database and evidence-document storage.
- Verified employment and internship opportunities.
- Real mentor connections and messaging.
- Partnerships with organizations supporting refugees and displaced communities.
- Improved accessibility and multilingual support.

## Project Mission

**Talent exists everywhere. Opportunity should too.**



**Built as an initiative to unlock displaced talent and create pathways to opportunity.**