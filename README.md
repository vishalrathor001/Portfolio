# Vishal Kumar | Full Stack Developer Portfolio

A personal developer portfolio built with React.js, Vite, and Tailwind CSS. It presents my introduction, technical skills, selected projects, education, and contact information in a responsive, interactive website.

## Live Portfolio

Live Website: https://portfolio-beryl-two-94.vercel.app/

GitHub Profile: https://github.com/vishalrathor001

LinkedIn: https://www.linkedin.com/in/vishal-rathour01/

## UI Preview

Portfolio homepage:
https://github.com/user-attachments/assets/60f70763-b108-4bd1-aae6-7a88392ecaf1

The project also includes local images and thumbnails under `src/assets/`.

## About the Project

This portfolio provides a central place to explore my development background and projects. It is built as a single-page React application with reusable components and centralized content data.

The website is designed to:
- Introduce me and provide access to my resume.
- Present technical skills by category.
- Showcase projects with descriptions, technology tags, source-code links, and live demos.
- Display academic information in a timeline.
- Allow visitors to contact me through an EmailJS-powered form.

## Features

- Responsive single-page portfolio layout.
- Navigation with smooth scrolling and a mobile menu.
- Animated developer designation using React Typing Effect.
- Interactive profile image tilt effect.
- Skills displayed in categorized cards with technology logos.
- Project cards with descriptions and technology tags.
- Project detail modal with GitHub and live application links.
- Education timeline with institution logos, dates, grades, and descriptions.
- Contact form integrated with EmailJS.
- Success and error toast notifications.
- Resume link in the introduction section.
- Gradient styling, blur effects, and hover transitions.
- Reusable React components and centralized portfolio data.

## Technology Stack

### Core

| Technology | Usage |
|---|---|
| React 18 | Component-based user interface |
| JavaScript | Application logic and data |
| HTML5 | Page structure |
| CSS3 | Styling |
| Tailwind CSS 3 | Utility-first styling |
| Vite 6 | Development server and production build |

### Libraries

| Package | Usage |
|---|---|
| @emailjs/browser | Sends contact form messages through EmailJS |
| react-icons | Icon components |
| react-parallax-tilt | Tilt interaction for profile and skill cards |
| react-toastify | Contact form notifications |
| react-typing-effect | Animated role text |
| react-router-dom | Included project dependency |

### Development Tools

- Node.js and npm
- Visual Studio Code
- Git and GitHub
- Vercel

## Portfolio Sections

### 1. About

File: `src/components/About/About.jsx`

- Introduction and developer designation.
- Profile image with a tilt interaction.
- Short professional summary.
- External resume link.

### 2. Skills

Files:
- `src/components/Skills/Skills.jsx`
- `src/constants.js`

Skills are maintained in the `SkillsInfo` array and displayed in four groups:

- Frontend: HTML, CSS, JavaScript, React JS, Redux, Tailwind CSS.
- Backend: Node JS, Express JS, MySQL, MongoDB.
- Languages: C, C++, JavaScript.
- Tools: Git, GitHub, VS Code, Postman, Compass.

### 3. Projects

Files:
- `src/components/Work/Work.jsx`
- `src/constants.js`

Project information is stored in the `projects` array. Each project includes an image, description, technology tags, GitHub URL, and live application URL. Selecting a project opens a modal with its details and links.

### 4. Education

Files:
- `src/components/Education/Education.jsx`
- `src/constants.js`

Academic details are stored in the `education` array and displayed in a timeline with institution logos, degree, dates, grades, and descriptions.

### 5. Contact

File: `src/components/Contact/Contact.jsx`

- Contact form with name, email, subject, and message fields.
- EmailJS form submission.
- Success and error notifications using React Toastify.

### 6. Navigation and Footer

Files:
- `src/components/Navbar/Navbar.jsx`
- `src/components/Footer/Footer.jsx`

The navigation provides links to the main portfolio sections, social profile links, and a responsive mobile menu. The footer provides section navigation and a LinkedIn link.

## Projects Showcase

The following projects are currently configured in the portfolio.

### 1. Mealora Food Delivery Website

