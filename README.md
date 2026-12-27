<h1 align="center">
  <a href="https://dills122.github.io/playroom-studio/"><img src="media/studio.jpg" width="100%" alt="Playroom Studio — Make a website you can play."></a>
</h1>

<p align="center">
  <strong><a href="https://dills122.github.io/playroom-studio/">Open Studio</a> &nbsp;·&nbsp; <a href="https://dills122.github.io/playroom-studio/gallery/">Play the gallery</a> &nbsp;·&nbsp; <a href="https://dills122.github.io/playroom-studio/learn/">Teach a lesson</a> &nbsp;·&nbsp; <a href="https://github.com/dills122/playroom-studio/releases/latest/download/Playroom-Studio.zip">Download for offline use</a></strong>
</p>

A planet can open your sketchbook. A sticker can hide a secret room. A robot can come to life when someone drops a bolt on it.

**Playroom Studio** is a browser-based website builder for curious makers. Start with a blank canvas or one of six moving illustrations. Draw connections between pages, give objects rules, then download a single HTML file that works offline. No account, installation or coding experience required.

## Try a remix

Pick a cover to play. **Remix** opens your own editable copy. Change one rule, predict what will happen and try it in **Preview**.

| [![Play Moon Mail](media/orbit.webp)](https://dills122.github.io/playroom-studio/gallery/#orbit) | [![Play The Moon Bun Caper](media/lift.webp)](https://dills122.github.io/playroom-studio/gallery/#lift) | [![Play The Crumbworks](media/gears.webp)](https://dills122.github.io/playroom-studio/gallery/#gears) |
| :---: | :---: | :---: |
| Deliver letters to aliens.<br>[Play](https://dills122.github.io/playroom-studio/gallery/#orbit) · [Remix](https://dills122.github.io/playroom-studio/#remix/orbit) | Solve a mountain mystery.<br>[Play](https://dills122.github.io/playroom-studio/gallery/#lift) · [Remix](https://dills122.github.io/playroom-studio/#remix/lift) | Build a breakfast robot.<br>[Play](https://dills122.github.io/playroom-studio/gallery/#gears) · [Remix](https://dills122.github.io/playroom-studio/#remix/gears) |
| [![Play Burp Buddies](media/garden.webp)](https://dills122.github.io/playroom-studio/gallery/#garden) | [![Play The Secret Swarm](media/hive.webp)](https://dills122.github.io/playroom-studio/gallery/#hive) | [![Play Reef Revue](media/tree.webp)](https://dills122.github.io/playroom-studio/gallery/#tree) |
| Feed a hungry flower.<br>[Play](https://dills122.github.io/playroom-studio/gallery/#garden) · [Remix](https://dills122.github.io/playroom-studio/#remix/garden) | Crack two bee locks.<br>[Play](https://dills122.github.io/playroom-studio/gallery/#hive) · [Remix](https://dills122.github.io/playroom-studio/#remix/hive) | Direct an underwater circus.<br>[Play](https://dills122.github.io/playroom-studio/gallery/#tree) · [Remix](https://dills122.github.io/playroom-studio/#remix/tree) |

**Try moving the whole solar system.** [Open Moon Mail’s drawing](https://dills122.github.io/playroom-studio/#wireframe/orbit) and drag the dotted orbit. Watch which pictures follow. Pull an orange diamond to stretch the ring, then switch to **Move pieces** and move one planet. [See how pins and motion work](GUIDE.md#move-the-drawing-underneath).

## In the classroom

[**The Secret Door**](https://dills122.github.io/playroom-studio/learn/) is a short lesson on hyperlinks for pairs. A cat is missing. One sticker opens a room that doesn’t appear in the menu. Can a partner find the cat using just your clue?

| Time to plan | What to do | Question to ask |
| --- | --- | --- |
| 2 minutes | [Play Where’s Miso?](https://dills122.github.io/playroom-studio/examples/Secret-Door.html) | Which picture looks like a link? |
| 8 minutes | [Start blank](https://dills122.github.io/playroom-studio/#blank) or [remix Miso](https://dills122.github.io/playroom-studio/#remix-door). Give one sticker a destination. | How will someone find the door without your help? |
| 5 minutes | Swap roles. Try the site in **Phone view** and revise one clue. | Can you rename the destination without breaking the link? |

[**Print the one-page activity**](https://dills122.github.io/playroom-studio/learn/Secret-Door.pdf) · [Open the editable example](examples/Secret-Door.playroom) · [Read the full maker’s guide](GUIDE.md)

Suggested for ages 10–14. The timing is a starting point for planning. The prototype has had automated and AI-assisted walkthroughs. Classroom testing with students is still ahead.

### What should students keep?

- **Save project** gives you a `.playroom` file. Choose **Open a project** to keep editing on another computer.
- **Download website** gives you a playable `.html` file. Open it in a browser. It includes every page, even pages omitted from the visitor menu.
- **Saved here** means this browser profile. On shared devices, use fictional details and save a file before deleting the local copy. Studio has no accounts, analytics or project upload service.

The hosted editor runs on GitHub Pages, which [logs visitors’ IP addresses](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection). Studio keeps project contents in the browser.

For an offline class, [download Studio](https://github.com/dills122/playroom-studio/releases/latest/download/Playroom-Studio.zip) once, unzip it and open **index.html**. Keep the folder together. The editor, lesson, examples and gallery run locally. Links to outside sources need a connection.

## Look inside the machine

Open a copy of the [Secret Door project](examples/Secret-Door.playroom) in a text editor. It’s JSON. These two excerpts explain why the star still works after you change the title.

```json
{ "kind": "Star", "page": "attic" }
```

```json
{ "id": "attic", "title": "The attic" }
```

The sticker points to the page’s **ID**. The title is what a visitor reads. Try changing just the title in Studio, saving a second copy and comparing the files.

| If you’re curious about… | Follow the code |
| --- | --- |
| How a click turns into a different page | [`visit` and `openPage`](src/site.js) |
| Why a planet moves when you drag the orbit | [Drawing groups](src/parts.js) and [picture pins](src/wires.js) |
| How dropping a snack on a flower triggers a surprise | [Play rules](src/play.js) |
| How an entire website fits in one file | [`visitorFile`](src/storage.js) and [the build](build.mjs) |

Studio uses plain HTML, CSS and JavaScript with the [Playroom](https://github.com/dills122/playroom) connected layout engine. To work on the source, clone the repo and run `npm start` with Node.js 22. Open [localhost](http://127.0.0.1:4178/). [Build and test instructions](GUIDE.md#build-and-check) cover the browser suite and offline exports.

## Where the idea came from

The [illustrated field guide](https://dills122.github.io/playroom-studio/research/) follows nine creative tools, from Kid Pix and GeoCities to Scratch. See [the first-use walkthroughs](https://dills122.github.io/playroom-studio/research/first-use.html) and [what changed after testing](https://dills122.github.io/playroom-studio/research/retest.html).

[Report a reproducible problem](https://github.com/dills122/playroom-studio/issues/new). Use a made-up example. Leave student names, personal photos and private project files out of public issues.

## License

The [MIT License](LICENSE) covers Studio’s original code, artwork, examples and research. Playroom’s starter illustrations and branding have [separate terms](ASSETS.md), and the fonts retain their own licenses. Your own writing and pictures stay yours. For a site without the Playroom starter art, choose **Start blank** or turn off **Starter drawing** before downloading.
