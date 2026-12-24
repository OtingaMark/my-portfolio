import {
  Activity,
  Wallet,
  Users,
  Repeat,
  Code,
  Landmark,
  MapPin,
  Network,
  Menu,
  MessageCircle,
  Binary,
  Cpu,
  Coffee,
  Map,
} from "lucide-react";

export const commentIQ = {
  name: "CommentIQ",
  maturity: "Prototype",
  demo: "https://youtu.be/NIYLmnUCRTQ",
  repo: "CommentIQ",
  icon: MessageCircle,
  category: "Artificial Intelligence / NLP",
  stack: [
    "React",
    "Vite",
    "FastAPI",
    "Python",
    "Pydantic",
    "Gemini AI",
    "JavaScript",
    "CSS",
    "Lucide React",
    "pytest",
    "Playwright",
    "YouTube Data API v3",
  ],
  summary:
    "An AI-assisted tool for creators that turns YouTube or pasted comments into a briefing on audience sentiment, repeated questions and ideas for future content.",
  path: "/projects/commentiq",
};
export const groups = [
  {
    label: "Completed",
    projects: [
      {
        name: "ConnectU",
        category: "Web",
        stack: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
        repo: "ConnectU-Full",
        icon: Users,
        summary:
          "A student peer-learning platform for finding study partners and connecting with classmates.",
        detail:
          "I worked on student profiles and matching in Laravel. The matching logic compares courses and shared interests so students can find a classmate to message.",
      },
      {
        name: "SkillX",
        category: "Mobile",
        stack: [
          "Kotlin",
          "Kotlin Multiplatform",
          "Ktor",
          "Compose Multiplatform",
          "Firebase",
        ],
        repo: "skillx",
        icon: Repeat,
        summary:
          "A skill-exchange project built around a simple idea. Students earn points by teaching and use them to learn from others.",
        detail:
          "I developed the Android app during Shipaton and worked on moving shared logic into Kotlin Multiplatform. The development2 branch separates the Compose interface from the Ktor server and includes Firebase integration.",
        branch: "development2",
      },
      {
        name: "HealthAware",
        category: "AI & data",
        stack: ["Python", "CatBoost", "Jupyter"],
        repo: "SemProject_MLEngine",
        icon: Activity,
        summary:
          "A diabetes classification study using 11 non-invasive features from 6,001 NHANES participants. This educational screening model cannot diagnose diabetes.",
        detail:
          "I compared recall and F1 scores by class and used confusion matrices to see which groups the model mixed up.",
      },
      {
        name: "ChickenVillage-3D",
        repo: "ChickenVillage-3D",
        category: "Computer Graphics",
        icon: Code,
        stack: [
          "C++17",
          "OpenGL 3.3",
          "GLFW",
          "GLEW",
          "GLM",
          "CMake",
          "TinyObjLoader",
        ],
        summary:
          "A village built in C++ where a chick hatches, grows up, explores and enters a championship race. The 150-second sequence plays inside the application.",
        detail:
          "I built the rendering and animation pipeline around OpenGL 3.3. Vertex and fragment shaders draw indexed meshes using VAOs, VBOs and EBOs. GLM model, view and projection transforms place procedural village geometry and imported OBJ assets. Separate transforms animate the head, wings and legs.",
      },
      {
        name: "Personal portfolio",
        category: "Web",
        stack: ["React", "JavaScript", "CSS"],
        repo: "my-portfolio",
        icon: Code,
        summary:
          "A responsive portfolio for exploring my software projects and proposing collaborations.",
        detail:
          "I built reusable React cards, combined category and technology filters, and a project enquiry form that prepares an email draft on the visitor’s device.",
      },
    ],
  },
  {
    label: "ForgeHacks submission completed",
    projects: [commentIQ],
  },
  {
    label: "In development",
    projects: [
      {
        name: "Kifuko",
        category: "Backend",
        stack: ["C#", ".NET"],
        repo: "Kifuko",
        icon: Wallet,
        summary:
          "A C# and .NET console app for organising savings by goal. Named pockets keep an emergency fund separate from everyday spending.",
        detail:
          "I built a Pocket model for balance changes and a PocketManager service for creating, finding and listing goals. I separated the outcome of each operation from the console text so callers can handle errors directly.",
      },
    ],
  },
  {
    label: "Coursework and technical exercises",
    projects: [
      {
        name: "CommBank Goal Tracker",
        category: "Web",
        stack: ["React", "Redux", "TypeScript", "C#", ".NET", "MongoDB"],
        repo: "CommBank-Web",
        server: "CommBank-Server",
        icon: Landmark,
        summary:
          "A Forage software engineering simulation extending an existing savings goal tracker.",
        detail:
          "I updated the React/Redux client and .NET backend, changed client requests and wrote tests before preparing a pull request.",
      },
      {
        name: "Campus Explorer",
        category: "Mobile",
        stack: ["Kotlin", "Android", "Firebase", "Google Maps"],
        repo: "CampusExplorer",
        icon: MapPin,
        summary:
          "An Android teaching app connecting a list of places to a campus map.",
        detail:
          "The exercises cover Firestore records, map markers, weather requests and broadcast receivers.",
      },
      {
        name: "Autonomous Trailer Agent",
        category: "AI & data",
        stack: ["Python", "Jupyter"],
        repo: "KnowledgeEngineering",
        icon: Network,
        summary:
          "A group knowledge engineering exercise modelling roads for a trailer agent.",
        detail:
          "The notebook represents distances between towns and updates road status and traffic conditions.",
      },
      {
        name: "Android Menus",
        category: "Mobile",
        stack: ["Kotlin", "Android"],
        repo: "AndroidMenus",
        icon: Menu,
        summary: "A Kotlin exercise comparing Android menu interactions.",
        detail:
          "The activity handles options menu selections and registers contextual actions.",
      },
      {
        name: "Compose Chat UI",
        category: "Mobile",
        stack: ["Kotlin", "Android", "Jetpack Compose"],
        repo: "ComposeTutorial",
        icon: MessageCircle,
        summary: "A chat screen built from reusable Compose components.",
        detail:
          "The exercise separates the header, message data and individual chat bubbles.",
      },
      {
        name: "Search and graph algorithms",
        category: "Algorithms",
        stack: ["Python"],
        repo: "classwork",
        icon: Binary,
        summary: "Python coursework on searching and shortest paths.",
        detail:
          "The examples include binary search and Dijkstra’s algorithm with a priority queue.",
      },
      {
        name: "Operating systems lab",
        category: "Systems",
        stack: ["Zig", "Python"],
        repo: "os-lab4",
        icon: Cpu,
        summary:
          "Operating systems exercises combining simulation and data analysis.",
        detail:
          "The repository includes Zig memory simulation code and Python scripts for plotting CSV results.",
      },
      {
        name: "Python refresher",
        category: "Algorithms",
        stack: ["Python", "Jupyter"],
        repo: "Python-DSA",
        icon: Code,
        summary: "A practical notebook for revisiting Python fundamentals.",
        detail:
          "Exercises use input, arithmetic and conversion constants to calculate durations and volumes.",
      },
    ],
  },
  {
    label: "Experiments and archived work",
    projects: [
      {
        name: "School Finder",
        category: "Web",
        stack: ["JavaScript", "React", "Leaflet"],
        repo: "school-finder",
        icon: Map,
        summary:
          "A map-based experiment exploring how to search for schools by location.",
        detail:
          "The interface combines a location search with a React Leaflet map, markers and popups.",
      },
      {
        name: "Drinks ordering system",
        category: "Desktop",
        stack: ["Java", "Swing", "SQL"],
        repo: "drinksproject",
        icon: Coffee,
        summary:
          "A desktop exploration of drink orders and stock across branches.",
        detail:
          "The Java project includes a client order handler and a Swing dashboard with SQL queries for stock and sales.",
      },
    ],
  },
];
export const projects = groups.flatMap(({ label, projects }) =>
  projects.map((project) => ({
    ...project,
    status: label,
    path:
      project.path ||
      "/projects/" + project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  })),
);
