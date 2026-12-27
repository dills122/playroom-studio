# A website you can hold onto

[Browse the nine illustrated studies](index.html) · [Playroom 0.13 layout guide](https://github.com/dills122/playroom/blob/5e4a2cd727648097d583f3ae1468f8bf8f3a13cc/docs/connected.md)

## What the evidence supports

This is a comparative walkthrough of documented workflows. The primary material is manuals, maker tutorials and screenshots. The original sketches are prompts to compare interactions. No sessions with children were conducted. Some lessons describe specific historical versions. In particular, the Twine walkthrough shows 2.2 and the Scratch handout shows 3.0. An undocumented feature is an unknown.

Two research findings temper the design. [Stern’s account of young authors](https://digitalauthorship.org/wp-content/uploads/2016/02/stern-2008-youth-online-authorship.pdf#page=8) describes the difference between making a site for oneself and imagining particular readers. [Dasgupta and colleagues](https://www.microsoft.com/en-us/research/publication/remixing-as-a-pathway-to-computational-thinking/) found an association between remixing and broader command use among Scratch contributors. The latter is observational, includes shared projects and measures programming behavior. Neither study tells us whether our target age group will finish this task or enjoy it.

## Decisions to test

| Observed action or friction | Studio decision | What might falsify it |
| --- | --- | --- |
| [Scratch starters](https://scratch.mit.edu/help/starter_projects/) invite tinkering. [PageBuilder](https://www.geocities.ws/do_it_yourself_tips/building_a_website.html) also allowed a blank start. | A new project starts with one of six live drawings. Describe the one thing its slider changes. | Makers think the gallery is a set of finished sites or cannot imagine replacing the example words. |
| [Kid Pix](https://bpstechnology.pbworks.com/f/Kidpix.pdf#page=4) keeps its tool options near the work. A PageBuilder author sets up a box before writing. | Put title and writing space in every page. Let a sticker be the first reversible mark. | Authors try typing on the picture and miss the writing tool. |
| [HyperStudio](https://www.ou.edu/class/eipt3043/Hyperstudio/HStut4.html) can hide hotspots. [Twine](https://catn.decontextualize.com/twine/) can make a passage through a link. | Pick a target and create its page in one action or pick an existing destination by name. Use stable page IDs. | The maker expects clicking to travel during editing or loses the connection after renaming. |
| [FrontPage](https://faculty.kfupm.edu.sa/DCC/amaziz/CA240,Website,Dev/Wk1/Wk,1,frontpage/fp2.htm) exposes site structure separately. [Book Creator](https://intercom.help/bookcreator/en/articles/3508474-how-to-add-hyperlinks-to-text-and-images) links images to pages. | Make the illustrated scene the home page. Give each inner page words and space for art. List every destination in Preview so even a missing button cannot strand a page. | Authors want a second interactive scene or mistake the list for extra pages. |
| [Tux Paint](https://tuxpaint.org/docs/en/html/README.html) keeps saved work in a gallery. [Twine](https://twinery.org/reference/en/story-library/exporting.html) distinguishes playable files and library archives. | Autosave locally, show a shelf of named projects and allow a recoverable project download. Separate the visitor file and test it offline. | A maker cannot tell which file reopens, or believes a browser save will appear on a different computer. |
| [Google Sites](https://support.google.com/sites/answer/6372880?hl=en-GB) separates preview and audience settings. | No account, online publishing, tracking or external embeds. Preview together on the same device. Every page travels with a downloaded site. Explain that copies can be forwarded and local work is visible to anyone using the browser profile. | Someone thinks an unlinked page stays private or that downloading sends a file somewhere. |

## Where the current path breaks

1. [Wireframes](https://dills122.github.io/playroom/wireframes/#all) leads with 24 designs. Six can cross into [Layout Lab](https://dills122.github.io/playroom/docs/research/layout-lab/connected.html#gears). The favorite affordance saves a preference, and the viewer treats controls as sample responses. Start Studio at the six editable scenes.
2. The lab exposes the engineering of the scene. Wide and tall definitions are independent. Structural edits, position bindings, pivots and connector endpoints compete with the first writing task. Preserve shared words and links above both definitions and keep free decoration independent of motion.
3. In [the starter data](https://github.com/dills122/playroom/blob/5e4a2cd727648097d583f3ae1468f8bf8f3a13cc/wireframes/starters.js) the wide/tall target counts are Planet Play 8/8, Sky Lift 5/5, Clockwork 15/14, Bloom Box 7/7, Hive Mind 13/17 and Idea Tree 12/12. A compact picture can also have small or overlapping targets. Include a keyboard-accessible alternative for the picture. Provide single-tap movement controls in addition to dragging, following [W3C’s dragging guidance](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html). Aim for [44 CSS pixel controls](https://www.w3.org/WAI/WCAG22/Understanding/target-size.html) when possible, with visible focus and no automatic animation. Include [picture descriptions](https://bookcreator.com/2025/09/tips-for-creating-accessible-books-in-book-creator/).
4. Lab keeps drafts in memory and exports projects as JSON. HTML exports one drawing. Studio needs a persistent project containing pages and routes and a visitor copy that includes the engine, fonts and media.

## The 15-minute hypothesis

A curious 10–14-year-old can make a small personal site in about 15 minutes without documentation, an account or code. The times below are a proposed observation plan, never measurements. Use made-up content and an offline device. With appropriate permission and assent, let the maker stop whenever they wish. Record task outcomes and moments of help, not identifying information.

- **0–2 minutes.** “Make a space site for your art.” Watch how they pick a starter and where they expect to write. Record the first self-directed change.
- **2–5 minutes.** Ask for a new color and a decoration. Ask what they think Tilt will do before they try it. Can they reverse an experiment and move a decoration without dragging?
- **5–9 minutes.** “Make one planet take me to your drawings.” Give no menu names. Observe whether they make the page first or the link first. Ask them to rename the page.
- **9–12 minutes.** Have them show the site to someone beside them, visit the page and return. Ask which pages someone with a copy can see.
- **12–15 minutes.** Close and reopen the work, make a visitor copy and open it without a connection. Ask which copy they would keep to change tomorrow.

Count completion only when both the reopened project and offline route work. Record elapsed time, prompts, missed controls, predictions and recovery separately. Repeat on a narrow touch screen and keyboard-only. A passing browser test establishes implementation behavior only. If pages and links cause hesitation, compare the combined action with a page-first flow before adding scripting or hosting.
