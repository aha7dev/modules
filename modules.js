/* =====================================================================
   aha7dev modules site: everything you edit is in THIS file.

   RELEASE A NEW VERSION of a module
     1. Put the new zip in the "downloads" folder.
     2. In that module, find "versions" and paste a new block at the TOP.
        The first block is always the "Latest" version people download.
        Older versions stay in the list automatically.

   ADD A NEW MODULE
     1. Put the zip in "downloads" and icon/screenshots in "assets".
     2. Copy a whole module block, paste it at the TOP of MODULES and edit.

   Rules: keep the commas between blocks. Dates are written YYYY-MM-DD.
   Lines marked (optional) can be deleted.
   ===================================================================== */

var SITE = {
  name: "aha7dev",
  tagline: "Android modules for rooted phones. Pick a module, read the details and download.",
  links: [
    { text: "Telegram channel", url: "https://t.me/aha7Project" },
    { text: "Developer", url: "https://t.me/aha7dev" }
  ],
  footer: "Root access is required. Modules change system settings, so use them at your own risk."
};

var DEFAULT_INSTALL = [
  "Download the zip file.",
  "Open Magisk or KernelSU and go to Modules.",
  "Choose Install from storage and select the zip.",
  "Reboot your phone."
];

var MODULES = [

  {
    id: "game-engine",                      // page link: letters, numbers and dashes only
    name: "Game Engine",
    summary: "Performance profile that turns on while your games run.",
    icon: "assets/icon-game-engine.webp",   // (optional)
    requires: "Magisk / KernelSU",          // (optional)
    description: [
      "Game Engine watches for the games on your list. When one opens, it switches to a performance profile, and when you leave it goes back to normal.",
      "It comes with 500+ games and a WebUI where you set the options for each one."
    ],
    features: [                             // (optional)
      "Starts at boot, nothing to open each time",
      "CPU and GPU options for each game",
      "Resolution scale and Do Not Disturb for each game",
      "Works on MediaTek, Snapdragon, Exynos, Unisoc, Tensor and Tegra"
    ],
    screenshots: [                          // (optional)
      { src: "assets/webui-home.webp", title: "Home",
        items: [["Status", "Running or Stopped, and whether a game is detected."],
                ["Current Profile", "Performance while a game is open."],
                ["Kernel, Chipset, SDK", "Info about your phone."]] },
      { src: "assets/webui-games.webp", title: "Games",
        items: [["Search apps", "Find an app by name."],
                ["Switch", "Turn on to add the app to your game list."],
                ["Tap an app", "Opens its options."]] },
      { src: "assets/webui-options.webp", title: "Game options",
        items: [["Frequency Tweaks", "CPU and GPU: Peak locks the maximum clock speed, Default leaves it to the system."],
                ["Graphics Downscale", "Balanced renders at 0.8x, Low at 0.6x."],
                ["Do Not Disturb", "Blocks notifications and calls while you play."]] },
      { src: "assets/webui-about.webp", title: "About",
        items: [["Links", "Version info, developer and Telegram channel."]] }
    ],
    notes: [                                // (optional)
      "The WebUI opens from the module's Action button. Install KsuWebUI Standalone or MMRL first."
    ],
    versions: [                             // newest first
      {
        version: "1",
        date: "2026-12-18",
        file: "downloads/Game_Engine_v1_0.zip",
        size: "164 KB",
        sha256: "9c101ea9e048f7bfced3787cb0f651a235a78f7de3975c718dd67fc850e93ef0",
        changes: ["First release"]
      }
    ]
  },

  {
    id: "infinix-gt-50-pro-spoofing",
    name: "Infinix GT 50 Pro Spoofing",
    summary: "Shows your phone as an Infinix X6891 for up to 144 FPS in supported games.",
    requires: "Magisk / KernelSU",
    description: [
      "Changes the device name that games see, so supported games offer higher frame rate options, up to 144 FPS.",
      "No app and no setup. Flash it and reboot."
    ],
    features: [
      "Brand and manufacturer: INFINIX",
      "Model: Infinix X6891, device: Infinix-X6891",
      "Product name: X6891-OP",
      "CPU info text: Dimensity 8500 Ultimate"
    ],
    notes: [
      "Only games that check the device model will change. Results depend on the game and your phone.",
      "To undo it, disable the module and reboot."
    ],
    versions: [
      {
        version: "1.0",
        date: "2026-12-18",
        file: "downloads/Infinix_GT_50_Pro__Spoofing_.zip",
        size: "2 KB",
        sha256: "37c49092a399d7e309e0d52d3cc31229ff8d6210e495a9cf542e6ccc997f31d9",
        changes: ["First release"]
      }
    ]
  }

];
