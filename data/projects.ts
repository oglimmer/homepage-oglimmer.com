export interface Project {
  title: string
  text: string
  linkData: [string, string][]
  techList?: string
  // screenshot under public/, e.g. /images/games/foo.jpg (1280x800)
  image?: string
  liveStatus?: { apiUrl: string, pageUrl: string }
}

export const games: Project[] = [
  {
    title: "Shadowrun Crossfire",
    image: "/images/games/shadowrun-crossfire.jpg",
    text: "Lead a crew of shadowrunners through the cooperative deck-building card game, in the browser. Play alone with several runners or invite friends with a link. Pick a race and a role for each runner, play cards to break down obstacles, and spend your Nuyen on better cards at the Black Market. Choose from six missions, from a snack run at the Stuffer Shack to a dragon fight. A guided tutorial teaches the rules. You need a passcode to create a game or start the tutorial, but anyone with a link can join or watch. A Go server holds all the rules and streams each move to a Vue client, and running games survive a restart. The briefing videos were made with AI. The source code is not public, because the original card game is licensed.",
    linkData: [
      ["https://crossfire.oglimmer.com/", "play"],
      ["https://www.youtube.com/watch?v=cnw0UfJFfiE", "video of the old Java version"],
    ],
    techList: "[Go, PostgreSQL, Vue, TypeScript, Pinia, Vite, Playwright, AI, Docker, Helm, Kubernetes]"
  },
  {
    title: "The Bunker",
    image: "/images/games/the-bunker.jpg",
    text: "Dig a home under your house before the world ends, in a pixel-art game for the browser. Buy one load of cement, then dig, build stairs and add rooms. Nuclear war begins when your first room is finished. After that, go up to the ruined city for seeds, parts and lumber, and fight off looters with a shotgun. Turn plain rooms into a farm, a water distillery, a kitchen or a research lab, and build spring guns to survive a raid. Then rescue Rose in a side-scrolling run and bring home a DVD for movie night. Play with the keyboard and mouse or touch, with progress saved in the browser. The game is plain JavaScript on a 2D canvas. The background pictures were made with AI image generation.",
    linkData: [
      ["https://oglimmer.github.io/the-bunker/", "play"],
      ["https://github.com/oglimmer/the-bunker", "source code"]
    ],
    techList: "[JavaScript, Canvas, HTML, CSS, Playwright, AI]"
  },
  {
    title: "Task Force 64 - A Commodore 64 Strategy Game",
    image: "/images/games/task-force-64.jpg",
    text: "Command an aircraft carrier group in a strategy game written for the Commodore 64, playable in the browser. Pick one of three missions: escort tankers through a strait, attack, or defend an island. Buy jets, destroyers and helicopters, then choose a route or plot your own. Hide or show yourself, fire first or wait: radar sees far but gives you away, storms and the night hide you, and one wrong shot can hit civilians. Play with the keyboard, the mouse or touch, in English and German. The game is written in C and assembly, and a tiny C64 emulator in plain JavaScript runs it on the web page. The pictures were made with AI image generation.",
    linkData: [
      ["https://task-force-64.oglimmer.com/", "play"],
      ["https://github.com/oglimmer/task-force-64", "source code"]
    ],
    techList: "[C, Assembly, Commodore 64, JavaScript, Canvas, Web Audio, Python, AI]"
  },
  {
    title: "Die Magie - A Commodore 64 Text Adventure",
    image: "/images/games/die-magie.jpg",
    text: "Something took the magic away, and the world goes grey. Walk into the forest and bring it back in a text adventure written for the Commodore 64, playable in the browser. Pick one of three heroes and type commands like TAKE AXE or TALK TO WITCH. Explore 20 places, each with its own picture, solve puzzles, cast spells and fight with dice. Find the three shards, open the Thorn Tower and face the Hollow King. Your last choice leads to one of two endings. In English and German, with saved games. The game is written in C and assembly, and a tiny C64 emulator in plain JavaScript runs it on the web page. The pictures were made with AI image generation.",
    linkData: [
      ["https://die-magie.oglimmer.com/", "play"],
      ["https://github.com/oglimmer/die-magie", "source code"]
    ],
    techList: "[C, Assembly, Commodore 64, JavaScript, Canvas, Web Audio, Python, AI]"
  },
  {
    title: "Morton Saves the World",
    image: "/images/games/morton.jpg",
    text: "In 1945 a British explorer crash-lands in the Amazon. Run, jump, climb and crawl through a pixel-art platformer in the browser, from the Monglo Temple and an Egyptian pyramid to Falkenstein Castle and a missile base aimed at London. Outrun the boulder, duck under dart traps, time the lasers, stun guards and blow cracked walls with dynamite. Free three captured airmen and poke every red relay to stop the launch. Four chapters of eight rooms each, with checkpoints, limited bullets and TNT. Play with a keyboard, a gamepad or touch. No build step: plain JavaScript, two canvases and synthesized Web Audio.",
    linkData: [
      ["https://oglimmer.github.io/morton-saves-the-world/", "play"],
      ["https://github.com/oglimmer/morton-saves-the-world", "source code"]
    ],
    techList: "[JavaScript, Canvas, Web Audio]"
  },
  {
    title: "Warriors - Operation Iron Dawn",
    image: "/images/games/warriors.jpg",
    text: "Fight through eight missions of a pixel-art run-and-gun in the browser, alone or in online co-op with a friend. Clear each wave, push on to the next checkpoint and take down a boss at the end of every mission. Roll through bullets, throw grenades over barricades, capture jeeps and tanks, free prisoners and stack special weapons up to rank three. In co-op you share lives, charge your partner's grenades and cover each other back to back. Play with a keyboard and mouse, a gamepad or touch. A Node.js server runs the shared world at 60 ticks per second over WebSocket.",
    linkData: [
      ["https://warriors.oglimmer.com/", "play"],
      ["https://github.com/oglimmer/warriors", "source code"]
    ],
    techList: "[JavaScript, Node.js, Canvas, WebSocket, Playwright]"
  },
  {
    title: "Mossvale - A Multiplayer Forest Hunt",
    image: "/images/games/mossvale.jpg",
    text: "Explore an isometric low-poly forest together with other players in the browser. Start at the lodge with an Oak Stick and follow four quests from Mira, Fen and Orin. Hunt Sprout Slimes and Briar Boars, light the sunstones and defeat the Crystal Sentinel in Crystal Hollow. Earn the Dawnblade, Reed Spear and Ember Axe, learn the Sunburst spell and become High Warden. Step out of red circles before monsters strike. Play with a keyboard, a mouse or touch. A Go server runs the world at 20 ticks per second, and Three.js renders meshes built in Blender.",
    linkData: [
      ["https://fantasy.oglimmer.com/", "play"],
      ["https://github.com/oglimmer/browser-mmo", "source code"]
    ],
    techList: "[Go, JavaScript, Three.js, WebGL, WebSocket, Blender, Python]"
  },
  {
    title: "Kickback - A Retro Brick Breaker",
    image: "/images/games/kickback.jpg",
    text: "Bounce the ball with your paddle and clear every brick across three levels. Silver bricks take five hits. Some bricks drop power-ups: Triple splits the ball, Breakthrough smashes through bricks, Auto-fire makes the paddle shoot, and Widen or Shrink change the paddle. You have three lives. Play with a keyboard, a mouse or touch. Plain JavaScript on a 2D canvas with no dependencies. The pixel art is drawn in code, so the whole game fits in one offline HTML file.",
    linkData: [
      ["https://oglimmer.github.io/kickback/", "play"],
      ["https://github.com/oglimmer/kickback", "source code"]
    ],
    techList: "[JavaScript, HTML, Canvas, Web Audio, Node.js, GitHub Pages]"
  },
  {
    title: "Into Nowhere - A Scrolling Space Shooter",
    image: "/images/games/into-nowhere.jpg",
    text: "Fly eight minutes through a giant ship: the outer hull, up the riser, through the foundry, down the shaft and into the inner sanctum. Dodge charging Needles and the electric arcs between Weaver pairs. Every kill drops a coin. Spend them at supply docks on Rapid Fire, Long Shot, bombs or a Coin Magnet. At 7:00 the Warden waits. Play with a keyboard, a controller or touch. Plain JavaScript on a 2D canvas, also as one offline HTML file. The art was made with AI image generation.",
    linkData: [
      ["https://oglimmer.github.io/into-nowhere/", "play"],
      ["https://github.com/oglimmer/into-nowhere", "source code"]
    ],
    techList: "[JavaScript, HTML, Canvas, Web Audio, Node.js, AI, GitHub Pages]"
  },
  {
    title: "Johnny Danger - A Pixel-Art Space Platformer",
    image: "/images/games/johnny-danger.jpg",
    text: "The ship drifts into a black hole. Run, jump, climb and shoot through 12 decks, rescue the stranded crew bots and defeat the Sentinel on the bridge. Each sector adds new tricks: stomp bounces, bomb jumps, double jumps and a dash. Rescued bots unlock suit upgrades, and medals reward clean and fast runs. Play with a keyboard, a controller or touch. Plain JavaScript with no dependencies, also as one offline HTML file. The pixel art was made with AI image generation.",
    linkData: [
      ["https://oglimmer.github.io/johnny-danger/", "play"],
      ["https://github.com/oglimmer/johnny-danger", "source code"]
    ],
    techList: "[JavaScript, HTML, Canvas, Node.js, AI, GitHub Pages]"
  },
  {
    title: "End of the World - An Isometric Twin-Stick Shooter",
    image: "/images/games/end-of-the-world.jpg",
    text: "Survive five waves of the undead in a ruined town, then take down the Rot King. Zombies split into minis, Skitters zigzag, Spitters fly and Brutes charge. Dash through danger, switch between five weapons, chain kills for up to 5x points and pick a perk between waves. Play with a controller, keyboard and mouse, or touch. Three.js and no build step. The monsters were made with AI: Seedream for concept art, Tripo for models and rigs, Blender for the weapons.",
    linkData: [
      ["https://oglimmer.github.io/end-of-the-world/", "play"],
      ["https://github.com/oglimmer/end-of-the-world", "source code"]
    ],
    techList: "[Three.js, WebGL, JavaScript, TypeScript, HTML, AI, Seedream, Tripo, Blender, GitHub Pages]"
  },
  {
    title: "Citybuilder",
    image: "/images/games/citybuilder.jpg",
    text: "A card-based multiplayer board game in 3D. Each month players bid in auctions for building cards such as shops, restaurants or criminal businesses, place them on a shared city and collect rent that depends on the neighbouring lots. The richest player wins. Version 2 is a Go server that pushes each change over Server-Sent Events, and a Three.js client on a floating island with traffic, music and AI-made 3D models.",
    linkData: [
      ["https://cb.oglimmer.com/", "play"],
      ["https://github.com/oglimmer/citybuilder", "source code"],
    ],
    techList: "[Go, Server-Sent Events, Three.js, WebGL, JavaScript, Vite, AI, Seedream, Tripo, Docker, Kubernetes, Helm]"
  },
  {
    title: "Grille-O-Matic - A 3D Fast-Food Kitchen Game",
    image: "/images/games/grille-o-matic.jpg",
    text: "Command a robot in a fast-food kitchen in your browser. Up to five guests order at once. Click a station to send the robot there: it fetches the ingredients, cooks them, builds each meal on a tray and serves it. Commands wait in a queue, so plan ahead. The game logic is plain TypeScript with unit tests, apart from the Three.js scene. All art, 3D models and music were made with AI tools: Seedream for images, Tripo for models.",
    linkData: [
      ["https://grille.oglimmer.com/", "play"],
      ["https://github.com/oglimmer/grille-o-matic", "source code"]
    ],
    techList: "[Three.js, WebGL, TypeScript, Vite, AI, Seedream, Tripo, Blender, Docker, Kubernetes, Helm]"
  },
  {
    title: "Galaxy Taxi - A 3D Space Taxi Game in the Browser",
    image: "/images/games/galaxy-taxi.jpg",
    text: "Fly a little space taxi through a 3D scene and carry passengers between numbered landing pads. Boost up with Space, steer with the arrow keys or WASD while you fly, and touch down slowly or you crash. Each guest's color tells you which pad they want. Fuel runs low, so land on pad 1, the gas station, and pay to fill up. Drag the mouse to look around and use the wheel to zoom. It is one HTML file with Three.js and no build step.",
    linkData: [
      ["https://space.oglimmer.com/", "play"],
      ["https://github.com/oglimmer/galaxy-taxi", "source code"]
    ],
    techList: "[Three.js, WebGL, JavaScript, HTML, GitHub Pages]"
  },
  {
    title: "Sprawl Syndicate - Turn-Based Multiplayer Turf War",
    image: "/images/games/sprawl-syndicate.jpg",
    text: "An online turf war for six bosses on an 8x8 city. Hire crews, take blocks, raid and fight rivals, and keep the police off your back as chaos rises. All humans plan at the same time, then the turn resolves in a fixed order. Empty seats go to computer bosses at four skill levels. Rules follow a 1996 turn-based classic via a clean-room spec, checked by a parity test that replays recorded games roll by roll.",
    linkData: [
      ["https://sprawl.oglimmer.com/", "Web"]
    ],
    techList: "[Go, chi, PostgreSQL, Server-Sent Events, Vue 3, Pinia, TypeScript, Vite, Docker, Kubernetes, Helm]"
  },
  {
    title: "Shadowrun TCG - Digital Card Game in Godot",
    image: "/images/games/shadowrun-tcg.jpg",
    text: "A digital build of the 1997 Shadowrun trading card game, playable solo against an AI, hotseat, or online with up to four players. The headless rules engine records every change as an Action with seeded randomness, so games save, replay, undo and run over the network from one code base. All 500+ printed cards are in, and a full-screen theatre narrates each run. An unofficial, non-commercial fan work.",
    linkData: [
      ["https://srtcg.oglimmer.com/", "Web"]
    ],
    techList: "[Godot 4, GDScript, gdUnit4, WebSocket, Python, Nuxt, Vue, Docker, Kubernetes, Helm]"
  },
  {
    title: "CP2077 TCG - Online Tabletop for a Cyberpunk Card Game",
    image: "/images/games/cp2077-tcg.jpg",
    text: "An online table for playing the Cyberpunk 2077 trading card game with a friend. Two players share one board in real time: drag, flip and rotate cards, move them between hand, board and trash, and roll dice. A deck builder saves decks, hands stay hidden, and each player sees the board from their own side. Works with mouse or iPad touch. An unofficial fan work, not endorsed by CD PROJEKT RED.",
    linkData: [
      ["https://cp-tcg.oglimmer.com/", "Web"]
    ],
    techList: "[Vue 3, Vite, JavaScript, Node.js, Express, Socket.io, WebSocket, Docker, Kubernetes, Helm]"
  },
  {
    title: "Boardwalk Billionaire - Property Trading Board Game",
    image: "/images/games/boardwalk-billionaire.jpg",
    text: "A multiplayer property trading board game for up to four players: humans meet in a lobby and AI opponents fill the empty seats. Buy properties on the 40-space board, collect rent, build houses and hotels, take mortgages, trade with other players and draw from 13 kinds of fortune cards until one player is left standing. A Spring Boot backend keeps all players in sync over WebSocket (STOMP).",
    linkData: [
      ["https://boardwalk-billionaire.oglimmer.com/", "play"],
      ["https://github.com/oglimmer/boardwalk-billionaire", "source code"]
    ],
    techList: "[Vue 3, TypeScript, Pinia, Vite, Java, Docker, Kubernetes]"
  },
  {
    title: "Cybernight - Multiplayer Card Game",
    image: "/images/games/cybernight.jpg",
    text: "A cyberpunk deck-building card game for several players. As a fixer you buy cards from a shared market, recruit runners with combat, stealth, cyber and overcome skills, equip them and send them on multi-step jobs for cash and fame, while rising alert taxes your earnings. Turns build up over time and run out after 250; in Idle Mode players drop in and out, while Table Mode passes spent turns to rivals.",
    linkData: [
      ["https://cybernight.oglimmer.com", "Web"]
    ],
    techList: "[Vue, TypeScript, Java, Spring, JPA]"
  },
  {
    title: "Code Your Restaurant",
    image: "/images/games/code-your-restaurant.jpg",
    text: "An online multiplayer coding game: write the management logic of a restaurant chain in JavaScript and compete against all other players in a simulated year every 15 minutes. Your code leases property, hires waiters and chefs, buys ingredients and sets menu prices, while guests pick restaurants weighted by appeal. You write modern JavaScript in a Monaco editor (the editor from VS Code), and it runs on GraalJS inside a sandboxed Java engine. The web app is Spring Boot, rules are Groovy scripts, data lives in CouchDB.",
    linkData: [
      ["https://www.codeyourrestaurant.com/", "play"],
      ["https://github.com/oglimmer/cyc", "source code"],
    ],
    techList: "[Java 21, Spring Boot, GraalJS, JavaScript, Monaco, Groovy, CouchDB, Maven, Docker, Helm, Kubernetes]"
  },
  {
    title: "Junta Online",
    image: "/images/games/junta-online.jpg",
    text: "Lead a powerful family in a banana republic, in a browser game for 4 to 7 players based on the classic board game. Vote on the budget, pay bribes, plot assassinations and take power with a coup, fought district by district on a map of the capital with 3D landmarks. The family with the most money in its Swiss bank account wins. Play at your own pace: each player gets a private link by email, and there is a chat for secret deals. You need a passcode to start a new game.",
    linkData: [
      ["https://www.junta-online.net/", "play"],
    ],
    techList: "[Go, PostgreSQL, React, TypeScript, Vite, Three.js, WebGL, OpenAPI, Playwright, Docker, Helm, Kubernetes]"
  },
  {
    title: "Yet Another Tower Defense Game",
    image: "/images/games/tower-defense.jpg",
    text: "A two-player fantasy combat game on a 19x9 hex grid. Each side deploys swordsmen, an archer, a wizard and a ram, which march along three roads toward a central castle, fighting ranged and melee battles; whoever holds the castle alone after ten rounds wins. Play a friend or a computer opponent, with live updates over WebSockets. A built-in MCP server with OAuth lets AI clients like Claude create, join and play games. One small Go binary with the web client embedded; the pixel art was made with AI image generation.",
    linkData: [
      ["https://td.oglimmer.com/", "play"],
      ["https://github.com/oglimmer/yatdg", "source code"],
    ],
    techList: "[Go, WebSocket, JavaScript, MCP, OAuth 2.0, Docker, Helm, Kubernetes]"
  },
  {
    title: "Grid Game One",
    image: "/images/games/grid-game-one.jpg",
    text: "A hex-based, no-luck, kinda-turn-based strategy game for two players on a 10x10 hex board. Each of the 5 turns has a draft, deploy and combat/move phase; infantry, tanks, airborne, helicopters and artillery get fortify, move, support or bombard commands that resolve simultaneously. Earn points by holding enemy cities and winning battles. Play the built-in AI, host or join a public multiplayer game with an invite link, or learn in the tutorial and field manual. Spring Boot backend with WebSocket sync to an SVG board; the artwork was made with AI image generation.",
    linkData: [
      ["https://ggo.oglimmer.com/", "play"],
      ["https://github.com/oglimmer/ggo", "source code"],
    ],
    techList: "[Java 21, Spring Boot, WebSocket, Thymeleaf, JavaScript, SVG, MariaDB, Maven, Docker]"
  },
  {
    title: "Simple Card Game",
    image: "/images/games/simple-card-game.jpg",
    text: "A game of deduction and deception for 2 to 4 players, played on Discord. Each player holds one card, draws a second every turn and must play one of the two; eight card types (Target, Spy, Fight, Protect, Replace, Change, High Val, Win) come from a 10-card stack. Type /scg in a channel and pick the other players; on your turn the bot sends you a DM with one button per card, and dropdowns ask for a target when a card needs one. The bot draws the cards as images. Spring Boot with JDA, plus a rules page in English and German.",
    linkData: [
      ["https://scg.oglimmer.com/", "play"],
      ["https://github.com/oglimmer/scg", "source code"],
    ],
    techList: "[Java 25, Spring Boot, JDA, Discord, Thymeleaf, Maven, Docker, Helm, Kubernetes]"
  },
  {
    title: "Online card game environment",
    image: "/images/games/online-card-game.jpg",
    text: "Lets you play the SWCCG and SWLCG card games online in the browser. Players share a virtual table where they move, flip, rotate and highlight cards, shuffle and search decks, draw to hand and adjust counters, with SWLCG extras like the Balance of the Force and the Death Star dial. Decks come from the deck builders through a shared login. Java server using Java-WebSocket, Dojo Toolkit client, CouchDB storage.",
    linkData: [
      ["https://bcg.oglimmer.com/", "web"],
      ["https://github.com/oglimmer/onlinecardgameassistance", "source code"],
    ],
    techList: "[HTML5 (Websockets via Java-WebSocket), Dojo Toolkit, CouchDB, Java/Groovy]"
  },
]

