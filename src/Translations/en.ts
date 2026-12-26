const en = {
  navbar: {
    home: "HOME",
    about: "ABOUT ME",
    skills: "SKILLS",
    experience: "EXPERIENCE",
    projects: "PROJECTS",
    contact: "CONTACT",
  },

  home: {
    greet: "WELCOME, USER",
    intro: "Hi, I'm",
    fullName: "INBISAT NAVEED",
    profession: "Role: Full-Stack Developer",
    description:
      "Full-Stack Developer focused on building scalable web applications with clean, maintainable code and modern technologies. I build intuitive, user-focused solutions with a focus on performance and usability.",
    phrases: [
      "love building web applications.",
      "enjoy learning new technologies.",
      "like turning ideas into functional applications.",
      "turn problems into solutions.",
    ],
  },

  about: {
    about: "ABOUT ME & MY JOURNEY ",
    knowMe: "KNOW\nME BETTER",
    profile: "PROFILE",
    description:
      "Full-Stack Developer with experience designing and building modern, intuitive, and scalable web applications. I’m passionate about creating digital solutions focused on user experience with a solid, efficient, and maintainable architecture.\n I’m very keen about continuous learning and exploring new technologies to expand my tech stack. Fun fact about me: when it comes to solving bugs, that’s where my programmer spirit truly comes alive. For some devs, debugging is a nightmare (no doubt! it still is), but I enjoy the challenge of digging into the code, figuring out what went wrong, and coming up with an efficient solution",
    education: "EDUCATION",
    timeline: [
      {
        date: "2021-2023",
        title: "Microinformatics Systems and Network (SMIX)",
        school: "Institut Puig Castellar, Barcelona",
        tags: ["Hardware", "Infraestructura IT", "Systems", "Networking"],
      },
      {
        date: "2023-2025",
        title: "Multiplatform Application Development (DAM)",
        school: "Institut Pedralbes, Barcelona",
        tags: ["Software Development", "Full-Stack Developemnt"],
      },
      {
        date: "2025-2026",
        title: "Bootcamp Full-Stack Developer PHP",
        school: "IT Academy, Barcelona",
        tags: ["PHP", "Laravel", "React", "SQL"],
      },
    ],
    language: "LANGUAGES",
    languages: [
      { name: "Spanish", level: "FLUENT", score: 5 },
      { name: "English", level: "FLUENT/NATIVE", score: 5 },
      { name: "Catalan", level: "INTERMEDIATE", score: 3 },
    ],
  },
  skills: {
    skill: "SKILLS",
    label: "MY TECH\nSTACK",
    languages: "LANGUAGES",
    database: "DATABASES",
    tools: "TOOLS",
    description: "Tools that shape my ideas",
  },
  experience: {
    text: "EXPERIENCE",
    label: "MY EXPERIENCE",
    experiences: [
      {
        date: "Apr 2026 - Jun 2026",
        role: "Full-Stack PHP Developer",
        place: "IT Academy, Barcelona",
        description:
          "Collaborated with backend and frontend teams to develop and maintain an existing website, using Figma mockups as design references. I work with Scrum in sprints, participating in task planning, daily stand-ups, sprint reviews, and bug fixing.",
        tags: [
          "PHP",
          "JavaScript",
          "TypeScript",
          "Scrum",
          "React.js",
          "Testing",
        ],
      },
      {
        date: "Feb 2025 - Jun 2025",
        role: "Frontend Developer Intern",
        place: "Myllox, Barcelona",
        description:
          "Developed responsive web interfaces based on provided mockup using HTML, CSS, JavaScript, and Bootstrap. Worked in an Agile environment using the Kanban methodology to organize tasks and track progress.",
        tags: ["HTML", "CSS", "JavaScript", "Bootstrap", "Kanban", "Frontend"],
      },
      {
        date: "Feb 2025 - May 2025",
        role: "Full Stack Developer",
        place: "Academic project",
        description:
          "Developed a full-stack educational platform using React and Node.js, integrating AI-powered programming assistance and automated quiz generation. Designed REST APIs and implemented CI/CD pipelines with GitHub Actions, using Docker to containerize application services.",
        tags: [
          "React",
          "Node.js",
          "JavaScript",
          "MySQL",
          "MongoDB",
          "Docker",
          "CI/CD",
        ],
      },
    ],
  },
  projects: {
    text: "PROJECTS",
    title: "MY PROJECTS",
    label:
      "A selection of projects where I combine creativity, logic, and user experience.",
    projects: [
      {
        id: "last-invitation",
        name: "The Last Invitation",
        descriptionLabel: "PROJECT DESCRIPTION",
        label: "3D Game · Hackathon Project",
        github: "https://github.com/Inbi-Nav/the-last-invitation",
        demo: "https://inbi-nav.github.io/the-last-invitation/",
        description:
          "Built an interactive 3D escape room game for the Kiroween Challenge using React, TypeScript, Three.js, and React Three Fiber. Implemented first-person navigation, collision detection, character and object interactions, game state management using React Context, and an inventory system. Designed and integrated 3D models, environments, animations, lighting, and audiovisual effects across three levels with different gameplay mechanics. Structured the codebase using a modular, component-based architecture and configured a CI/CD pipeline with GitHub Actions for automated builds and deployment.",
        tags: [
          "React",
          "TypeScript",
          "Three.js",
          "React Three Fiber",
          "Drei",
          "Vite",
          "Blender",
          "Kiro",
          "GitHub Actions",
        ],
      },
      {
        id: "breathe",
        name: "Breath with me",
        descriptionLabel: "PROJECT DESCRIPTION",
        label: "Wellness Application",
        github: "https://github.com/Inbi-Nav/breathe-with-me",
        description:
          "Built a desktop wellness app focused on breathing awareness, using the Presage SmartSpectra SDK to follow breathing and heart rate through the webcam. It shows breathing live on screen and gives a simple summary after each session. An integrated AI companion explains the results and turns them into easy daily tips.",
        tags: [
          "React",
          "JavaScript",
          "Electron",
          "Vite",
          "SmartSpectra SDK",
          "Ollama",
          "ElevenLabs",
        ],
      },

      {
        id: "midori",
        name: "Midori",
        descriptionLabel: "PROJECT DESCRIPTION",
        label: "E-commerce platform",
        github: "https://github.com/Inbi-Nav/Midori-Front",
        description:
          "Midori is an E-commerce platform that features user authentication, product catalog browsing, simulated payments, and order tracking. It incorporates role-based access control and an admin panel for order management, following the MVC architecture and relational database design principles.",
        tags: [
          "PHP",
          "Laravel",
          "MySQL",
          "Blade",
          "Tailwind CSS",
          "Livewire",
          "Docker",
          "Git",
        ],
      },
      {
        id: "mindcode",
        name: "MINDCODE",
        label: "Academic Group Project",
        github:
          "https://github.com/inspedralbes/prj-final-front-back-G5-mindcode",
        descriptionLabel: "PROJECT DESCRIPTION",
        description:
          "Mindcode is a full-stack educational platform that provides AI-powered programming assistance to students through contextualized responses and automated quizzes based on their previous interactions. Implemented RESTful APIs, user and class management, and role-based access control. Used Docker for containerization and GitHub Actions to automate CI/CD and production deployments.",
        tags: [
          "React",
          "JavaScript",
          "Node.js",
          "MySQL",
          "MongoDB",
          "Docker",
          "Git",
        ],
      },
      {
        id: "etl",
        name: "ETL project",
        github: "https://github.com/Inbi-Nav/ETL-Project",
        descriptionLabel: "PROJECT DESCRIPTION",
        description:
          "Developed an automated ETL pipeline to generate synthetic employee data, upload CSV files to cloud storage, and orchestrate daily data extraction, transformation, and loading workflows.",
        tags: [
          "Python",
          "Faker",
          "Google Composer Platform",
          "Cloud Storage",
          "Cloud Composer",
          "Airflow",
          "Cloud Data Fusion",
        ],
      },
    ],
  },
  contact: {
    title: "LET'S \n CONNECT",
    lable:
      "I'm currently open to new professional opportunities. If you have a proposal, an interesting project, or simply want to connect.\n— Feel free to reach out",
    emailTitle: "Send me an email",
    emailLabel: "Email is the easiest way to get in touch with me.",
  },
};
export default en;
