// All the content of the site lives here. Edit this file, not the pages.
//
//   updated:  date of the last real change (YYYY-MM-DD). It decides what is "new" and what is "older".
//   pinned:   true keeps an old project out of the "Older things" box.
//   paused:   true shows a "paused" label and hides the Open button (for example while a server is down).
//   about + features: when a project has these, it gets its own page.
//   live:     link to a running version (for example on Render)
//   download: link to a file people can download
//   repo:     link to the code on GitHub, when it is public
//   image:    path to a screenshot, shown instead of the coloured block

const projects = [
  {
    name: "Mous",
    text: "A video platform where every moderation decision comes with a written reason.",
    about:
      "Mous is a video-sharing platform built on two rules: the same offence gets the same outcome, " +
      "and nothing happens silently. Every action that changes a video's reach or an account's status " +
      "comes with a written reason, and the person affected always sees it.",
    features: [
      "Videos, channels and subscriptions",
      "Notifications",
      "Reports, with a written moderation policy behind them",
      "Appeals for every moderation action",
      "An admin area for reviewing reports",
    ],
    tags: ["react", "typescript", "express", "prisma"],
    updated: "2026-11-05",
    paused: true,
    live: "",
    download: "",
    repo: "",
    image: "",
  },
  {
    name: "Dömpi",
    text: "A cosy chat app with rooms, friends and moderation you can actually see.",
    about:
      "Dömpi is a chat app for people who find big chat platforms too complicated. " +
      "Instead of servers there are simple rooms, and safety is part of the foundation: " +
      "strangers cannot message you privately, and every ban comes with a reason.",
    features: [
      "Public, group and direct rooms",
      "Real-time messages",
      "Friends, and private messages between friends",
      "Invite friends into group rooms",
      "Report messages and block people",
      "Admins review reports and ban with a written reason",
    ],
    tags: ["react", "socket.io", "prisma"],
    updated: "2026-12-03",
    live: "https://dompi.onrender.com",
    download: "",
    repo: "",
    image: "assets/dompi.png",
  },
  {
    name: "Desktop Pet",
    text: "A quiet little character for your Windows desktop. Notes, reminders, break nudges. Nothing leaves your computer.",
    about:
      "Desktop Pet sits on top of your windows and keeps you company. It keeps your notes, " +
      "reminds you of things, shows which apps you spent time in and tells you when to take a break. " +
      "There are no accounts and no analytics: everything stays on your computer, and the code is open so you can check. " +
      "The app is not code-signed yet, so Windows may show a \"protected your PC\" warning on the first run: choose More info, then Run anyway.",
    features: [
      "Two characters, Spirit and Ember, that follow your cursor and fall asleep when you are away",
      "Notes with search, and reminders that survive a restart",
      "Daily reminders and a soft chime",
      "App usage for today or the last 7 days (only the app name is recorded, never window titles)",
      "Break reminders after a long stretch of work",
      "Optional chat with a local AI through Ollama",
      "Start with Windows",
    ],
    tags: ["electron", "windows", "open source"],
    updated: "2026-12-31",
    live: "",
    download: "https://github.com/PinkGummyBear/desktop-pet/releases/latest",
    repo: "https://github.com/PinkGummyBear/desktop-pet",
  },
  {
    name: "Mochi",
    text: "A local AI companion with memory, a cloned voice and a reactive 3D avatar. Runs offline.",
    about:
      "Mochi is an AI companion with its own personality that runs entirely on your computer. " +
      "It uses Ollama, so there are no API keys and no cloud costs after the first download.",
    features: [
      "A custom personality",
      "Two-tier memory that persists between conversations",
      "Optional cloned voice",
      "Optional 3D avatar that reacts to her tone",
      "Optional screen vision",
      "Works from your phone on the same Wi-Fi",
    ],
    tags: ["python", "ollama"],
    updated: "2026-07-13",
    live: "",
    download: "",
    repo: "",
    image: "",
  },
  {
    name: "Ymail",
    text: "A closed-loop email server with its own webmail and proof-of-work spam protection.",
    about:
      "Ymail is an email server where mail only travels between its own registered users. " +
      "There is no bridge to outside email, which avoids deliverability and IP-reputation problems entirely.",
    features: [
      "Webmail with inbox, compose, reply and trash",
      "Admin dashboard",
      "Proof-of-work (hashcash) against spam",
      "Plaintext, TLS and WebSocket connections",
      "Sets itself up on first run",
    ],
    tags: ["node", "sqlite", "tls"],
    updated: "2026-08-15",
    live: "https://ymailre.onrender.com",
    download: "",
    repo: "https://github.com/PinkGummyBear/YmailRe",
    image: "",
  },
];

const playground = [
  { name: "2048", text: "Soft pink 2048 with a sleepy start screen. Plays in your browser.", tags: ["python", "pygame"], updated: "2027-01-01", live: "https://pinkgummybear.github.io/2048_Game/", download: "", repo: "https://github.com/PinkGummyBear/2048_Game" },
  { name: "Simple Dino", text: "The dino game, even simpler.", tags: ["python"], updated: "2024-02-12", pinned: true, live: "", download: "", repo: "https://github.com/PinkGummyBear/Simple_Dino" },
  { name: "Tic-Tac-Toe", text: "Tic-tac-toe that can run its own server.", tags: ["python"], updated: "2025-05-10", pinned: true, live: "", download: "", repo: "https://github.com/PinkGummyBear/TicTacToe" },
  { name: "Snake", text: "The easiest game to ever make: the snake.", tags: ["javascript"], updated: "2025-02-21", pinned: true, live: "https://snake-1-s6uz.onrender.com", download: "", repo: "" },
  { name: "Snake Multi", text: "Snake, but with other people in the way.", tags: ["node"], updated: "2025-02-27", pinned: true, live: "https://snake-multi.onrender.com", download: "", repo: "" },
  { name: "Chess", text: "Online chess with a small realtime server.", tags: ["python", "socket.io"], updated: "2025-06-16", live: "", download: "", repo: "" },
  { name: "Checkers", text: "Online checkers with a small realtime server.", tags: ["python", "socket.io"], updated: "2025-05-29", live: "", download: "", repo: "" },
  { name: "Visual Novel", text: "A university story you play in the browser, one choice at a time.", tags: ["javascript"], updated: "2025-12-05", pinned: true, live: "", download: "", repo: "https://github.com/PinkGummyBear/novel" },
  { name: "Better Than PNG", text: "My own image format, with true RGBA and a converter.", tags: ["python"], updated: "2026-04-03", live: "", download: "", repo: "" },
  { name: "Arkus", text: "An assistant with camera detection, notes, a file finder and web search.", tags: ["python", "yolov8"], updated: "2025-05-03", live: "", download: "", repo: "" },
  { name: "Own Lang", text: "A tiny programming language with its own lexer.", tags: ["python"], updated: "2025-03-29", live: "", download: "", repo: "" },
  { name: "Integral Solver", text: "A web calculator that solves integrals and draws the graph.", tags: ["flask", "sympy"], updated: "2025-03-25", live: "", download: "", repo: "" },
];