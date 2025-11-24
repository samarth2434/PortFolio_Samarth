/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Samarth Gupta",
  title: "Hi all, I'm Samarth",
  subTitle: emoji(
    "A passionate Full Stack Developer 🚀 with expertise in building modern web applications using React.js, Node.js, Next.js, MongoDB, PostgreSQL and other cutting-edge technologies. Experienced in developing real-time communication platforms, AI-powered applications, and scalable backend systems."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1Rx2Ah1a11a61x6vbffYKFSwQK2g0cKAe/view?usp=sharing", // Add your resume link here
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/samarthgupta2004",
  linkedin: "https://www.linkedin.com/in/samarth-gupta-profile/",
  gmail: "gsamarth2004@gmail.com",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "FULL STACK DEVELOPER WITH EXPERTISE IN MODERN WEB TECHNOLOGIES",
  skills: [
    emoji(
      "⚡ Build responsive and interactive web applications using React.js, Next.js, and modern frontend frameworks"
    ),
    emoji("⚡ Develop scalable backend systems with Node.js, Express.js, and RESTful APIs"),
    emoji(
      "⚡ Work with databases like MongoDB, PostgreSQL, and implement real-time features using Socket.io and WebRTC"
    ),
    emoji(
      "⚡ Deploy and manage applications using Docker, AWS, and integrate third-party services"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "TypeScript",
      fontAwesomeClassname: "fab fa-js-square"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "C++",
      fontAwesomeClassname: "fab fa-cuttlefish"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "mongodb",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "postgresql",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "aws",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "github",
      fontAwesomeClassname: "fab fa-github"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "VIT Bhopal University, Bhopal",
      logo: require("./assets/images/stanfordLogo.png"),
      subHeader: "B.Tech in Computer Science & Engineering",
      duration: "2022 - 2026",
      desc: "CGPA: 8.70/10",
      descBullets: [
        "Focused on Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, Database Management Systems, and Computer Networks",
        "Active participant in hackathons and competitive programming competitions"
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "70%"
    },
    {
      Stack: "Programming",
      progressPercentage: "60%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "RideTogether",
      company: "Carpooling Website",
      companylogo: require("./assets/images/airbnbLogo.png"),
      date: "Jun - Jul 2024",
      desc: "Developed a ride-sharing platform connecting drivers and passengers with optimized route matching algorithms using React.js, Python, Tailwind CSS, Node.js, and MongoDB.",
      descBullets: [
        "Built responsive UI with Tailwind CSS and Google Maps API for real-time ride tracking and location-based driver-passenger matching",
        "Implemented MongoDB with secure user authentication, dynamic ride data storage, and RESTful APIs for seamless booking workflows",
        "Deployed scalable application with JWT authentication, payment gateway integration, and mobile-responsive design for enhanced user experience"
      ]
    },
    {
      role: "Streamify",
      company: "Real-Time Communication Platform",
      companylogo: require("./assets/images/streamifyLogo.svg"),
      date: "Feb - May 2025",
      desc: "Developed a real-time chat and video communication application with a responsive and modern UI using React.js and Tailwind CSS.",
      descBullets: [
        "Designed and implemented secure backend services with Node.js, leveraging RESTful APIs for efficient data exchange and scalable architecture",
        "Integrated MongoDB as the database to manage user authentication, chat history, and media data",
        "Utilized Socket.io API to enable seamless real-time messaging and video streaming features",
        "Optimized overall application performance and user experience by applying state management techniques and reusable UI components"
      ]
    },
    {
      role: "DentWise",
      company: "AI-Powered Voice Assistant",
      companylogo: require("./assets/images/googleAssistantLogo.webp"),
      date: "Jul - Aug 2025",
      desc: "Developed an AI-powered voice assistant platform for dental clinics using Next.js and Vapi, enabling patients to book appointments and receive voice-based dental guidance.",
      descBullets: [
        "Integrated Clerk authentication with secure, role-based access control for patients and dentists, ensuring protected user onboarding and session management",
        "Designed and deployed a scalable PostgreSQL database using Prisma ORM and Neon, enabling efficient serverless operation, low-latency queries, and reliable data synchronization",
        "Enhanced overall performance and user experience by leveraging TanStack Query for intelligent caching, background data refetching, and smooth, reactive UI interactions"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Extracurricular Activities",
  subtitle: "LEADERSHIP, COMPETITIONS, AND COMMUNITY INVOLVEMENT",
  projects: [
    {
      image: require("./assets/images/pwaLogo.webp"),
      projectName: "Event Management Lead",
      projectDesc: "Led the core organizing team for major campus events and contributed significantly to the successful execution of the annual college fest",
      footerLink: []
    },
    {
      image: require("./assets/images/codeInLogo.webp"),
      projectName: "Hackathons",
      projectDesc: "Participated in multiple national-level hackathons on Unstop, including Grab Hack, TVS Credit Epic 7.0, and Adobe India Hackathon, developing innovative project prototypes under time constraints",
      footerLink: []
    },
    {
      image: require("./assets/images/googleAssistantLogo.webp"),
      projectName: "Athletics",
      projectDesc: "Represented college in U-14 & U-16 zonal-level cricket tournaments, demonstrating teamwork and competitive spirit",
      footerLink: []
    },
    {
      image: require("./assets/images/nextuLogo.webp"),
      projectName: "Web Development Event",
      projectDesc: "Competed in 'Design Dazzle,' a three-day online event focused on frontend web development and design practices",
      footerLink: []
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Certifications, Achievements, and Recognition that showcase my skills and dedication!",

  achievementsCards: [
    {
      title: "Full Stack Developer (MERN)",
      subtitle: "SmartBridge Certificate - Apr 2025",
      image: require("./assets/images/pwaLogo.webp"),
      imageAlt: "MERN Stack Logo",
      footerLink: [
        {name: "Certificate", url: ""}
      ]
    },
    {
      title: "GenAI Certification",
      subtitle: "ORACLE Certificate - Apr 2025",
      image: require("./assets/images/googleAssistantLogo.webp"),
      imageAlt: "Oracle Logo",
      footerLink: [
        {name: "Certificate", url: ""}
      ]
    },
    {
      title: "Cloud Computing",
      subtitle: "NPTEL, IIT Kharagpur Certificate - Apr 2024",
      image: require("./assets/images/codeInLogo.webp"),
      imageAlt: "Cloud Computing Logo",
      footerLink: [
        {name: "Certificate", url: ""}
      ]
    },
    {
      title: "Competitive Programming",
      subtitle: "Solved 300+ DSA problems on LeetCode & GeeksforGeeks with an overall acceptance rate of 80%",
      image: require("./assets/images/pwaLogo.webp"),
      imageAlt: "Competitive Programming",
      footerLink: [
        {name: "LeetCode Profile", url: ""},
        {name: "GeeksforGeeks Profile", url: ""}
      ]
    },
    {
      title: "Abacus Excellence",
      subtitle: "Completed 8 Level in Abacus (UCMAS) and secured 5th position in the national-level final examination held in Chennai",
      image: require("./assets/images/googleAssistantLogo.webp"),
      imageAlt: "Abacus Achievement",
      footerLink: []
    },
    {
      title: "Skating Award",
      subtitle: "Won a gold medal in a skating tournament at the age of 5",
      image: require("./assets/images/codeInLogo.webp"),
      imageAlt: "Skating Award",
      footerLink: []
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+91 9098860093",
  email_address: "gsamarth2004@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
