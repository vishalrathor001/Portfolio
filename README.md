VISHAL KUMAR | DEVELOPER PORTFOLIO
=================================

A responsive personal portfolio website built to present my profile,
technical skills, education, selected work, and contact information.

LIVE PORTFOLIO
--------------
https://portfolio-beryl-two-94.vercel.app/

GITHUB
------
https://github.com/vishalrathor001

LINKEDIN
--------
https://www.linkedin.com/in/vishal-rathour01/

PORTFOLIO UI PREVIEW
--------------------
Embed this screenshot in GitHub by saving this content as README.md:

![Portfolio Homepage](https://github.com/user-attachments/assets/60f70763-b108-4bd1-aae6-7a88392ecaf1)

OVERVIEW
--------
A central place to explore my development background, skills,
education, and contact information.

KEY FEATURES
------------
- Responsive design for desktop, tablet, and mobile screens.
- Navigation links to the main portfolio sections.
- Introduction section with profile information and resume link.
- Technical skills displayed with technology logos.
- Education details presented in a timeline layout.
- Contact form integrated with EmailJS.
- Toast notifications for contact form feedback.
- Reusable React components.
- Smooth visual effects and interactive UI elements.

TECHNOLOGY STACK
----------------
Frontend:
- React
- JavaScript
- HTML5
- CSS3
- Tailwind CSS

Build and development:
- Vite
- Node.js
- npm

Libraries:
- EmailJS
- React Icons
- React Parallax Tilt
- React Toastify
- React Typing Effect
- React Router DOM

Tools and platforms:
- Git
- GitHub
- Visual Studio Code
- Vercel

PORTFOLIO SECTIONS
------------------
1. About - Introduction, profile information, and resume access.
2. Skills - Technologies and tools grouped by category.
3. Education - Academic background in a timeline format.
4. Contact - Contact form for sending messages.
5. Navigation and Footer - Section and social profile links.

PROJECT STRUCTURE
-----------------
vishal-portfolio/
|
|-- public/
|
|-- src/
|   |
|   |-- assets/
|   |   |-- education_logo/
|   |   |-- tech_logo/
|   |   |-- work_logo/
|   |   `-- profile2.png
|   |
|   |-- components/
|   |   |-- About/
|   |   |-- Contact/
|   |   |-- Education/
|   |   |-- Footer/
|   |   |-- Navbar/
|   |   |-- Skills/
|   |   |-- Work/
|   |   `-- BlurBlob.jsx
|   |
|   |-- App.css
|   |-- App.jsx
|   |-- constants.js
|   |-- index.css
|   `-- main.jsx
|
|-- .gitignore
|-- eslint.config.js
|-- index.html
|-- package.json
|-- package-lock.json
|-- postcss.config.js
|-- tailwind.config.js
|-- vite.config.js
`-- README.txt

GETTING STARTED
---------------
Prerequisites: Node.js (LTS recommended), npm, and Git.

1. Clone the repository:

   git clone https://github.com/vishalrathor001/vishal-portfolio.git

2. Move into the project directory:

   cd vishal-portfolio

3. Install dependencies:

   npm install

4. Configure the EmailJS environment variables.

5. Start the local development server:

   npm run dev

6. Open the local URL printed by Vite. The default is:

   http://localhost:5173/

EMAILJS CONFIGURATION
---------------------
The contact form uses EmailJS. Create a `.env` file in the project root
and add your own EmailJS service ID, template ID, and public key:

VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key

Create these values at https://www.emailjs.com/.
Do not commit credentials; keep `.env` out of version control.
Add the same variables to your deployment platform.

AVAILABLE COMMANDS
------------------
npm run dev      Start the development server.
npm run build    Generate the production build in dist/.
npm run preview  Preview the production build locally.
npm run lint     Run ESLint checks.

CUSTOMIZATION
-------------
- Update skills and education content in src/constants.js.
- Update introduction content in the About component.
- Update navigation and social links in the Navbar component.
- Update contact form behavior in the Contact component.
- Replace images in src/assets/ and update their imports.
- Adjust global styles in src/index.css and src/App.css.

DEPLOYMENT
----------
This portfolio is deployed using Vercel.

To deploy: push the repository to GitHub, import it into Vercel,
select the Vite preset, set build command to `npm run build` and
output directory to `dist`, add EmailJS variables, then deploy and
test the website and contact form.

USEFUL LINKS
------------
React: https://react.dev/
Vite: https://vite.dev/
Tailwind CSS: https://tailwindcss.com/
EmailJS: https://www.emailjs.com/
Vercel: https://vercel.com/

-----------------------------------------
Designed and developed by Vishal Kumar.