export const projects: Project[] = [
  {
    title: "Talk to Diagram - Explain Out Loud, Get a Diagram",
    text: "Explain something out loud and watch it turn into a diagram. The browser records your microphone, Whisper transcribes it every five seconds, and on a button press Claude turns the transcript into nodes and edges, or updates the diagram that is already there. Drag, connect, rename and re-layout nodes, then hide the side panel to present. No database: export and import JSON, or save a PNG. A shared access code guards the API.",
    linkData: [
      ["https://talk-to-diagram.oglimmer.com/", "Web"],
      ["https://github.com/oglimmer/talk-to-diagram", "source code"]
    ],
    techList: "[Go, Claude API, Whisper, AI, Vue 3, Vue Flow, elkjs, TypeScript, Vite, Docker, Kubernetes, Helm, ArgoCD]"
  },
  {
    title: "Sound Recorder - Record Any App or Output Device on macOS",
    text: "A native macOS app that records what one app or output device plays, for example a Zoom call, plus your mic, straight to WAV. No virtual audio driver: it uses Core Audio process taps via catap. Then Voice-2-Text with local AI: Qwen3-ASR writes the transcript on your Mac and a local speaker model tells who said what. Optional: Claude fixes names, writes meeting notes and files each meeting in a searchable archive.",
    linkData: [
      ["https://oglimmer.github.io/sound-recorder/", "Web"],
      ["https://github.com/oglimmer/sound-recorder", "source code"]
    ],
    techList: "[Swift, SwiftUI, Core Audio, Python, catap, Local AI, Qwen3-ASR, Voice-2-Text, Claude Code, macOS]"
  },
  {
    title: "Time Tells - Shareable Timelines of How Things Evolved",
    text: "Build timelines of how something changed over time: history, products, ideas. Each event has a date, a short Markdown summary, an optional image and an optional full story of text and image blocks. Images come from upload, paste or a URL and are kept in Postgres. Each timeline gets a public, vertically scrolling page. A built-in MCP server with its own OAuth lets Claude create and edit timelines for you.",
    linkData: [
      ["https://history.oglimmer.com/", "Web"],
      ["https://github.com/oglimmer/time-tells", "source code"]
    ],
    techList: "[Go, chi, pgx, PostgreSQL, OIDC, MCP, OAuth 2.1, Vue 3, Vite, Docker, Kubernetes, Helm]"
  },
  {
    title: "Wisp - Folder-Based Markdown Note Editor",
    text: "A macOS Markdown editor with Claude wired in: type a thought and Claude works out which note it belongs in, showing a diff you approve before anything is written. Ask a question and it answers from the vault alone, citing every file it read. Pasted screenshots get a written description. Notes stay plain Markdown in a folder you pick, and Wisp shells out to the claude CLI under your own account.",
    linkData: [
      ["https://oglimmer.github.io/wisp-homepage/", "Web"],
      ["https://github.com/oglimmer/wisp", "source code"]
    ],
    techList: "[Electron, JavaScript, Node.js, Claude CLI, AI, electron-builder, Homebrew, macOS, GitHub Actions]"
  },
  {
    title: "Registry Cleaner - Docker Registry Retention & GC",
    text: "A Helm chart deploying a Kubernetes CronJob that keeps a Docker Registry v2 lean: it prunes old manifests per a configurable retention policy, then runs registry garbage-collect to reclaim disk. An optional viewer (a single distroless Go binary talking to the Kubernetes API) shows live inventory, a dry-run preview of what the next run would prune, last-run status, and an inline policy editor.",
    linkData: [
      ["https://registry-cleaner.oglimmer.com/", "Web"],
      ["https://github.com/oglimmer/registry-cleaner", "source code"]
    ],
    techList: "[Go, HTML, Shell, Helm, Kubernetes, CronJob, distroless, Docker]"
  },
  {
    title: "ID5 IRL Attendance App",
    text: "A web app for collecting attendee information ahead of company offsites. Admins configure an event once; employees sign in with Google SSO and submit attendance and travel details through a form with conditional logic. The app tracks non-responders, sends invitations and time-zone-aware reminders over email or Slack, logs all activity in a filterable timeline, and exports responses.",
    linkData: [
      ["https://irl-planner.oglimmer.com/", "Web"],
      ["https://github.com/oglimmer/irl-planner-pro", "source code"]
    ],
    techList: "[Go, Vue, TypeScript, Shell, CSS, Go Template]"
  },
  {
    title: "Coding Agent - Self-Service Feature Development Platform",
    text: "Self-service platform where authenticated users request features against configured GitHub repositories and an autonomous coding agent implements them end-to-end — with tests — opens a pull request, waits for the repository's GitHub Action review, and fixes the findings. It then auto-merges the approved PR, or — if the requester turns auto-merge off — stops at an approved, green PR and leaves the final merge to a human.",
    linkData: [
      ["https://coding-agent.oglimmer.com/", "Web"],
      ["https://github.com/oglimmer/coding-agent", "source code"]
    ],
    techList: "[Go, Shell, Vue, TypeScript, Docker, CSS]"
  },
  {
    title: "Trivia - Real-Time Multiplayer Trivia Game",
    text: "A mobile-first, real-time trivia game: players upload a photo and a question, the host runs the round, everyone answers live over WebSocket, and scores end in a podium finish. Points are a base per question type plus a time bonus. A Company Consensus mode has teams guess the most popular survey answer instead; games can have a scheduled start, and magic-link email login lets players rejoin from any device.",
    linkData: [
      ["https://trivia.oglimmer.com/", "play"],
      ["https://github.com/oglimmer/trivia", "source code"]
    ],
    techList: "[Vue 3, TypeScript, Vite, Pinia, Go, chi, gorilla/websocket, pgx, Postgres, Docker, Kubernetes, Helm]"
  },
  {
    title: "Plugin Skill Hosting - Claude Code Plugin Marketplace",
    text: "A self-hosted, token-gated Claude Code plugin marketplace for organizations to share plugins and skills. Authors edit skills in the web UI or a built-in MCP server; each change is committed from Postgres into a bare git repo served over smart HTTP, so it reaches every Claude Code user in the org at once. Versions bump automatically, deletes are soft, and an optional audit checks skills via the Anthropic API.",
    linkData: [
      ["https://ai-plugins.oglimmer.com/", "Web"],
      ["https://github.com/oglimmer/plugin-skill-hosting", "source code"]
    ],
    techList: "[Go 1.25, chi, gitkit, MCP, Vue 3, TypeScript, Vite, Pinia, Postgres 16, nginx, Docker, Kubernetes, Helm]"
  },
  {
    title: "NIST Randomness Beacon - Verifiable Dice Rolls",
    text: "A single-page Vue 3 app, no build step, that turns a public NIST beacon pulse plus a user-chosen seed like '6d6' or 'label#2d20' into a SHA-256 hash and maps it to fair dice rolls, with rejection sampling so every face is equally likely. The pulse does not exist before the draw and is archived and signed by NIST after it, so anyone can re-fetch it and recompute the hash to verify the result, no trust required.",
    linkData: [
      ["https://oglimmer.github.io/nist-random/", "Web"],
      ["https://github.com/oglimmer/nist-random", "source code"]
    ],
    techList: "[Vue 3, Web Crypto API, SHA-256, NIST Beacon, GitHub Pages]"
  },
  {
    title: "Video Nicer - Video to MP4 Converter for macOS",
    text: "A native SwiftUI app for macOS that converts WebM, MOV, AVI, WMV and MPEG files to MP4 with ffmpeg: H.264 at CRF 23, AAC audio at 192 kbps and the faststart flag for web streaming, with the output saved next to the original. Drop a file on the window, use 'Open With', or right-click it in Finder, where a Finder extension adds 'Convert to MP4' that opens the app, converts and closes it again.",
    linkData: [
      ["https://github.com/oglimmer/macos-webpm-video-convert", "source code"]
    ],
    techList: "[Swift, SwiftUI, macOS, ffmpeg, Homebrew]"
  },
  {
    title: "Coffee Diary - Espresso Brewing Tracker",
    text: "A web app for espresso enthusiasts to record beans, equipment, brewing parameters and tasting notes. Each diary entry logs temperature, grind size, input and output weight, brew time, a 1 to 5 star rating and notes, and entries can be filtered by coffee, sieve, date or rating. Beans and sieves are kept as a personal inventory, each account sees only its own data, and sign-in runs through OIDC.",
    linkData: [
      ["https://coffee.oglimmer.com/", "Web"],
      ["https://github.com/oglimmer/coffee-diary", "source code"]
    ],
    techList: "[Spring Boot, Java 21, Vue 3, TypeScript, MariaDB, Flyway, Docker, Kubernetes, Helm]"
  },
  {
    title: "Easy Host K8s - Simple Web Content Hosting",
    text: "A simple web content hosting service: upload HTML or a ZIP of files through the web UI, the REST API or a built-in MCP server, and each upload is served on its own URL. Content can be locked with a passphrase: its files are then encrypted at rest with Argon2id and XChaCha20-Poly1305, and visitors must enter it first. The MCP endpoint has its own OAuth 2.1 server, so AI clients connect with just the URL.",
    linkData: [
      ["https://content.oglimmer.com/login", "Web"],
      ["https://github.com/oglimmer/easy-host-k8s", "source code"]
    ],
    techList: "[Spring Boot, Java 21, MariaDB, Flyway, Thymeleaf, Docker, Kubernetes, Helm]"
  },
  {
    title: "git-ls - Git-Aware Directory Listing",
    text: "A Python command-line tool that lists the subdirectories of a folder like 'ls -l', plus a git status column. For each repo it runs 'git status --porcelain' and shows counts of staged changes, unstaged modifications and untracked files next to permissions and modification times; clean repos are green, repos with changes yellow, and folders that are not repos get a dash. Installs via a Homebrew tap.",
    linkData: [
      ["https://github.com/oglimmer/git-ls", "source code"]
    ],
    techList: "[Python, Git, CLI]"
  },
  {
    title: "zed-crypt - Transparent Encryption for Zed Editor",
    text: "A small Go CLI that adds transparent encryption to the Zed editor: edit .cpt files as plaintext while they stay encrypted on disk. 'zed-crypt edit' decrypts the file to a temporary directory, opens it with 'zed --wait', checks for changes every 500 ms, re-encrypts on each save and removes the temp file when Zed closes the buffer. Files use the ccrypt format, so the ccrypt CLI can still read them.",
    linkData: [
      ["https://github.com/oglimmer/zed-crypt", "source code"]
    ],
    techList: "[Go, Zed, ccrypt, Homebrew]"
  },
  {
    title: "git-llm - AI Commit Message Helper",
    text: "A Git extension that writes commit messages with AI, using Simon Willison's llm CLI or Claude Code in headless mode. Stage your changes and run 'git llm': it sends the staged diff, the file list and the last five commit messages so the result matches the repo's style, then lets you commit, edit or abort. Flags pick the backend and model or skip the prompt, and it warns when a diff runs past 5,000 lines.",
    linkData: [
      ["https://github.com/oglimmer/git-llm-commit-message-helper", "source code"]
    ],
    techList: "[Shell, Git, LLM, AI]"
  },
  {
    title: "Coffee Kcal Calculator",
    text: "A small web app that calculates the calories in a coffee drink. Enter grams of milk, cream, oat milk, sugar and vanilla pea drink, and it adds them up from fixed per-gram values (0.67 kcal for milk, 3.87 for sugar, for example) into one total that updates as you type. The interface comes in six languages, English, German, French, Spanish, Japanese and Korean, and it runs entirely in the browser on GitHub Pages.",
    linkData: [
      ["https://oglimmer.github.io/coffee-kcal-calc/", "Web"],
      ["https://github.com/oglimmer/coffee-kcal-calc/", "source code"]
    ],
    techList: "[Vue 3, TypeScript, Vite]"
  },
  {
    title: "Picz2 - Image Sharing System",
    text: "A private photo and video gallery for vacation memories, shared with friends by link instead of social media; viewers need no account. Slideshows can carry recorded audio narration. The iOS app syncs in the background over TUS resumable uploads, a worker pod builds thumbnails and HEIC and video derivatives, and each album is stored in S3: the instance's MinIO under a per-user quota, or your own bucket.",
    linkData: [
      ["https://picz2.oglimmer.com/", "Web"],
      ["https://github.com/oglimmer/picz2", "source code"]
    ],
    techList: "[Java, Spring, JPA, Vue.js, iOS, Swift]"
  },
  {
    title: "Video-Msg - Screen Recording Platform",
    text: "A browser tool for sending screen recordings with spoken commentary. It captures the screen with getDisplayMedia, mixes system audio and microphone via the Web Audio API, records with MediaRecorder, shows a preview, then uploads and hands back a share link. A Go backend (chi, MariaDB) re-encodes each video to VP9/Opus WebM with ffmpeg and streams it with range requests; it replaced the original Spring Boot API.",
    linkData: [
      ["https://vmsg.oglimmer.com/", "Web"],
      ["https://github.com/oglimmer/video-msg", "source code"]
    ],
    techList: "[Vue 3, TypeScript, Vite, Pinia, Spring Boot, Java 21, MariaDB]"
  },
  {
    title: "Status Tacos - HTTP Monitoring & Alerting",
    text: "Calls your URLs every 15 seconds to 1 hour and alerts by email, webhook, Microsoft Teams or iPhone push when one goes down, plus the all-clear when it is back. Up rules match a status code or body regex or a Prometheus metric range. A dashboard shows uptime for 24 hours to 90 days, each tenant gets a branded public status page, Grafana reads it as a data source, and a peer server confirms outages.",
    linkData: [
      ["https://tacos.oglimmer.com/", "Web"],
      ["https://github.com/oglimmer/status-tacos/", "source code"]
    ],
    techList: "[Java, Spring Boot, JPA, Vue.js]",
    liveStatus: {
      apiUrl: "https://tacos.oglimmer.com/api/v1/public/oliz/status",
      pageUrl: "https://tacos.oglimmer.com/oliz/status"
    }
  },
  {
    title: "Deep Digest RSS - AI-Powered News Reader",
    text: "An RSS reader that reads the articles first: the Spring Boot backend polls feeds and queues new items, and a Python scraper downloads each full page and has an LLM (OpenAI, e.g. gpt-4o-mini) write a summary and an interest score. The Vue frontend sorts the day's news into morning, afternoon and night, with voting. A daily digest goes to Discord, and an MCP server behind OAuth 2.1 lets AI agents search the news.",
    linkData: [
      ["https://news.oglimmer.com/", "Web"],
      ["https://github.com/oglimmer/deep-digest-rss/", "source code"]
    ],
    techList: "[Java, Spring Boot, AI, LLM, RSS]"
  },
  {
    title: "Renovate Initializr - an easy way to start with Renovate Bot",
    text: "A web app that builds a best-practice renovate.json without reading the entire Renovate docs: pick schedule, timezone, PR limits, automerge and grouping per package manager, watch the JSON update live, and download it. A Spring Boot backend asks DeepSeek for feedback on the config, a GET endpoint returns the same JSON for curl and CI, and a dashboard compares the configs of your GitHub or GitLab repos.",
    linkData: [
      ["https://renovate.oglimmer.com", "Web"],
      ["https://github.com/oglimmer/start-renovate", "source code"]
    ],
    techList: "[Vue.js, Renovate Bot, Dependency Management]"
  },
  {
    title: "Recipes - Recipe Collection Website",
    text: "A static Nuxt 4 site with nine recipes: American food rebuilt from what a German supermarket stocks, next to German dishes like Buletten. Each recipe is filed by origin (e.g. 'US → DE'), by the heat it asks of the pan and by its one non-negotiable rule. Quantities are stored as metric/US pairs, so one switch rewrites every amount. Text switches between English and German, and pushes deploy to GitHub Pages.",
    linkData: [
      ["https://oglimmer.github.io/recipes/", "Web"],
      ["https://github.com/oglimmer/recipes/", "source code"]
    ],
    techList: "[Nuxt 4, Vue 3, Tailwind CSS, TypeScript, GitHub Actions]"
  },
  {
    title: "Traefik OIDC Auth Plugin",
    text: "A Traefik v3 middleware plugin that puts OpenID Connect login in front of any route. It discovers the provider's endpoints (with a local fallback file), handles callback and logout, verifies RS256 ID tokens against the JWKS, and refreshes access tokens silently within a fixed session length. Access can be limited to listed emails or groups, Basic Auth works as an alternative, and sessions live in memory or Redis.",
    linkData: [
      ["https://github.com/oglimmer/traefik-plugin-auth-oidc", "source code"]
    ],
    techList: "[Go, Traefik, Plugin, OIDC, OAuth2]"
  },
  {
    title: "Spring REST API tutorial",
    text: "A beginner tutorial in eight chapters that builds the dice game Kniffel as a Spring Boot REST API; basic programming skills in any language are enough. It starts with installing Java, an IDE and Docker and a project from start.spring.io, then adds REST endpoints, Swagger and service layers, curl, Postman and a small Vue client, tests and HTTP status codes, and Postgres via Spring Data JPA.",
    linkData: [["https://github.com/oglimmer/java-spring-boot-class/", "Read the tutorial"]],
    techList: "[Spring, Java, REST, Vue, Bash, JPA, Postgres, Docker]"
  },
  {
    title: "Picture Sharing Z",
    text: "A SwiftUI iPhone app for sharing vacation photos. You log in via OAuth2 against Keycloak, create albums, pick photos with PhotosPicker and upload them, then send the album link through the share sheet or open it at picz.oglimmer.com. Albums can be split into sections with descriptions and carry a MapKit map whose position you save. The Spring Boot backend reads EXIF data and resizes images in a job queue.",
    linkData: [
      ["https://picz.oglimmer.com", "Web"],
      ["https://apps.apple.com/app/picture-sharing-z/id6462514741", "App Store"]
    ],
    techList: "[iOS, Swift, SwiftUI, MapKit, OAuth]"
  },
  {
    title: "perf-test - System Performance Benchmarking Tool",
    text: "A Go command-line tool that loads a machine until Ctrl+C and prints CPU and disk throughput every few seconds. CPU threads (cores minus one by default) count the primes up to 10 million in a loop and report primes per second. The disk test allocates up to 90% of available memory (from /proc/meminfo or vm_stat) in 100 MB chunks, writes it as random data to a temp file, reads it back and reports MB/s.",
    linkData: [
      ["https://github.com/oglimmer/perf-test", "source code"]
    ],
    techList: "[Go]"
  },
  {
    title: "Karel the Bot",
    text: "A Karel the Robot engine in plain JavaScript, with a browser UI and a Node CLI. Programs use a small language: move, turnleft, pickup and drop, if/else, repeat n-times or until a condition, and learn to define new commands. A hand-written tokenizer and AST builder run them on a grid with walls, packages and a house; conditions test walls, direction, home and random. The Vue web UI animates a pixel-art robot.",
    linkData: [
      ["https://oglimmer.github.io/karel-robot-js/", "play"],
      ["https://github.com/oglimmer/karel-robot-js", "source code"]
    ],
    techList: "[JavaScript, Vue, Scripting-Engine, AST]"
  },
  {
    title: "Discord Bot for BlackJack",
    text: "A Discord bot for playing BlackJack with friends through slash commands: /play places a bet from $1 to $1000, /hit, /stand, /double, /split and /insurance play the hand, and /score and /highscore show the standings. The TypeScript bot (discord.js) has no game rules of its own; it calls the BlackJack REST API and keeps each user's player, deck and bet ids in SQLite. Terraform deploys it to AWS ECS Fargate.",
    linkData: [
      ["https://discord.gg/FwDFmBtFmr", "Join Discord"],
      ["https://github.com/oglimmer/discord-bot-bj", "source code"],
      ["https://github.com/oglimmer/discord-bot-bj-aws", "terraform for aws"]
    ],
    techList: "[TypeScript, Nodejs, Terraform, AWS, Husky, sqlite]"
  },
  {
    title: "OCPP Chargepoint Simulator",
    text: "A scriptable OCPP 1.6J chargepoint simulator in TypeScript, built to make the protocol easy to learn without hiding details. Run it in batch mode with a JavaScript file that boots, authorizes and runs charging sessions, or drive it via a REST API with a Vue HTML frontend. Supports ws:// and wss:// with mTLS client certificates, FTP diagnostics uploads, firmware updates and CSR signing from the 1.6 security profile.",
    linkData: [["https://github.com/oglimmer/scriptable-ocpp-chargepoint-simulator", "source code"]],
    techList: "[TypeScript, Nodejs, Websockets, OCPP, FTP]"
  },
  {
    title: "Simple Build Server",
    text: "A lightweight, containerized build server in Go that replaced an older Apache/CGI/bash setup. Builds start instantly via API or a Bootstrap dashboard, and a new trigger cancels any running build of the same app. Each app is a folder with a build.sh and optional test.sh; the server keeps their logs and JSON build state. The API uses bearer tokens, the dashboard Basic Auth, both bcrypt-hashed, and it runs as non-root.",
    linkData: [
      ["https://github.com/oglimmer/simple-build-server", "source code"],
      ["/blog/rewriting-simple-build-server-in-go", "blog post"]
    ],
    techList: "[Go, Docker, REST API, Bootstrap]"
  },
  {
    title: "Linky",
    text: "A bookmark manager for organizing, searching and tracking web links, with hierarchical tags, MariaDB full-text search and RSS feed monitoring. New links get title, favicon and system tags resolved automatically. A Go backend serves a Vue 3 SPA with OIDC login, and an MCP endpoint with its own OAuth 2.1 server lets AI clients search, create and tag bookmarks. A Firefox extension archives pages via Linky.",
    linkData: [
      ["https://www.linky1.com", "go to linky"],
      ["https://github.com/oglimmer/linky", "source code"]],
    techList: "[Vue 3, TypeScript, Tailwind CSS, Pinia, Go, MariaDB, Docker, Helm]"
  },
  {
    title: "BlackJack REST API / JavaScript playground",
    text: "A BlackJack game served as a REST API in C++20 with oat++, with Swagger/OpenAPI docs and a highscore list. Clients create a player and a 6-deck shoe, then bet, hit, stand, double, split or take insurance via HTTP; a bash script plays it with curl and jq. The browser playground uses the Ace editor and a generated JavaScript client: write bet() and command() functions, run 100 rounds or forever, watch the stats.",
    linkData: [
      ["https://bj.oglimmer.com/", "play"],
      ["https://github.com/oglimmer/blackjack-rest-api", "source code"],
    ],
    techList: "[c++20, oat++, cmake, bash-scripting, Dockerfile, github-action, swagger/OpenAPI, JavaScript, Ace]"
  },
  {
    title: "Mathematical Function parser library (C++) and REST API",
    text: "A C++20 library parsing and resolving mathematical functions like 'sin(pi)*3^(2+1)': + - * / ^ and parentheses, sqrt, log, logten, sin, cos, tan and their inverses, the constants pi and e, and named variables. A finite state machine tokenizes the input into an AST that is then evaluated. Built with CMake, Conan and doctest; a separate oat++ REST API with Swagger docs offers it to the public internet.",
    linkData: [
      ["https://math.oglimmer.com/", "web ui"],
      ["https://github.com/oglimmer/math_parser_cpp", "parser code"],
      ["https://github.com/oglimmer/math-parser-rest-api", "api code"]
    ],
    techList: "[c++20, oat++, cmake, conan, doctest, Dockerfile, github-action, swagger/OpenAPI, FSM, AST]"
  },
  {
    title: "Mathematical Function parser library (Java)",
    text: "A Java library parsing and resolving mathematical functions like 'sin(pi)*3^(2+1)'. It handles + - * / ^ and parentheses, sqrt, log (base 2), logten, sin, cos, tan, asin, acos and atan, the constants pi and e, and any variable name, with values passed as arguments. It ships its own generic finite state machine framework that drives the lexical analysis; the tokens are then turned into an AST and evaluated.",
    linkData: [
      ["https://github.com/oglimmer/math-parser", "source code"],
    ],
    techList: "[Java, github-action, FSM, AST]"
  },
  {
    title: "Lunchy",
    text: "A corporate lunch information system that keeps track of lunch locations near offices. Each community gets its own subdomain with offices, tagged locations, pictures and reviews that record rating, travel and on-site time. A finder suggests where to eat today by tags, lunch partners, maximum turnaround time and minimum rating, or picks a random spot. Java with Jersey, jOOQ, Liquibase and MySQL; AngularJS frontend.",
    linkData: [
      ["https://lunchylunch.com/", "go to lunchy"],
      ["https://lunchylunch.com/", "source code"],
    ],
    techList: "[Java8, maven, Jooq, Liquibase, AngularJS, Boostrap, Jersey, Lombok, Webjars]"
  },
  {
    title: "Told you so!",
    text: "A web app to document predictions with tamper-proof timestamps, preserving evidence of your foresight. Write down what nobody believes yet; the server stores it with an unmodifiable creation date and returns a permanent link. Registered users also get the link by email and can AES-encrypt an entry so only they can read it until they reveal it. Built with Java, JSF and Bootstrap 5 on CouchDB, with sessions in Redis.",
    linkData: [
      ["https://toldyouso.oglimmer.com/", "web"],
      ["https://github.com/oglimmer/toldyouso", "source code"],
    ],
    techList: "[Java, JSF, Bootstrap 5, CouchDB, Redis, Docker, Kubernetes]"
  },
  {
    title: "SWLCG Deck Builder",
    text: "An alternative approach to Star Wars LCG deck building: instead of single cards you pick an affiliation and at least 10 objective card blocks from the Core Set and Desolation of Hoth. Live statistics show play cost, force icons, resources, damage capacity, card types and combat icons, and the finished deck downloads as an OCTGN .o8d file. Accounts and saved decks live in CouchDB; Groovy server, jQuery UI.",
    linkData: [
      ["https://swlcg.oglimmer.com/", "web"],
      ["https://github.com/oglimmer/deckbuilderswlcg", "source code"],
    ],
    techList: "[HTML, jQuery, CouchDB, Groovy]"
  },
  {
    title: "SWCCG Deck Builder",
    text: "A web based approach to Star Wars CCG deck building. Pick the Light or Dark side, then add cards with a left-click and remove them with a middle- or shift-click until the deck holds exactly the 60 cards it needs to be valid. Cards are grouped by set and by type (character, starship, location, interrupt and more); a Groovy script converts tab-separated card lists to JSON. Accounts and decks are stored in CouchDB.",
    linkData: [
      ["https://github.com/oglimmer/deckbuilderswccg", "source code"],
    ],
    techList: "[HTML, jQuery, CouchDB, Groovy]"
  },
]