A full-stack food delivery application built with the MERN stack. It includes dedicated dashboards for users, restaurant owners, and delivery partners, along with real-time order tracking, payment integration, authentication, and cart management.

Technologies: React, Node.js, Express.js, MongoDB, Socket.io, JWT Auth, REST API, Razorpay, Tailwind CSS.

GitHub: https://github.com/vishalrathor001/Mealora-Food-Delivery

Live Demo: https://mealora-food-delivery.onrender.com/

### 2. AI Video & Audio Analysis Agent

An AI-powered application for analyzing video and audio recordings. It uses speech-to-text transcription and language-model workflows to produce structured insights such as summaries, action items, key decisions, and open questions. Retrieval-Augmented Generation (RAG) supports context-aware question answering over the processed content.

Technologies: Python, Streamlit, OpenAI Whisper, LLMs, LangChain, RAG, ChromaDB, HuggingFace, FFmpeg, PyDub.

GitHub: https://github.com/vishalrathor001/video-agent

Live Demo: https://video-agent-pesvdsxen34jeyispbg6gi.streamlit.app/

### 3. QuickGPT AI ChatBot

A full-stack AI chatbot platform that provides conversational assistance and image generation. It also includes a credit-purchasing flow and a community feed for sharing and exploring generated images.

Technologies: React JS, Node.js, Express, MongoDB, HTML, CSS, JavaScript, Stripe.

GitHub: https://github.com/vishalrathor001/QuickGPT

Live Demo: https://quick-gpt-lyart-eight.vercel.app/

### 4. Weather App

A browser-based weather application that lets users search for a city and view current weather information, including temperature and weather conditions.

Technologies: HTML, CSS, JavaScript, API.

GitHub: https://github.com/vishalrathor001/Weather-App

Live Demo: https://myweatherappbx.netlify.app/

### 5. Tic-Tac-Toe Game

A two-player browser game with interactive turns and automatic win or draw detection.

Technologies: HTML, CSS, JavaScript.

GitHub: https://github.com/vishalrathor001/Tic-Tac-Toe-Game

Live Demo: https://tic-tac-toee-gam.netlify.app/

### 6. Password Generator

A browser-based utility for creating customizable passwords. It supports password length selection, character-type options, and a password-strength indication.

Technologies: HTML, CSS, JavaScript.

GitHub: https://github.com/vishalrathor001/Password-Generator-App

Live Demo: https://p-assword-generator.netlify.app/

## Project Structure

The structure below reflects the application source and configuration files. Generated build output, dependencies, and Git internals are omitted.

    vishal-portfolio/
    |-- public/
    |   `-- vite.svg
    |-- src/
    |   |-- assets/
    |   |   |-- education_logo/ (Akgec_logo.png, jilaSingh_logo.jpeg)
    |   |   |-- tech_logo/ (technology logo images)
    |   |   |-- work_logo/
    |   |   |   |-- Mealora.png
    |   |   |   |-- password-generator.png
    |   |   |   |-- QuickGPT.png
    |   |   |   |-- Tic-Tac-Toe.png
    |   |   |   |-- Video-Agent.png
    |   |   |   `-- WeatherApp.png
    |   |   `-- profile2.png
    |   |-- components/
    |   |   |-- About/About.jsx
    |   |   |-- Contact/Contact.jsx
    |   |   |-- Education/Education.jsx
    |   |   |-- Footer/Footer.jsx
    |   |   |-- Navbar/Navbar.jsx
    |   |   |-- Skills/Skills.jsx
    |   |   |-- Work/Work.jsx
    |   |   `-- BlurBlob.jsx
    |   |-- App.css
    |   |-- App.jsx
    |   |-- constants.js
    |   |-- index.css
    |   `-- main.jsx
    |-- .gitignore
    |-- eslint.config.js
    |-- index.html
    |-- package-lock.json
    |-- package.json
    |-- postcss.config.js
    |-- tailwind.config.js
    |-- vite.config.js
    `-- README.txt

## Important Files

