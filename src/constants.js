// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import reduxLogo from './assets/tech_logo/redux.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';



// Education Section Logo's
import AKGEC from './assets/education_logo/Akgec_logo.png';
import JilaSingh from './assets/education_logo/jilaSingh_logo.jpeg';


// Project Section Logo's
import Mealora from './assets/work_logo/Mealora.png';
import QuickGPT from './assets/work_logo/QuickGPT.png';
import WeatherApp from './assets/work_logo/WeatherApp.png';
import TicTacToe from './assets/work_logo/Tic-Tac-Toe.png';
import password from './assets/work_logo/password-generator.png';
import VideoAgent from './assets/work_logo/Video-Agent.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },

    ],
  },
];



export const education = [
  {
    id: 0,
    img: AKGEC,
    school: "Ajay Kumar garg Engineering College, Ghaziabad",
    date: "Nov 2022 - present",
    grade: "7+ CGPA",
    desc: "I am pursuing my Bachelor's degree (B.Tech) in Computer Science from Ajay Kumar garg Engineering College(AkGEC), Ghaziabad. During my time at AKGEC, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at AKGEC has been instrumental in shaping my technical abilities and professional growth.",
    degree: "Bachelor of Technology - Btech",
  },

  {
    id: 1,
    img: JilaSingh,
    school: "Jila Singh Inter College,Tirpari,Nakur,Saharanpur",
    date: "Apr 2020 - july 2021",
    grade: "62.4%",
    desc: "I completed my class 12 education from Jila Singh Inter College,Tirpari, under the UPMSP board, where I studied Physics, Chemistry, and Mathematics (PCM).",
    degree: "UPMSP(XII) - PCM ",
  },
  {
    id: 2,
    img: JilaSingh,
    school: "Jila Singh Public High School,Tirpari,Nakur Saharanpur",
    date: "Apr 2018 - Apr 2019",
    grade: "83.6%",
    desc: "I completed my class 10 education from Jila Singh Public High School,Tirpari, under the UPMSP board, where I studied Science .",
    degree: "UPMSP(X), Science ",
  },
];

export const projects = [
  {
    id: 0,
    title: "Mealora Food delivery Website",
    description:
      "A modern full-stack food delivery application built with the MERN stack, featuring dedicated dashboards for users, restaurant owners, and delivery partners. Mealora includes real-time order tracking, secure payment gateway integration, user authentication, and dynamic cart management. Designed with a responsive UI and optimized performance, it delivers a seamless and scalable end-to-end food ordering experience.",
    image: Mealora,
    tags: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.io",
      "JWT Auth",
      "REST API",
      "Razorpay",
      "Tailwind CSS"
    ],
    github: "https://github.com/vishalrathor001/Mealora-Food-Delivery",
    webapp: "https://mealora-food-delivery.onrender.com/",
  },

  {
    id: 1,
    title: "AI Video & Audio Analysis Agent",
    description:
      "An AI-powered video and audio analysis application that transforms recordings into meaningful, structured insights. It uses OpenAI Whisper for speech-to-text transcription, LLMs for generating summaries, action items, key decisions, and open questions, along with Retrieval-Augmented Generation (RAG) for context-aware question answering. Built with Python and Streamlit, it integrates LangChain, ChromaDB, and HuggingFace embeddings to provide an intelligent way to analyze and interact with audio and video recordings.",
    image: VideoAgent,
    tags: [
      "Python",
      "Streamlit",
      "OpenAI Whisper",
      "LLMs",
      "LangChain",
      "RAG",
      "ChromaDB",
      "HuggingFace",
      "FFmpeg",
      "PyDub"
    ],
    github: "https://github.com/vishalrathor001/video-agent",
    webapp: "https://video-agent-pesvdsxen34jeyispbg6gi.streamlit.app/",
  },

  {
    id: 2,
    title: "QuickGPT AI ChatBot",
    description:
      "A full-stack AI chatbot platform offering real-time conversational assistance with integrated image generation capabilities. It includes a secure payment gateway for purchasing credits and a community feed where users can share and explore generated images, delivering an interactive and engaging user experience.",
    image: QuickGPT,
    tags: ["React JS", "Node.js", "MongoDB", "Express", "HTML", "CSS", "JavaScript", "Stripe"],
    github: "https://github.com/vishalrathor001/QuickGPT",
    webapp: "https://quick-gpt-lyart-eight.vercel.app/",
  },
  {
    id: 3,
    title: "Weather App",
    description:
      "A web-based weather application built using HTML, CSS, and JavaScript that provides live weather updates and allows users to search for any city. With a clean interface and smooth functionality, it offers quick access to real-time temperature, weather conditions, and location-based insights.",
    image: WeatherApp,
    tags: ["API", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/vishalrathor001/Weather-App",
    webapp: "https://myweatherappbx.netlify.app/",
  },
  {
    id: 4,
    title: "Tic-Tac-Toe-Game",
    description:
      "A web-based Tic-Tac-Toe game built using HTML, CSS, and JavaScript that allows two players to play interactively in the browser. With a simple and clean interface, it provides smooth gameplay, real-time turn updates, and automatic win or draw detection, offering an engaging and responsive gaming experience.",
    image: TicTacToe,
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/vishalrathor001/Tic-Tac-Toe-Game",
    webapp: "https://tic-tac-toee-gam.netlify.app/",
  },
  {
    id: 5,
    title: "Password Generator",
    description:
      "A web-based password generator built using HTML, CSS, and JavaScript that allows users to create secure and customizable passwords instantly. With a modern and interactive interface, it lets users adjust password length, include uppercase and lowercase letters, numbers, and symbols, and provides real-time strength indication for enhanced security and usability.",
    image: password,
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/vishalrathor001/Password-Generator-App",
    webapp: "https://p-assword-generator.netlify.app/",
  }

];  