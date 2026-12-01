const lessons = [
  {
    id: 1,
    date: "January 4, 2019",
    title: "How I Successfully Installed Windows 7 On My Lenovo Laptop",
    description:
      "Creating a bootable pendrive using Rufus to overcome installation challenges and boot smoothly without errors.",
    innerHead: "Bored with windows 7",
    readTime: "3 min read",
    content: [
      {
        type: "text",
        title: "The Motivation to Upgrade",
        value:
          "It has been so long using Windows 7, and I finally decided to try installing Windows 10 on my Lenovo G560 laptop. This was my first time exploring something entirely different and unique with operating systems.",
      },
      {
        type: "image",
        url: "/images/windows10-setup-1.jpg",
        alt: "Lenovo G560 Windows 10 setup progress",
      },
      {
        type: "text",
        title: "Research and Preparation",
        value:
          "I spent hours browsing online tech forums and YouTube tutorials to make sure I understood every single step before touching the partitions.",
      },
      {
        type: "list",
        title: "The steps I followed:",
        items: [
          "Downloaded the official Windows 10 ISO file",
          "Acquired a new 8GB SanDisk Pendrive for the installer",
          "Used Rufus to create the bootable Pendrive successfully",
          "Checked Disk Type via Disk Management -> Right-click Disk 0 -> Volumes Tab -> Partition Style (MBR)",
          "Configured Rufus specifically targeting the MBR partition scheme",
          "Turned off my laptop completely after finishing the bootable USB creation",
          "Powered on the system, pressed F12, and selected my Pendrive from the boot menu",
          "Navigated through all setup wizard prompts to install it onto my disk",
          "Wiped the entire previous disk data to perform a clean installation",
          "Felt an incredible rush of excitement when everything booted up without a hitch.",
        ],
      },
      {
        type: "image",
        url: "/images/windows10-completed.jpg",
        alt: "Windows 10 running on Lenovo G560",
      },
      {
        type: "text",
        title: "Final Result",
        value:
          "Now my trusty laptop is completely booted up with Windows 10 running smoothly and with ZERO errors.",
      },
    ],
  },
  {
    id: 2,
    date: "May 5, 2022",
    title: "Decoded A Clever Way To Get Windows 11 Running Seamlessly",
    description:
      "Bypassing strict hardware requirement checks like TPM and Secure Boot using Registry Editor tweaks successfully.",
    innerHead: "Bypassing hardware restrictions for Windows 11",
    readTime: "3 min read",
    content: [
      {
        type: "text",
        title: "Facing Hardware Limitations",
        value:
          "Seeing everyone else experience Windows 11 with its modern look, smooth animations, and redesigned workspace made me want it too. However, community forums pointed out strict hardware checks that my older device technically failed.",
      },
      {
        type: "list",
        title: "System checklist checked during installation:",
        items: [
          "TPM (Trusted Platform Module) version requirement",
          "Secure Boot capability",
          "RAM capacity limits",
          "Storage requirements",
          "Supported CPU generation list",
        ],
      },
      {
        type: "image",
        url: "/images/windows11-bypass.jpg",
        alt: "Windows 11 unsupported device installation guide",
      },
      {
        type: "text",
        title: "Applying Registry Tweaks",
        value:
          "To bypass these restrictive checks during setup, I learned how to modify the Registry Editor to inject specific override parameters.",
      },
      {
        type: "list",
        title: "Registry Editor Tweaks:",
        items: [
          'Under [HKEY_LOCAL_MACHINE\\SYSTEM\\Setup\\MoSetup] -> "AllowUpgradesWithUnsupportedTPMOrCPU"=dword:00000001',
          'Under [HKEY_LOCAL_MACHINE\\SYSTEM\\Setup\\LabConfig] -> "BypassTPMCheck"=dword:00000001',
          'Under [HKEY_LOCAL_MACHINE\\SYSTEM\\Setup\\LabConfig] -> "BypassSecureBootCheck"=dword:00000001',
          'Under [HKEY_LOCAL_MACHINE\\SYSTEM\\Setup\\LabConfig] -> "BypassRAMCheck"=dword:00000001',
          'Under [HKEY_LOCAL_MACHINE\\SYSTEM\\Setup\\LabConfig] -> "BypassStorageCheck"=dword:00000001',
          'Under [HKEY_LOCAL_MACHINE\\SYSTEM\\Setup\\LabConfig] -> "BypassCPUCheck"=dword:00000001',
        ],
      },
    ],
  },
  {
    id: 3,
    date: "January 5, 2024",
    title: "Mastering HTML Fundamentals To Build Structured Modern Web Pages",
    description:
      "Understanding semantic structures, essential web tags, and core document architecture for crafting clean frontend interfaces.",
    innerHead: "Starting web development",
    readTime: "1 min read",
    content: [
      {
        type: "text",
        title: "Understanding Document Structure",
        value:
          "Diving into web development started with HTML. I learned how semantic tags, document structures, forms, and multimedia elements combine to construct the backbone of any webpage on the internet.",
      },
      {
        type: "image",
        url: "/images/learning.jpg",
        alt: "HTML learning screenshot placeholder",
      },
    ],
  },
  {
    id: 4,
    date: "February 19, 2024",
    title: "Styling Interfaces With CSS Layout Design And Visual Properties",
    description:
      "Exploring core styling principles, Flexbox grids, responsive designs, and modern UI practices for dynamic web apps.",
    innerHead: "Making things look good",
    readTime: "1 min read",
    content: [
      {
        type: "text",
        title: "Bringing Pages to Life",
        value:
          "Once the structure was ready, CSS brought everything to life. I explored styling rules, color theory, box models, Flexbox, CSS Grid, and responsive media queries to make websites look stunning on any screen size.",
      },
      {
        type: "image",
        url: "/images/styling.jpg",
        alt: "CSS learning screenshot placeholder",
      },
    ],
  },
  {
    id: 5,
    date: "March 20, 2024",
    title: "Building Interactive Logic And DOM Manipulation Using JavaScript",
    description:
      "Mastering DOM manipulation, handling asynchronous events, and building dynamic interactive features for responsive modern web applications.",
    innerHead: "Mastering JS basics",
    readTime: "1 min read",
    content: [
      {
        type: "text",
        title: "Adding Dynamic Behavior",
        value:
          "JavaScript added brains to my static web pages. I practiced writing functions, manipulating the DOM, listening to user events, handling asynchronous callbacks, and building dynamic interface components from scratch.",
      },
      {
        type: "image",
        url: "/images/javascript-logic.jpg",
        alt: "JavaScript learning screenshot placeholder",
      },
    ],
  },
  {
    id: 6,
    date: "January 1, 2025",
    title:
      "Grasping Basic Java Syntax , data types , operators and String Concepts",
    description:
      "Understanding fundamental programming constructs , Memeory allocation , String literals , String manupulation, and Java operators , naming conventions in java.",
    innerHead: "Basic programming concepts in Java",
    readTime: "1 min read",
    content: [
      {
        type: "text",
        title: "Stepping Into Backend Development",
        value:
          "I spent two dedicated months mastering Java syntax, object-oriented paradigms like inheritance and polymorphism, memory management.",
      },
      {
        type: "image",
        url: "/images/java-basics.jpg",
        alt: "Java learning screenshot placeholder",
      },
    ],
  },
  {
    id: 7,
    date: "March 2, 2025",
    title: "Exploring Advanced Core Java Collections",
    description:
      "Deep diving into advanced Java collections, and error handling methods .",
    innerHead: "Deep dive into Core Java",
    readTime: "1 min read",
    content: [
      {
        type: "text",
        title: "Deeper Into Java Ecosystem",
        value:
          "I expanded my Java expertise by diving deep into advanced topics including the Collections Framework, Exception Handling methods .",
      },
      {
        type: "image",
        url: "/images/core-java.jpg",
        alt: "Core Java screenshot placeholder 1",
      },
      {
        type: "image",
        url: "/images/core-java-2.jpg",
        alt: "Core Java screenshot placeholder 2",
      },
    ],
  },

  {
    id: 8,
    date: "May 9, 2025",
    title: "Developing Full Stack MERN Applications From Scratch Independently",
    description:
      "Connecting MongoDB databases, Express backend APIs, React frontend views, and Node server logic for complete web development.",
    innerHead: "Building full-stack applications",
    readTime: "1 min read",
    content: [
      {
        type: "text",
        title: "Connecting Frontend and Backend",
        value:
          "I spent the remainder of the year connecting frontend and backend workflows together. By mastering MongoDB, Express.js, React, and Node.js, I became capable of designing and deploying full-stack web applications completely independently.",
      },
      {
        type: "image",
        url: "/images/mern-stack.jpg",
        alt: "MERN stack project screenshot placeholder",
      },
    ],
  },
  {
    id: 9,
    date: "September 8, 2026",
    title: "Interfacing With Google Drive API For Programmatic Cloud Storage",
    description:
      "Integrating cloud storage API calls to upload, retrieve, organize, and manage user file systems inside backend web services.",
    innerHead: "Interfacing with Google APIs",
    readTime: "1 min read",
    content: [
      {
        type: "text",
        title: "Cloud Storage Integration",
        value:
          "I integrated cloud services into my applications by working directly with the Google Drive API. This enabled my backend systems to upload, manage, search, and share files programmatically within user storage spaces.",
      },
      {
        type: "image",
        url: "/images/google-drive-api.jpg",
        alt: "Google Drive API screenshot placeholder",
      },
    ],
  },
  {
    id: 10,
    date: "August 4, 2026",
    title: "Integrating OAuth 2.0 For Smooth Third Party Social Logins",
    description:
      "Connecting secure social login flows with Google and GitHub using token delegation and standard OAuth protocol standards.",
    innerHead: "Token-based delegation and OAuth workflows",
    readTime: "1 min read",
    content: [
      {
        type: "text",
        title: "Streamlining Third-Party Access",
        value:
          "Moving beyond standard passwords, I integrated third-party login providers like Google and GitHub. Understanding token-based delegation and OAuth 2.0 grant flows allowed me to handle secure social logins effortlessly.",
      },
      {
        type: "image",
        url: "/images/oauth-login.jpg",
        alt: "OAuth screenshot placeholder",
      },
    ],
  },
  {
    id: 11,
    date: "June 30, 2026",
    title: "Implementing Secure User Authentication And JWT Token Workflows",
    description:
      "Implementing user login security, password hashing with bcrypt, session validation mechanisms, and JSON Web Token authorization strategies.",
    innerHead: "Auth mechanisms and security",
    readTime: "1 min read",
    content: [
      {
        type: "text",
        title: "Prioritizing App Security",
        value:
          "Security became a top priority as I studied standard authentication workflows. I learned how password hashing with bcrypt, session cookies, and JSON Web Tokens (JWT) protect user data and secure backend routes.",
      },
      {
        type: "image",
        url: "/images/auth-jwt.jpg",
        alt: "Authentication screenshot placeholder",
      },
    ],
  },
];

export default lessons;
