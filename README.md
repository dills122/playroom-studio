# Playroom Studio

Make a small website from a moving picture. Pick a starter, change the words, add your art and make a button open a page. Studio keeps your work in this browser. You don’t need an account or a connection.

## Open the studio

After cloning or unzipping this private repository, open **[index.html](index.html)** in a browser. Keep the other files beside it. No install or build is required. GitHub’s file view displays the source.

For a consistent local address, run `npm start` with Node.js 22 from the repository root. Visit [Studio](http://127.0.0.1:4178/), [the field guide](http://127.0.0.1:4178/research/) or [Nova’s Sketchbook](http://127.0.0.1:4178/examples/Novas-Sketchbook.html). The server listens only on this computer and serves static files. Stop it with Ctrl+C.

## Play and remix

Choose **★ Play & remix** in Studio, open the [local gallery](http://127.0.0.1:4178/gallery/) or open [gallery/index.html](gallery/index.html) from disk. Click a cover to play. Follow the picture links, try the slider or use **All pages** to skip around. Press Escape or **‹ Gallery** to leave. Playing does not save anything.

| Try a site | First move | An idea for your copy |
| --- | --- | --- |
| [Moon Mail](gallery/index.html#orbit) · Planet Play | Find Pip and deliver three letters by matching odd addresses to aliens. | Change an address and swap the two aliens’ links. |
| [The Moon Bun Caper](gallery/index.html#lift) · Sky Lift | Ride to the bakery and look for clues in the snow. | Write a new ending for a different suspect. |
| [The Crumbworks](gallery/index.html#gears) · Clockwork | Choose T or E, remember the number and bolt feet onto breakfast. Grab paper for the drawing dare. | Give a robot its own comic strip. |
| [Burp Buddies](gallery/index.html#garden) · Bloom Box | Grow the flowers and find a snack for a pet plant. | Replace a snack and rewrite the clue. |
| [The Secret Swarm](gallery/index.html#hive) · Hive Mind | Call 07 and follow the pattern to learn the password. | Change the two lock pictures and where they lead. |
| [Reef Revue](gallery/index.html#tree) · Idea Tree | Choose Showtime to direct the sea circus. | Change the opening act and write new jokes. |

**Remix** starts a fresh editable copy in **My sites** with a suggestion for your first change. The original stays in the gallery. Choose a picture to move, resize or relink it. Use **Add a picture** for your own drawing. Use **Preview** to try your changes. Stories use regular page links, so you can explore freely. Any clues or scores are yours to remember.

## Try a first site

1. Pick **Planet Play**. Type over the title and greeting. Try **Tilt**. See how the planets move together.
2. In **Paint box**, choose a color. Tap a sticker and drag it. Try **Undo** and **Redo**. Pick a sticker or picture in the list to resize or remove it.
3. Pick **Draw** on the picture, then **Make & link a page**. Name it **Drawings**. Write a line, add a picture and describe it. You can also make a page with **＋ Page** first and choose it later under **Buttons**.
4. Choose **Home**, then **Preview**. Follow the planet, return home and try **Phone view**. The list above the drawing reaches every page, including pages without a matching button. **All picture buttons** offers a larger alternative to the drawing.
5. Choose **Back to editor**. Wait for **Saved here**, refresh the browser and open your site from **My sites**. Choose **Save** to get a copy you can keep.

Want to explore an example?

- [The Midnight Garden](examples/Midnight-Garden.html) is a branching story. Choose a comet or a rainbow, then [remix your own copy](index.html#remix-garden). You can also choose **Remix Midnight Garden** on the starter shelf. The original story stays intact.
- [Nova’s Sketchbook](examples/Novas-Sketchbook.html) is a tiny gallery. Follow Drawings. To change it, use **Open a project** on the starter shelf and pick [the editable copy](examples/Novas-Sketchbook.playroom).

**Try a story link.** Add a sticker or picture to any page, select it and choose **Open a page when tapped**. Pick a destination or make a new page. On a phone, look just below the picture. Start **Preview** to try the link. Preview opens the page you’re editing. The downloaded site starts at Home. Use Escape to return to the editor.

| Starter | Try the slider |
| --- | --- |
| Planet Play | Tilt the orbit while the labels stay upright. |
| Sky Lift | Change how far the cable sags. |
| Clockwork | Turn the gears together. |
| Bloom Box | Grow the flowers above the planter. |
| Hive Mind | Change the space between cells. |
| Idea Tree | Stretch the branches and watch the leaves follow. |

Tap an illustrated button or choose its name under **Buttons**. Drag to move, use the four arrow buttons, or press arrow keys while the drawing button or sticker has focus. Enter opens the selected drawing button’s words. Escape returns from the tools to the drawing. Undo is Ctrl/⌘ Z, redo adds Shift. The slider moves only when you change it.

## Which copy do I keep?

| Choice | What happens |
| --- | --- |
| **Saved here** | IndexedDB stores the project in this browser profile. People using the same profile can open it. Clearing site data or closing a private session can erase it. File URLs and local servers can have different storage. Use the same browser and address when you return. |
| **Save project** | A local `.playroom` file reopens as a separate editable project. Use this for backups or when storage is blocked. Undo history lasts only for the current editing session. |
| **Download website** | One HTML file contains all pages, pictures, the chosen scene, fonts, scripts and notices. It works offline with JavaScript enabled. Open it in a browser. To make changes, edit the project and download again. |
| **Preview** | Runs the visitor document in a sandboxed frame. Show someone on the same device. A downloaded copy can be forwarded by anyone who receives it. No publication, account, remote image fetch or analytics is built in. |

Keep personal details out of your site. **Save → Delete from My sites** deletes the browser copy after confirmation. Files already downloaded remain on disk. Save an editable copy before switching devices.

## Research and scope

[The Make-It-Yourself Web](research/index.html) compares nine tools. It includes original sketches, activity filters and links to period screenshots, manuals, maker accounts and studies. The guide works locally. External references require a connection. Read [the design decisions and proposed trial](research/decisions.md) and [library feedback](research/library-feedback.md).

Read [the three simulated walkthroughs and the next human trial](research/usability.md). This prototype aims at a 10–14-year-old making a site in about 15 minutes. That is an untested design goal. There have been no sessions with children. One illustrated home scene connects to text and art pages. Stickers and pictures can connect any two pages. A page list connects the whole site. The editor has no freeform scripts, arbitrary web links, cloud sync, collaboration or hosting.

Positions of illustrated buttons belong to the current wide or tall drawing. Their words and destinations are shared. Moving buttons far or placing pictures over them can make the drawing crowded. Check both views. The button list stays available. Pictures are resized locally to a maximum long edge of 1080 pixels. Storage limits vary by browser. Avoid editing the same project in two tabs.

## Build and check

The built entry point is committed for offline use. With Node.js 22 and npm, run

```sh
npm ci
npx playwright install chromium
npm test
```

`npm run build` regenerates the Studio and gallery HTML from the templates in `src/`, the pinned **playroom-theme@0.13.0** connected runtime, the shared visitor code, fonts and notices. The editor loads its own files and the six portable starter drawings locally. The build needs no library checkout.

To update a gallery project, open its `.playroom` file in Studio, edit it and use **Save project**. Replace the corresponding file in `gallery/`. Update its cover page ID, picture index, description and remix tip in [src/collection.json](src/collection.json) as needed. Rebuild to pack the projects into `gallery/collection.js` for offline loading. The starter shelf only loads this script when you open a remix. The [gallery checks](test/gallery.mjs) exercise all six routes, phone-sized touch input, remix isolation, saving, reopening and an offline export.

[The browser suite](test/journey.mjs) defaults to opening the studio from disk. It exercises each scene, movements, title and color changes, adding and linking pages in either order, preview, reload, project import, offline files, picture descriptions, blocked storage and recovery. It also checks layout at narrow widths and exercises the guide. `npm test` also runs [the Chromium usability checks](test/usability.mjs), including axe-core scans, continuous touch gestures and keyboard-only navigation. With the local server running, other engines can use

```sh
npx playwright install webkit firefox
BROWSER=webkit STUDIO_URL=http://127.0.0.1:4178/ node test/journey.mjs
BROWSER=firefox STUDIO_URL=http://127.0.0.1:4178/ node test/journey.mjs
BROWSER=webkit STUDIO_URL=http://127.0.0.1:4178/ node test/gallery.mjs
BROWSER=firefox STUDIO_URL=http://127.0.0.1:4178/ node test/gallery.mjs
```

These checks passed in Chromium from disk and WebKit and Firefox via the local server, including opening visitor files offline. Touch input was emulated. Physical devices and screen readers still need testing.

## Rights

Read [ASSETS.md](ASSETS.md) before reusing anything. Keep the sample artwork private. The library code, font licenses, artwork and branding have separate terms. This repository does not grant rights to Playroom’s illustrations or marks.