| File or Directory | Description |
|---|---|
| `src/App.jsx` | Combines the portfolio sections into the main page |
| `src/constants.js` | Stores skills, education, and project data |
| `src/components/` | Contains the page section components |
| `src/assets/` | Contains profile, education, technology, and project images |
| `src/index.css` | Global styles and Tailwind directives |
| `src/App.css` | Application-specific styles |
| `src/main.jsx` | React application entry point |
| `package.json` | Dependencies and npm scripts |
| `vite.config.js` | Vite configuration |
| `tailwind.config.js` | Tailwind CSS configuration |
| `eslint.config.js` | ESLint configuration |

## Getting Started

### Prerequisites

Install the following before running the project:

- Node.js (LTS version recommended)
- npm
- Git (if cloning the repository)

Check the installed versions:

    node -v
    npm -v
    git --version

### Installation

1. Clone the repository:

       git clone https://github.com/vishalrathor001/vishal-portfolio.git

2. Open the project directory:

       cd vishal-portfolio

3. Install dependencies:

       npm install

4. Configure the EmailJS environment variables as described below.

5. Start the development server:

       npm run dev

6. Open the local URL shown by Vite. The default development URL is:

       http://localhost:5173/

## Environment Variables

The contact form uses EmailJS. Create a `.env` file in the project root and provide the credentials for your EmailJS service, template, and public key:

    VITE_EMAILJS_SERVICE_ID=your_service_id
    VITE_EMAILJS_TEMPLATE_ID=your_template_id
    VITE_EMAILJS_PUBLIC_KEY=your_public_key

To configure EmailJS:

1. Create or sign in to an account at https://www.emailjs.com/.
2. Configure an email service.
3. Create an email template that matches the form fields.
4. Copy the Service ID, Template ID, and Public Key.
5. Add the values to the root `.env` file.
6. Add the same variables to the hosting provider's environment settings when deploying.

Important:
- Do not commit real credentials or private environment values.
- The `.env` file is listed in `.gitignore`.
- Restart the development server after changing environment variables.
- The contact form will not send successfully until valid EmailJS credentials and a matching template are configured.

## Available Scripts

Run these commands from the project root:

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates the production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint checks |

To create and preview a production build:

    npm run build
    npm run preview

## Updating Portfolio Content

Most portfolio content is maintained in `src/constants.js`.

- Update the `SkillsInfo` array to change skill categories or displayed skills.
- Update the `education` array to change academic entries.
- Update the `projects` array to add, remove, or edit project cards.
- Keep project image imports at the top of `constants.js` in sync with image files in `src/assets/work_logo/`.

Other common updates:

| Change | File |
|---|---|
| Name, introduction, role, resume URL | `src/components/About/About.jsx` |
| Profile image | `src/assets/profile2.png` |
| Skills and project data | `src/constants.js` |
| Education information | `src/constants.js` |
| Navigation items and social links | `src/components/Navbar/Navbar.jsx` |
| Footer links and copyright text | `src/components/Footer/Footer.jsx` |
| Contact form behavior | `src/components/Contact/Contact.jsx` |
| Global appearance | `src/index.css` and `src/App.css` |
| Tailwind theme | `tailwind.config.js` |

When adding a project, provide its title, description, image, technology tags, GitHub URL, and live URL in the format expected by the `Work` component.

## Deployment

The live portfolio is hosted on Vercel.

Typical deployment steps:

1. Push the latest code to GitHub.
2. Sign in to https://vercel.com/.
3. Import the portfolio repository.
4. Select Vite as the framework preset if it is not detected automatically.
5. Use the following build settings:

   - Install Command: `npm install`
   - Build Command: `npm run build`
   - Output Directory: `dist`

6. Add the three EmailJS environment variables in the Vercel project settings.
7. Deploy the application.

After deployment, verify the live site and test the contact form.

## Connect With Me

GitHub: https://github.com/vishalrathor001

LinkedIn: https://www.linkedin.com/in/vishal-rathour01/

Portfolio: https://portfolio-beryl-two-94.vercel.app/

## Acknowledgements

- React: https://react.dev/
- Vite: https://vite.dev/
- Tailwind CSS: https://tailwindcss.com/
- EmailJS: https://www.emailjs.com/

---

Designed and developed by Vishal Kumar.