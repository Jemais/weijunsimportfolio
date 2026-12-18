window.PORTFOLIO = {

  // ---------- SECTION 1: ABOUT ME ----------
  name: "Sim Wei Jun",
  initial: "W",                       
  title: "Game Designer",             
  photo: "images/profilephoto.png",
  photoPosition: "58% 35%",          

  // Looping background behind the whole site. Any short muted .mp4 works.
  // Leave both "" for a plain dark background.
  backgroundVideo: "videos/background-loop.mp4",
  backgroundPoster: "images/background-poster.jpg",   // shown while it loads
  greeting: "Hi, I'm Wei Jun.",
  headline: "I turn dreams into reality with design",
  bio: "Trained at DigiPen Institute of Technology Singapore, I am a versatile game and UX designer who enjoys wearing multiple hats. While my core strengths lie in game design and project management, I am equally comfortable in various disciplines of art, programming, design and music. I thrive on bridging creativity and execution, turning ambitious ideas into achievable, polished experiences through thoughtful design and iteration.",

  stats: [
    { label: "Focus",     value: "Systems & Game Mechanics" },
    { label: "Based in",  value: "Singapore" },
    { label: "Currently", value: "Open to internships" },
  ],

  sampleNote: "",


  // ---------- SECTION 2: SOFTWARE ----------
  tools: [
    { group: "Game development", items: [
      { name: "Unity",               abbr: "U",  color: "#15172d", icon: "images/unity.png",
        url: "https://unity.com" },
      { name: "Unreal Engine",       abbr: "UE", color: "#15172d", icon: "images/unreal.png", padding: true,
        url: "https://www.unrealengine.com" },
    ]},
    { group: "UI/UX design", items: [
      { name: "Figma",               abbr: "Fi", color: "#15172d", icon: "images/unnamed.png",
        url: "https://www.figma.com" },
      { name: "Adobe XD",            abbr: "Xd", color: "#470137", icon: "images/adobexd.png",
        url: "https://www.adobe.com/products/xd.html" },
    ]},
    { group: "2D art", items: [
      { name: "Adobe Photoshop",     abbr: "Ps", color: "#001e36", icon: "images/adobephotoshop.png",
        url: "https://www.adobe.com/products/photoshop.html" },
      { name: "Adobe Illustrator",   abbr: "Ai", color: "#330000", icon: "images/illustrator.png",
        url: "https://www.adobe.com/products/illustrator.html" },
      { name: "Aseprite",            abbr: "As", color: "#7d929e", icon: "images/aseprite.png",
        url: "https://www.aseprite.org" },
    ]},
    { group: "3D art", items: [
      { name: "Blender",             abbr: "Bl", color: "#e87d0d", icon: "images/blender.png",
        url: "https://www.blender.org" },
      { name: "Autodesk Maya",       abbr: "M",  color: "#1ba6a6", icon: "images/maya.png",
        url: "https://www.autodesk.com/products/maya/overview" },
    ]},
    { group: "Video & motion", items: [
      { name: "Adobe Premiere",      abbr: "Pr", color: "#00005b", icon: "images/adobepremiere.webp",
        url: "https://www.adobe.com/products/premiere.html" },
      { name: "Adobe After Effects", abbr: "Ae", color: "#00005b", icon: "images/Adobe_After_Effects_CC_2026_icon.svg.webp",
        url: "https://www.adobe.com/products/aftereffects.html" },
    ]},
    { group: "Audio", items: [
      { name: "Ableton Live",        abbr: "Ab", color: "#15172d", icon: "images/ableton.png",
        url: "https://www.ableton.com/en/live/" },
      { name: "Audacity",            abbr: "Au", color: "#0b3fd1", icon: "images/audacity.png",
        url: "https://www.audacityteam.org" },
    ]},
  ],


  // ---------- SECTION 2: LEADERSHIP & EXPERIENCE ----------
  experienceTitle: "Leadership & experience",
  experience: [
    { group: "Leading teams", items: [
      { title: "Project Management", tag: "30+ projects", icon: "clipboard", color: "#ff5d5d",
        text: "Led and managed 30+ academic projects, delegating tasks according to teammates' strengths, coordinating workflows, and ensuring deliverables were completed on schedule." },
      { title: "Leadership", tag: "2 years", icon: "flag", color: "#ff5d5d",
        text: "Two years as a student leader of the Gamers' Guild at SIT–DigiPen, alongside previous experience as a class leader at Temasek Polytechnic. Experienced in representing students, coordinating activities, and fostering collaborative communities." },
      { title: "Event Planning & Facilitation", tag: "", icon: "calendar", color: "#ff5d5d",
        text: "Organized and hosted gaming activities for Temasek Polytechnic's Campus Care Network (CCN) and SIT's Gamers' Guild, including competitive FPS and fighting game events, as well as introductory trading card game sessions." },
    ]},
    { group: "Design", items: [
      { title: "Game Design", tag: "10+ games", icon: "gamepad", color: "#2f5bff",
        text: "Designed 10+ games across PC, mobile, and tabletop platforms, spanning various genres. Experienced in gameplay mechanics, systems design, level design, progression, and balancing." },
      { title: "UI/UX Design & Prototyping", tag: "", icon: "layout", color: "#2f5bff",
        text: "Experienced in Figma and Adobe XD, creating wireframes, interactive prototypes, and user flows to evaluate and refine experiences before development." },
    ]},
    { group: "Production & craft", items: [
      { title: "2D & 3D Art", tag: "", icon: "brush", color: "#8a6cff",
        text: "Skilled in Photoshop, Illustrator, and Aseprite for 2D art, sprites, and icons. Experienced in Blender and Maya for 3D modelling, modular workflows, and texturing." },
      { title: "Audio Production", tag: "", icon: "music", color: "#8a6cff",
        text: "Experienced in recording, editing, and mixing sound effects, as well as composing music for game projects." },
      { title: "Media Production", tag: "2 years", icon: "camera", color: "#8a6cff",
        text: "Two years as a primary photographer with the Singapore Combat Engineers. Experienced in event photography, Lightroom photo editing, and Adobe Premiere Pro video production." },
      { title: "Programming", tag: "C#", icon: "code", color: "#2ec4a6",
        text: "Proficient in C# with a practical understanding of programming concepts, enabling effective technical communication, prototyping, and collaboration with developers." },
      { title: "Quality Assurance", tag: "Industry", icon: "bug", color: "#2ec4a6",
        text: "Professional game QA experience at I Got Games Singapore, conducting gameplay testing and documenting issues through structured test cases and clear, actionable bug reports." },
    ]},
  ],


  // ---------- GAMES & PROJECTS ----------
  // images = screenshots (or .mp4 videos) shown in the big viewer, in order. The first one is
  // also the project's picture in the strip. Add as many as you like.
  // fit: "cover" fills the frame (may crop edges); "contain" shows the whole
  // picture on the project colour (good for phone mock-ups).
  // badge = small label like "New" beside the title ("" or leave out for none).
  games: [
    { title: "Sundered Frames", badge: "New", type: "Video games", category: "", color: "#5aa9ff",
      role: "", team: "",
      pitch: "",
      tags: [],
      contributions: [],
      detail: "",
      images: [
        "videos/sundered-frames.mp4",
        // add screenshots here, e.g. "images/SunderedFrames-1.png",
      ],
      poster: "images/sundered-frames-poster.jpg",   // still frame shown before the video plays
      fit: "cover",
      links: [
        { label: "Play", url: "" },
        { label: "Project breakdown", url: "" },
      ]},

    { title: "Order N Chaos", type: "Video games", category: "Multiplayer game", color: "#8a6cff",
      role: "Product Manager & Lead Game Designer", team: "Team of 9",
      pitch: "A fantasy tactics game inspired by Battleship, where players secretly plan spells and resolve attacks simultaneously. Strategic positioning, prediction, and magical abilities determine the outcome.",
      tags: ["Multiplayer", "Strategy", "Lua"],
      contributions: [
        "Managed a nine-person development team.",
        "Designed core gameplay mechanics and systems.",
        "Created visual concepts and communicated artistic direction.",
        "Assisted with Lua gameplay programming.",
        "Developed visual effects, interactions, and audio assets.",
      ],
      detail: "",
      images: [
        "images/OrderNChaos.png",
        // add more screenshots here, e.g. "images/OrderNChaos-2.png",
      ],
      fit: "cover",
      links: [
        { label: "Play demo", url: "https://tanukifurhire.com/work/order-n-chaos/#play" },
        { label: "Project breakdown", url: "" },
      ]},

    { title: "Possessor", type: "Video games", category: "Puzzle adventure", color: "#2f5bff",
      role: "Game Project", team: "Team of 5",
      pitch: "A top-down puzzle adventure where a disembodied spirit possesses household objects to navigate a warped home, solve environmental puzzles, and uncover forgotten memories.",
      tags: ["Puzzle", "Adventure", "Narrative"],
      contributions: [
        "Designed the game's levels.",
        "Designed the core game mechanics and relayed them to the artists.",
        "Edited the game's videos.",
        "Wrote the project documentation.",
      ],
      detail: "",
      images: [
        "images/Possessor.png",
        // add more screenshots here, e.g. "images/Possessor-2.png",
      ],
      fit: "cover",
      links: [
        { label: "Play demo", url: "" },
        { label: "Project breakdown", url: "" },
      ]},

    { title: "Paws to Pet", type: "Tabletop", category: "Board game", color: "#ff8a3d",
      role: "Game Designer & 2D Artist", team: "Team of 4",
      pitch: "A competitive deck-building board game for 2–5 players, where aspiring cat tamers gather resources, collect adorable cats, and compete to build the ultimate collection.",
      tags: ["Tabletop", "Deck Building", "Strategy"],
      contributions: [
        "Designed and balanced game mechanics.",
        "Created the board game's box design.",
        "Illustrated 15 of the game's 60 collectible cats.",
        "Developed strategic choices around resource collection and deck building.",
      ],
      detail: "",
      images: [
        "images/PawsToPet.png",
        // add more screenshots here, e.g. "images/PawsToPet-2.png",
      ],
      fit: "cover",
      links: [
        { label: "Project breakdown", url: "" },
      ]},

    { title: "Halt the Horde", type: "Video games", category: "Mobile game", color: "#ff5d5d",
      role: "Project Manager & Lead Game Designer", team: "Team of 2",
      pitch: "A base-defense mobile game combining match-3 mechanics with strategic combat. Match pieces to launch projectiles, defend against waves of enemies, and progress through 10 increasingly challenging levels.",
      tags: ["Mobile", "Match-3", "Tower Defense"],
      contributions: [
        "Managed production and project scheduling.",
        "Designed gameplay mechanics, progression, and balancing.",
        "Created 2D and 3D art assets.",
        "Produced sound effects and edited promotional videos.",
        "Developed gameplay supporting different player strategies.",
      ],
      detail: "",
      images: [
        "images/HaltTheHorde.png",
        // add more screenshots here, e.g. "images/HaltTheHorde-2.png",
      ],
      fit: "contain",
      links: [
        { label: "Watch trailer", url: "https://www.youtube.com/shorts/1cNqKZaaIT8" },
        { label: "Project breakdown", url: "" },
      ]},

    { title: "Riskcuit", type: "Game jams", category: "Game jam", color: "#e0a100",
      role: "Game Jam Participant", team: "Team of 5",
      pitch: "A social deduction game where you play a seemingly innocent cookie baker secretly poisoning villagers. Balance risk and deception as you try to eliminate the village without being exposed.",
      tags: ["Social Deduction", "Deception", "Game Jam"],
      contributions: [
        "Led the main game design and core mechanics.",
        "Wrote the game's scenario.",
        "Balanced the game.",
      ],
      detail: "Created for Brackeys Game Jam 2025.2, themed \u201cRisk it for the Biscuit.\u201d",
      images: [
        "images/Riskcuit.png",
        // add more screenshots here, e.g. "images/Riskcuit-2.png",
      ],
      fit: "cover",
      links: [
        { label: "Play game", url: "https://saka0na.itch.io/riskcuit" },
        { label: "Project breakdown", url: "" },
      ]},

    { title: "The Ana Game", type: "Video games", category: "Puzzle game", color: "#2ec4a6",
      role: "", team: "",
      pitch: "The Ana Game is an anagram word puzzle game where mysterious anagrams float on top of objects. Swap them and solve the anagrams by looking at the environment for clues!",
      tags: ["Puzzle", "Word Game"],
      contributions: [
          "Solo developed with inspiration from games such as Zero Escape: Virtue's Last Reward's anagrams and Wordle's UI design",
      ],
      detail: "",
      images: [
        "images/The Ana Game.png",
        // add more screenshots here, e.g. "images/The Ana Game-2.png",
      ],
      fit: "cover",
      links: [
        { label: "Download on itch.io", url: "https://lishie.itch.io/theanagame" },
        { label: "Project breakdown", url: "" },
      ]},

    { title: "How to Talk to Girls", type: "Video games", category: "", color: "#b48cff",
      role: "", team: "",
      pitch: "",
      tags: [],
      contributions: [],
      detail: "",
      images: [
        // add screenshots here, e.g. "images/HowToTalkToGirls-1.png",
      ],
      fit: "cover",
      links: [
        { label: "Play", url: "" },
        { label: "Project breakdown", url: "" },
      ]},
  ],


  // ---------- CONTACT ----------
  contactTitle: "Let's make something fun!",
  contactText: "Open to internships, game jams and collaborations.",
  email: "simweijun00@gmail.com",
  links: [
    { label: "LinkedIn",   url: "https://www.linkedin.com/in/wei-jun-sim-179268194/" },
  ],
};
