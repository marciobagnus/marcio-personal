import type { Dictionary } from "./types";

export const en: Dictionary = {
  language: {
    label: "Language",
    announcement: "Language: English.",
  },
  navigation: {
    home: "Marcio Bagnus · Home",
    main: "Main navigation",
    open: "Menu +",
    close: "Close −",
    about: "About me",
    projects: "Projects",
    journey: "Experience",
    personal: "Beyond work",
    contact: "Contact",
    skip: "Skip to content",
    expertise: "Expertise",
    education: "Education",
  },
  home: {
    hero: {
      eyebrow: "INFORMATION SYSTEMS ENGINEER · SOFTWARE ENGINEER",
      title: ["Software that connects"],
      emphasis: ["the digital world", "with the real world."],
      professionalSummary:
        "Software Engineering · Industrial Software · Applied AI",
      intro:
        "8+ years in software engineering, systems integration and enterprise applications. A strong backend foundation, with a growing focus on industry, automation and applied artificial intelligence.",
      projects: "Explore projects",
      about: "Explore my experience",
      visualHeading: "HOW I SEE THE WORLD",
      technology: "TECHNOLOGY",
      people: "PEOPLE",
      purpose: "PURPOSE",
      caption: "Where these worlds meet",
      captionStrong: "is where I want to be.",
      mind: "AN ENGINEER’S MIND.",
      perspective: "A HUMAN PERSPECTIVE. ↗",
      motto: "Engineering with heart.",
      explore: "KEEP EXPLORING",
      coordinates: "31°25′ S · 64°11′ W",
      experience: "MY PATH HAS TAKEN ME THROUGH",
      technologies: [
        "C# / .NET",
        "Java / Spring Boot",
        "Software Architecture",
      ],
      mobility: "Italian citizenship · Open to relocation within Europe",
      contact: "Contact",
    },
    about: {
      eyebrow: "01 / ABOUT ME",
      note: ["Engineering is my foundation.", "Curiosity is my compass."],
      title: "Software engineering",
      emphasis: "with an industrial perspective.",
      paragraphs: [
        "I’m an Information Systems Engineering graduate from UTN-FRC. My experience spans internal applications at Iveco, public-sector systems at CIDS, high-concurrency platforms at Mercado Libre and CAD/CAM software at Libellula in Italy. Working across these settings taught me to understand a process before designing a solution.",
        "I’m now building on that experience to focus on industrial software, digitalisation and Industry 4.0. C#/.NET, Java/Spring Boot and systems integration remain my foundation. Alongside this, I’m studying for a Bachelor’s degree in Artificial Intelligence at UTN-FRC, with an interest in machine learning and computer vision for production environments.",
      ],
      quote: "Technology transforms. People give it purpose.",
      facts: [
        {
          title: "8+ years",
          text: "Software engineering and systems",
        },
        {
          title: "Industry and platforms",
          text: "Automotive, CAD/CAM and backend",
        },
        {
          title: "Argentina ↔ Italy",
          text: "Two cultures, an open perspective",
        },
      ],
      philosophy:
        "I believe engineering starts with understanding processes and listening to people, then turning real needs into useful technology.",
    },
    projects: {
      eyebrow: "03 / ENGINEERING IN PRACTICE",
      title: "From a problem",
      emphasis: "to something tangible.",
      note: [
        "Industry, backend and academic AI.",
        "Each project, with its context and scope.",
      ],
      more: "More experiments, code and learning.",
      github: "My GitHub profile",
    },
    journey: {
      eyebrow: "04 / EXPERIENCE",
      title: ["It wasn’t a", "straight line."],
      emphasis: "That adds perspective.",
      note: ["From industry to software.", "From software to new processes."],
    },
    personal: {
      eyebrow: "06 / BEYOND THE IDE",
      title: "There’s more",
      emphasis: "to who I am.",
      note: ["A professional profile", "doesn’t tell the whole story."],
    },
    contact: {
      eyebrow: "07 / OPEN TO OPPORTUNITIES",
      location: "CÓRDOBA, ARGENTINA",
      title: ["Let’s build something"],
      emphasis: "that matters.",
      intro:
        "I’m interested in projects that bring software engineering, industry and artificial intelligence together to solve real problems.",
      citizenship: "Italian citizenship",
      mobility: "Open to relocation to Spain and Italy.",
    },
    expertise: {
      eyebrow: "02 / EXPERTISE AND DIRECTION",
      title: "What I build.",
      emphasis: "What I’m learning.",
      intro:
        "Experience is the starting point. Specialisation is the next step.",
      areas: [
        {
          title: "Software Engineering",
          status: "Established professional experience",
          text: "Backend and enterprise applications with C#/.NET, Java/Spring Boot and SQL Server. REST APIs, microservices, distributed systems, architecture, systems integration, CI/CD and observability.",
          evidence: "Mercado Libre · Municipalidad de Córdoba / CIDS",
        },
        {
          title: "Industrial Software",
          status: "Experience and professional direction",
          text: "CAD/CAM software and nesting algorithms for metalworking. Applications in industrial settings, process digitalisation and traceability of machinery repairs.",
          evidence: "Libellula Software · Iveco · Máquinas Bagnus placement",
        },
        {
          title: "Artificial Intelligence",
          status: "University studies in progress",
          text: "Bachelor’s degree in Artificial Intelligence in progress at UTN-FRC. Group assignments in image processing with Fiji / ImageJ, and NLP and machine learning with Orange Data Mining, Voyant Tools and AntConc. Segmentation, pixel-based measurement, TF-IDF, SBERT and experimental evaluation.",
          evidence: "Ongoing academic studies · group coursework projects",
        },
        {
          title: "Industry 4.0",
          status: "Professional development focus",
          text: "Interested in automation, robotics, IoT and industrial digitalisation. I want to deepen my understanding of how software integrates with production processes.",
          evidence: "Specialisation direction · academic exploration",
        },
      ],
    },
    education: {
      eyebrow: "05 / EDUCATION",
      title: "A solid foundation.",
      emphasis: "Still curious.",
      institution:
        "Universidad Tecnológica Nacional · Facultad Regional Córdoba",
      degrees: [
        {
          title: "Information Systems Engineering",
          status: "Graduated",
          text: "The foundation of my work in software architecture, development and systems integration.",
        },
        {
          title: "Bachelor’s degree in Artificial Intelligence",
          status: "In progress",
          text: "Studies that broaden my perspective on machine learning, computer vision and their industrial applications.",
        },
      ],
    },
  },
  projectList: {
    filter: "Filter projects",
    filters: {
      Todos: "All",
      Industria: "Industry",
      Backend: "Backend",
      IoT: "IoT",
      Exploración: "Exploration",
      "IA académica": "Academic AI",
    },
    count: "projects",
    caseLink: "View case study:",
    repo: "View on GitHub",
  },
  tags: {
    Digitalización: "Digitalisation",
    Manufactura: "Manufacturing",
    Web: "Web",
    "API REST": "REST API",
    Trilateración: "Trilateration",
    Robótica: "Robotics",
    Simulación: "Simulation",
    "Visión artificial": "Computer vision",
    "Metrología en píxeles": "Pixel-based metrology",
  },
  projectPage: {
    back: "← All projects",
    illustration: "Conceptual project illustration.",
    sections: ["The problem", "The approach", "What I learned"],
    repo: "Explore the repository",
    website: "Open website / demo",
    contact: "Let’s talk",
    next: "KEEP EXPLORING",
    objectives: "Goals and requirements",
    validation: "Testing and validation",
    status: "Current status",
    unavailable: "A public repository is not currently available.",
  },
  art: {
    api: "GO / REST API",
    workshop: "Workshop / Orders",
    title: ["Every machine,", "its own story."],
    intake: "Intake",
    diagnosis: "Diagnosis",
    repair: "Repair",
    digital: "DIGITAL ENGINEERING",
    loomarq: "People. Processes. Technology.",
    sender: "Sender",
    quasar: "Three signals. One meeting point.",
    esp32: "One browser. A physical world.",
    robot: "3 DOF / endless questions",
    vision: "Observe. Separate. Measure.",
    nlp: "From text to a category.",
    text: "TEXT",
    vectors: "VECTORS",
    classification: "CLASS",
  },
  footer: {
    made: "Made with care. And curiosity.",
    privacy: "Privacy",
    top: "Back to top ↑",
    topLabel: "Back to the top",
  },
  clipboard: {
    idle: "Copy email",
    success: "Email copied!",
    error: "You can select the email address and copy it.",
  },
  metrics: {
    preferences: "Analytics preferences",
    eyebrow: "YOUR PRIVACY",
    title: "Will you help me improve this space?",
    active:
      "With your permission, I can measure visits, traffic sources and interactions. Without your name or email address.",
    inactive:
      "Analytics is not active in this environment. You can still save your preference.",
    details: "View details",
    storageError:
      "Your browser cannot save this preference. Analytics remains disabled.",
    accept: "Accept analytics",
    reject: "Essential only",
    close: "Close",
  },
  privacy: {
    back: "← Back to home",
    eyebrow: "A TRANSPARENT SPACE",
    title: "Privacy",
    emphasis: "and analytics.",
    introBefore: "This is the personal website of",
    introAfter: "Here’s how measurement works when it is enabled.",
    sections: [
      {
        title: "What can be measured",
        paragraphs: [
          "With your consent, the configured providers may measure page views, referring domains, UTM campaigns, device, browser and approximate location. Events include opening projects, contact clicks, sections viewed, scroll depth and visible reading time.",
          "Custom events do not send names, email addresses, messages or the full URL of the page you came from. Only UTM parameters formatted as public labels are retained. Measurement does not identify visitors by name.",
        ],
      },
      {
        title: "Providers and storage",
        paragraphs: [
          "The available integrations are Vercel Web Analytics, Vercel Speed Insights and Google Analytics 4. They load only when configured and you accept analytics. GA4 may use first-party cookies and pseudonymous identifiers. Campaign attribution is saved in sessionStorage for the lifetime of the tab after consent.",
          "Your choice is kept in localStorage until you change it or clear your browser data. You can decline without losing access to the content. Report retention periods depend on the provider and the settings chosen by the site owner.",
          "The language preference is saved separately in localStorage and does not depend on accepting analytics. If storage is unavailable, you can still change the language during your visit.",
        ],
      },
      {
        title: "Your choice",
        paragraphs: [
          "You can review or withdraw permission using the button below or the footer. Withdrawing permission stops measurement, clears local attribution and deletes GA cookies accessible from this domain. Aggregated records already sent may remain in reports.",
        ],
      },
      {
        title: "Contact and external links",
        paragraphs: [
          "The email link opens your email application; this site has no form that stores your data. GitHub, LinkedIn and linked projects have their own policies. The hosting provider may process technical logs to deliver and protect the pages.",
        ],
      },
    ],
    contact: "For privacy questions, email me at",
  },
  notFound: {
    eyebrow: "404 / OFF THE MAP",
    title: ["This page", "doesn’t exist yet."],
    text: "Let’s return to a good starting point.",
    back: "Back to home ↗",
  },
  projects: {
    "bagnus-platform": {
      title: "Bagnus Platform",
      eyebrow: "FROM THE WORKSHOP TO SOFTWARE",
      year: "Supervised professional placement",
      summary:
        "Machinery repair management and traceability: customers, machines, orders and quotes. Software that digitalises the workshop’s day-to-day processes.",
      challenge:
        "Representing what happens in a workshop while preserving each machine’s history, intake records and repair decisions.",
      approach:
        "A modular monolith separating domain rules, use cases and infrastructure. Workshop rules are modelled independently of Next.js and Prisma so they can be tested in isolation.",
      learnings:
        "A good domain model starts by listening to the people who work with it every day. Traceability and clear rules matter as much as technology.",
      caseStudy: {
        objectives:
          "Bring customer and machine records together, track each intake through a repair order and record who changed its status. Manage quotes and payments, with distinct staff permissions and read-only repair tracking for customers.",
        details: [
          {
            title: "Architecture and technical decisions",
            text: "Next.js, React and TypeScript, with PostgreSQL and Prisma for persistence. A modular monolith fits the pilot’s scope: clear module boundaries without the operational cost of microservices. Customers, machines, repairs, quotes, payments and users each have distinct responsibilities.",
          },
          {
            title: "Implementation and traceability",
            text: "Each physical intake creates a new order while reusing the machine record. A machine cannot have two open repairs at once. Status transitions record the responsible staff member, and quotes retain the customer’s decision. The workflow supports delivery with an outstanding balance and later payments. Money uses Decimal values and timestamps use UTC.",
          },
        ],
        validation:
          "The repository includes automated domain and integration tests for repair rules, quotes, payments and permissions. GitHub Actions runs the suite. Documentation records local validation and manual workflow reviews; no commercial impact metrics are claimed for the pilot.",
        status:
          "A pilot developed for Máquinas Bagnus as a supervised professional placement at UTN. A demo is linked below; access may require authentication.",
      },
    },
    loomarq: {
      title: "LOOMARQ",
      eyebrow: "TECHNOLOGY CLOSE TO INDUSTRY",
      year: "Entrepreneurial initiative",
      summary:
        "An entrepreneurial initiative exploring digitalisation opportunities in manufacturing, starting with processes and the people behind them.",
      challenge:
        "Making a technology offering understandable to people who need to solve concrete production and machinery problems.",
      approach:
        "A public website that introduces the initiative and opens a channel for enquiries. The initial focus brings together industrial production, machinery and an understanding of each case’s context.",
      learnings:
        "Conversations with industry start with the problem, the process and the people. The technical solution comes next.",
      caseStudy: {
        objectives:
          "Explore manufacturing needs and communicate a digital engineering proposition grounded in production processes.",
        details: [],
        validation:
          "This portfolio documents the initiative and its presentation website. No customers, commercial results or completed industrial software platform are claimed.",
        status:
          "An exploratory initiative. Solution implementation and validation will be documented when supporting evidence is available.",
      },
    },
    quasar: {
      title: "Operation Quasar",
      eyebrow: "BACKEND · MERCADO LIBRE",
      year: "Technical challenge",
      summary:
        "The challenge I completed when applying to Mercado Libre: a Go API that reconstructs a message and locates its sender using three satellites.",
      challenge:
        "Determining a sender’s position and reconstructing their message from distances and fragments received by three satellites. The challenge was part of my selection process at Mercado Libre.",
      approach:
        "A Go API separating models, views, services and in-memory storage. The position is calculated through trilateration, and the message is reconstructed by combining its fragments. The endpoints can process all three satellites together or receive information from each one separately.",
      learnings:
        "Learning Go while solving a concrete problem helped me connect a mathematical model with an API. I also learned to balance research, clarity and delivery time.",
      caseStudy: {
        objectives:
          "Expose a REST API that determines a sender’s position and reconstructs a message from three satellite signals. Support both a combined request and separate submissions for each signal.",
        details: [
          {
            title: "Architecture and algorithms",
            text: "Go with separate models, request and response structures, services and in-memory storage. The logic combines trilateration for positioning with fragment reconstruction for the message. The topsecret and topsecret_split endpoints provide two ways to submit data.",
          },
        ],
        validation:
          "The README includes sample requests for exercising the API. It lists unit tests and better cross-layer error handling as future improvements, and records issues in the historical Heroku deployment. That deployment is not presented as a currently working demo.",
        status:
          "A technical challenge completed when applying to Mercado Libre. Retained as a sample of backend development, algorithms and problem-solving in Go.",
      },
    },
    "esp32-iot-web-server": {
      title: "ESP32 · Monitoring & Control",
      eyebrow: "MONITORING AND CONTROL · ESP32",
      year: "Academic project",
      summary:
        "Sensors and actuators connected to a browser: an academic embedded systems and IoT project with a web server running on an ESP32.",
      challenge:
        "Integrating sensor monitoring and actuator control into a web interface as part of an academic assignment in {year}.",
      approach:
        "An asynchronous HTTP server on the ESP32, with HTML, CSS and JavaScript embedded in the firmware. The browser uses fetch to read sensors and send commands to physical outputs.",
      learnings:
        "Connecting a web interface to sensors and actuators requires coordinating HTTP requests, readings and physical outputs. Recovering the project also made it possible to document its origins and distinguish the code’s features from what still needs board-level validation.",
      caseStudy: {
        objectives:
          "Read a potentiometer and a DHT22 temperature and humidity sensor. Control LEDs, a relay and text messages on an SH1106 OLED display from a web interface.",
        details: [
          {
            title: "Implementation",
            text: "The C++ sketch integrates sensor readings and HTTP endpoints. It includes output switching, PWM brightness control and a POST endpoint for display messages. The repository preserves Arduino IDE setup instructions and the provenance of the 2024 academic assignment.",
          },
        ],
        validation:
          "The code has been recovered and documented. Compilation and current board operation still need validation. The recovered version assigns both the relay and PWM LED to GPIO 23: the circuit and pin assignment need review before they can be treated as independent outputs.",
        status:
          "An academic project recovered for reference and learning. The features described are present in the code; this is not presented as a validated industrial solution.",
      },
    },
    "cinematica-robotica": {
      title: "Robotic Arm Kinematics Simulation",
      eyebrow: "ACADEMIC PROJECT · ROBOTICS",
      year: "Academic project",
      summary:
        "Forward and inverse kinematics and trajectory generation for a three-degree-of-freedom robot. Mathematical models for exploring motion.",
      challenge:
        "Relating a robot’s joint angles to the position of its end effector and visualising its trajectories.",
      approach:
        "An Octave simulation using Denavit–Hartenberg matrices, forward and inverse kinematics, and trajectory generation. It includes geometric figures and an interactive menu.",
      learnings:
        "Visualisation helps connect mathematical abstraction with the behaviour of a physical system.",
      caseStudy: {
        objectives:
          "Calculate the end effector’s position from joint angles, solve the inverse problem and visualise geometric paths in space.",
        details: [
          {
            title: "Model and implementation",
            text: "Separate Octave functions handle Denavit–Hartenberg matrices, kinematics, point definitions, trajectory generation and robot rendering. Console execution and a graphical menu let users explore squares, triangles, circles and the UTN logo.",
          },
        ],
        validation:
          "The repository documents how to run the simulations. It does not provide an automated test suite or physical-arm validation. Visualisation supports exploring the model; it does not certify mechanical accuracy.",
        status:
          "An academic simulation project in Octave. Its scope is mathematical and visual; it does not imply control of a real industrial robot.",
      },
    },
    "computer-vision-metrology": {
      title: "Computer Vision & Optical Metrology",
      eyebrow: "ACADEMIC AI · UTN-FRC",
      year: "Group coursework project",
      summary:
        "Object detection, segmentation, counting and geometric measurement with Fiji / ImageJ. A group image-processing assignment whose reported results are limited to one static image.",
      challenge:
        "A group coursework project completed in {year} for the Bachelor’s degree in Artificial Intelligence at UTN-FRC. The task was to identify and separate objects in an image, count them and describe their geometry while accounting for photometric conditions and processing parameters.",
      approach:
        "The assignment combines photometric diagnosis and histogram analysis with grayscale conversion, comparisons of median and Gaussian filters, CLAHE contrast enhancement and Otsu segmentation. Morphological operations, Fill Holes, Opening and Watershed support studying object separation before measurement in Fiji / ImageJ.",
      learnings:
        "Preprocessing and segmentation parameters affect both object counts and measured geometry. Comparing alternatives and documenting experimental conditions are part of reproducibility. Results from a specific image need further validation before they can be extended to other settings.",
      caseStudy: {
        objectives:
          "Detect, segment and count objects; extract area, perimeter, centroid and circularity; and experimentally compare filters, thresholds and parameters. The scope is a group academic study using Fiji / ImageJ.",
        details: [
          {
            title: "Reported results and units",
            text: "The original 1200 × 1600-pixel image contained 12 objects, all of which were detected, with a mean circularity of 0.905. Measurements use pixel units: area in px², and perimeter and centroid coordinates in px. Circularity is dimensionless. These results describe that image and configuration; they do not establish physical accuracy or generalisable performance.",
          },
          {
            title: "Potential applications",
            text: "The techniques studied could support future exploration of visual inspection, component counting, metrology and industrial quality control. Applying them in those settings would require calibration, images representative of operating conditions and further validation.",
          },
        ],
        validation:
          "Filters, thresholds and parameters were compared on one specific static image. Experimental evaluation and reproducibility are limited to that setting. No evidence is presented here of production-line validation, calibration to physical units or performance on unseen images.",
        status:
          "A 2026 group coursework project within the Bachelor’s degree in Artificial Intelligence at UTN-FRC. Tools used: Fiji / ImageJ. The published scope is academic, with pixel-based measurements on the image studied.",
      },
    },
    "nlp-ticket-classification": {
      title: "Intelligent Ticket Classification",
      eyebrow: "ACADEMIC AI · UTN-FRC",
      year: "Group coursework project",
      summary:
        "Banking ticket classification using NLP, vector representations and machine learning. A group assignment based on a 1,000-record corpus, including an audit of its methodological limitations.",
      challenge:
        "A group coursework project completed in {year} for the Bachelor’s degree in Artificial Intelligence at UTN-FRC. The challenge was to study automatic classification of banking tickets from their text using a corpus of 1,000 records.",
      approach:
        "The assignment covers preprocessing and lemmatisation, TF-IDF representations and contextual SBERT embeddings, and classification with Naive Bayes and logistic regression. Orange Data Mining, Voyant Tools and AntConc were used for analysis and experimentation.",
      learnings:
        "Corpus quality and evaluation design matter as much as the classifier. Auditing duplicates and analysing errors helps interpret metrics and establish what an academic experiment can actually support.",
      caseStudy: {
        objectives:
          "Explore text representation and classification, class balancing and stratified cross-validation. Evaluate behaviour through confusion matrices, Precision, Recall and F1 Score, alongside auditing and error analysis.",
        details: [
          {
            title: "Representation and experimentation",
            text: "TF-IDF and SBERT provide different text representations for studying classification. The assignment used Naive Bayes and logistic regression, alongside class balancing and stratified cross-validation. Corpus inspection and error analysis complement the experimental comparison.",
          },
          {
            title: "Methodological limitations",
            text: "The corpus contains duplicate records, and the evaluation has a potential risk of data leakage. If equivalent texts appear in different folds, metrics may be optimistic. Results are interpreted within the experiment; accuracy percentages are not evidence of generalisable performance.",
          },
          {
            title: "Potential applications",
            text: "The approach could inform future exploration of incident classification, maintenance tickets and technical documentation. A future evaluation should review duplicates and how they are distributed across folds, prevent training from accessing evaluation information and assess behaviour on independent data.",
          },
        ],
        validation:
          "Stratified cross-validation, confusion matrices and Precision, Recall and F1 Score were used alongside auditing and error analysis. Duplicates and the potential risk of data leakage limit the conclusions. No percentages are published as a performance promise beyond the corpus studied.",
        status:
          "A 2026 group coursework project within the Bachelor’s degree in Artificial Intelligence at UTN-FRC. Presented as academic experience in NLP and machine learning; the corpus and the group’s private documents are not distributed from this website.",
      },
    },
  },
  experience: {
    bagnus: {
      role: "Software Engineer · Supervised professional placement",
      text: "University-supervised placement: process digitalisation and development of an internal system for customers, machinery and repair lifecycle traceability.",
      date: "September 2026 — November 2026",
    },
    libellula: {
      role: "Backend Software Engineer · Italy",
      text: "CAD/CAM software development for metalworking in Italy, backend component refactoring, nesting algorithms and customer support.",
      date: "July 2023 — December 2023",
      focus: "Software for manufacturing",
    },
    mercadolibre: {
      role: "Mid-level Backend Software Engineer",
      text: "Backend engineering with Java and Spring Boot: microservices, high-concurrency distributed systems, observability and production operations.",
      date: "September 2021 — January 2023",
    },
    municipality: {
      role: "Software Engineer",
      text: "Enterprise applications and public-sector management systems with C#/.NET and SQL Server. Systems integration, continuous integration, technical collaboration and work with suppliers.",
      date: "August 2016 — March 2021",
    },
    iveco: {
      role: "ICT Engineering Intern",
      text: "Development and maintenance of internal applications and data management in an automotive industrial environment. Regulatory data automation and work with SQL Server.",
      date: "August 2012 — January 2014",
      focus: "Where my connection with industry began",
    },
  },
  curiosities: {
    music: {
      label: "In my headphones",
      title: "Progressive house.",
      text: "I like music that builds gradually, layer by layer. Exploring it, discovering new sets and sharing them is how I switch off.",
    },
    mind: {
      label: "On my radar",
      title: "The human mind.",
      text: "I’m intrigued by how we learn, what drives us and how we navigate change. That’s why psychology and neuroscience fascinate me.",
    },
    books: {
      label: "Between the pages",
      title: "Reading to broaden my perspective.",
      text: "Books are my favourite way to take a break. I’m drawn to those that explore the human experience, spirituality and the search for meaning.",
    },
    nature: {
      label: "Outdoors",
      title: "Nature as a space to think.",
      text: "Going for a walk, paying attention to my surroundings and slowing down helps me organise my thoughts.",
    },
    cinema: {
      label: "On screen",
      title: "Films that leave me with questions.",
      text: "Arthouse cinema and cult films: stories with a distinctive perspective and complex characters that stay with me after the credits roll.",
    },
    italy: {
      label: "In my story",
      title: "A bridge to Italy.",
      text: "I’m Argentine and Italian. Living and working in Italy opened me up to other cultures and taught me to build connections between different worlds.",
    },
  },
  seo: {
    title:
      "Marcio Bagnus | Software Engineer · Industrial Software & Applied AI",
    description:
      "Software engineer with 8+ years in C#/.NET, Java and systems integration, building on a strong backend foundation to focus on industrial software and applied AI.",
    privacyTitle: "Privacy and analytics · Marcio Bagnus",
    privacyDescription:
      "How privacy, language preferences and analytics are managed on Marcio Bagnus’s website.",
    notFoundTitle: "Page not found · Marcio Bagnus",
    notFoundDescription:
      "Return to Marcio Bagnus’s portfolio to explore his projects and experience.",
  },
  pipelines: {
    vision: {
      title: "Processing pipeline",
      caption:
        "A conceptual diagram of the stages studied. Filters and parameters were compared experimentally; this diagram is not a results screenshot or validation on unseen images.",
      steps: [
        {
          title: "Diagnosis",
          text: "Photometry, histograms and grayscale conversion.",
        },
        {
          title: "Conditioning",
          text: "Median and Gaussian filters; CLAHE contrast enhancement.",
        },
        {
          title: "Segmentation",
          text: "Otsu thresholding and parameter evaluation.",
        },
        {
          title: "Separation",
          text: "Morphology, Fill Holes, Opening and Watershed.",
        },
        {
          title: "Measurement",
          text: "Area, perimeter, centroid and circularity in the pixel domain.",
        },
        {
          title: "Evaluation",
          text: "Experimental comparison and reproducibility on one static image.",
        },
      ],
    },
  },
};
