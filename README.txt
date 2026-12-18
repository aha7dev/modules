aha7dev modules site
====================

PUT IT ONLINE
  Upload this whole folder to GitHub Pages, Netlify or Cloudflare Pages.
  Keep the folder structure the same.

EVERYTHING YOU EDIT IS IN modules.js

RELEASE A NEW VERSION (example: Game Engine v2)
  1. Copy the new zip into the "downloads" folder.
  2. Open modules.js, find the module, and paste a new block at the TOP of its "versions" list:
       {
         version: "2",
         date: "2027-01-20",
         file: "downloads/Game_Engine_v2.zip",
         size: "170 KB",
         sha256: "paste the SHA-256 here (optional)",
         changes: ["What changed", "Another change"]
       },
  3. Upload the folder again.
  The Download button now gives v2. Older versions stay under "All versions".

ADD A NEW MODULE
  Copy a whole module block in modules.js, paste it at the top of MODULES and edit it.
  Put the zip in "downloads", and icon / screenshots in "assets".

CHANGE SITE NAME, TELEGRAM LINKS OR FOOTER
  Edit the SITE block at the top of modules.js.

SHA-256 (optional)
  On Linux or Mac:  sha256sum file.zip
  On Windows:       certutil -hashfile file.zip SHA256
