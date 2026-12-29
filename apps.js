/* ============================================================
   YOUR STORE SETTINGS + YOUR APP LIST
   To add a new app: copy one block inside APPS, change the
   text, save, and re-upload this file. (Or use add-app.html
   to generate the block for you.)
   ============================================================ */
window.STORE = {
  name: "My Game Store",
  tagline: "Free apps and games built by me",
  developer: "Your Name",
  contact: "you@example.com"
};

window.APPS = [
  {
    id: "royal-chess",                  // short unique name, letters and dashes only
    name: "Royal Chess",
    tagline: "Classic chess with online play",
    category: "Games",                  // new categories appear automatically
    icon: "royal-chess.png",
    version: "1.0",
    size: "33 MB",
    date: "2026-12-28",                 // newest apps are shown first
    featured: true,                     // true = shown in the big banner
    status: "live",                     // "live" or "soon" (coming soon)
    description: "A clean, fast chess game. Play the computer at three levels, share one phone with a friend, or play online with a 6-digit room code. Works offline too, except online mode.",
    features: [
      "Play vs computer: Easy, Medium and Hard",
      "Pass & Play on one device",
      "Play online with friends using a room code",
      "Clocks, hints, undo and move history"
    ],
    tags: ["Chess", "Multiplayer", "Offline"],
    screenshots: [],                    // e.g. ["chess-1.png", "chess-2.png"]
    apk: https://github.com/satyamgupta662822-arch/store-/releases/download/v1.0/royal-chess.apk
    web: "royal-chess-game.html" // play in the browser, leave "" if none
    // links: [{label: "Play Store", url: "https://..."}]   (optional extra buttons)
  }
];