export const legacyProjects: Project[] = [
  {
    title: "podcast-human-syncer",
    text: "Helps with 'who is talking' and 'who wants to talk next / now' for podcasts recorded without video. Participants join a named room and press 'I'm next', 'NOW!!!', 'I took over' or 'I want to finish'; everyone sees the current and queued speaker as profile pictures or animated GIFs, plus talk time per person and short chat lines. Svelte / Sapper frontend, Node.js server with Socket.IO and Redis holding the room state.",
    linkData: [
      ["https://github.com/oglimmer/podcast-human-syncer", "source code"],
    ],
    techList: "[JavaScript, ES6, Node.js, Svelte / Sapper]"
  },
  {
    title: "UASparser",
    text: "The Java side for user agent analysis: a library that matches user agent strings against the user-agent-string.info database and returns browser, operating system, device and robot details. It offers thread-safe, faster multithreaded and single-threaded (Hadoop-friendly) parsers and is published on Maven Central. The legacy git repo's initial code was provided by me, see the @author tag in the source ;)",
    linkData: [
      ["https://github.com/chetan/UASparser", "source code"],
    ],
    techList: "[Java]"
  },
  {
    title: "Experimental binary store",
    text: "A binary store server, called ifcdb - 'infrequently changed data database'. It stores byte data under string ids through a plain HTTP API (GET, POST, DELETE), keeps the bytes on the file system and the index in MySQL via Hibernate or JDBC. A janitor thread archives and compresses the stored files; two instances run behind HAProxy for fail-over and load-balancing, with JMX MBeans exposing statistics.",
    linkData: [
      ["https://github.com/oglimmer/ifcdb", "source code"],
    ],
    techList: "[Java7, maven, JBoss-Weld, Hibernate]"
  },
  {
    title: "jFindPlus",
    text: "A command-line utility to search for class files inside JAR, EAR, and WAR archives. Lists all classes, detects duplicate classes across multiple archives, and compares two JAR files for differences in names, sizes and CRC content. Class and jar names can be filtered by substring or regex, inner classes are optional, and it installs via a Homebrew tap or builds into a single jar with Java 17.",
    linkData: [
      ["https://github.com/oglimmer/jfindplus", "source code"],
    ],
    techList: "[Java 17, Maven, Homebrew]"
  },
  {
    title: "fulgens",
    text: "A build, local deploy and run script generator. A declarative Fulgensfile.js lists a project's components (Maven builds, Java, Node and shell processes, Tomcat, MySQL, CouchDB, Redis) and fulgens turns it into one bash script that builds, deploys and starts everything locally or in Docker, optionally inside a Vagrant box. It also documents and limits the Java and Docker versions used. Installed from npm.",
    linkData: [
      ["/blog/fulgens-build-deploy-script-generator", "blog post"],
      ["https://github.com/oglimmer/fulgens", "source code"],
      ["http://npmjs.com/package/fulgens", "npm repo"],
    ],
    techList: "[JavaScript, ES6, Node.js, Npm Registry, Bash, Docker, Vagrant]"
  },
  {
    title: "oglimmer-commons",
    text: "Prevent boilerplate code for random strings and names, SPI-based slf4j configuration, sophisticated property files, human readable representation of date differences and getting attributes from MANIFEST.FM files. Property files are JSON, reload on change and merge classpath with external files; the logback setup looks at a system property, then /etc, then the classpath. Available on Maven Central.",
    linkData: [
      ["https://github.com/oglimmer/utils", "source code"],
      ["https://search.maven.org/artifact/de.oglimmer.utils/common-utils", "maven central"],
    ],
    techList: "[Java8, maven, Lombok]"
  },
]

// Helper function to parse tech list string
export function parseTechList(techList?: string): string[] {
  if (!techList) return []
  // Remove brackets and split by comma
  return techList
    .replace(/^\[|\]$/g, '')
    .split(',')
    .map(tech => tech.trim())
    .filter(tech => tech.length > 0)
}
