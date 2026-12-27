# Can I make something that feels like mine?

[Try Studio](../index.html) · [Play The Midnight Garden](../examples/Midnight-Garden.html) · [Remix a copy](../index.html#remix-garden)

[Round 2 covers the picture controls in all six starters](first-use.html), with screenshots, a side-by-side Sky Lift comparison and first-use findings from six independent AI walkthroughs.

**Decision.** Ready for a small, supervised first-use trial. The editor supported a hobby gallery, a two-page picture story and an inventions site. The biggest obstacle in these walkthroughs was a broken touch drag. The biggest surprise was a link that changed the author's own directions.

## Who tried what

Three independent AI agents worked from task prompts in fresh Playwright Chromium profiles. They could use the rendered UI, accessibility tree and screenshots. They did not read the source, guide or test suite. Their sessions took place after an initial QA pass and before the follow-up fixes below. They were not recruited participants. Completion in an automated browser says little about what a child notices, enjoys or can finish in 15 minutes.

| Task | What the tester actually did | What got in the way |
| --- | --- | --- |
| Make a hobby site, 1366 × 768 | Made *My Sketchbook* with Idea Tree. Wrote “Pick Sketch!”, linked Sketch to *Rocket Cat*, composed three stickers, visited the page in Phone view, reopened the project and tried its downloaded HTML. | The link renamed Sketch to Rocket Cat. A comet covered the cat’s eye. Browser Back left the site. The tester repaired the clue and moved the stickers by hand. |
| Tell a story, 375 × 667 touch emulation | Added a cat to Sky Lift, linked the cat to *Milo finds a rainbow!*, wrote the ending and added a rainbow. Tapping the cat worked in Preview. Native select and text input were automated. | The cat started over car 03. Three gestures moved stickers just 7–8 px out of 93–119 px requested. Linking scrolled the drawing out of view. |
| Build and recover a site by keyboard | Used Bloom Box for *Petal Power*. Changed Grow, linked a flower to *Sunflowers*, added and moved art, undid and redid edits, previewed the route, reopened the browser copy and imported a backup in a fresh profile. | Undo could lose focus. It took 11 reverse Tabs to return to a flower from its controls. A destination could be announced twice. |

## Changes traced to these sessions

- **Dragging.** A child element released pointer capture as the drawing took over. The editor interpreted that handoff as the end of the drag. Now only the drawing’s own capture loss ends it. A repeated 10-step touch input moved the cat and cable car approximately 62 px across and 60 px up, within 2 px of the requested distances. Before the fix they moved about one tenth as far.
- **Placement.** New art looks for space around the existing artwork and visible controls. This is a starting position. Overlap remains possible after a resize, a slider move or a change of screen shape. A crowded composition may have no free spot.
- **Linking.** The link dialog shows the words that stay on a button. Changing the destination leaves the clue intact. Small screens put the page picker next to the artwork. The phone trial used a single page at the start, so this path now opens the new-page dialog directly.
- **Navigation.** Browser Back and Forward follow the visitor’s path through pages. Escape leaves Preview or returns from a tool to the selected object. If Undo removes the focused field, focus moves to Redo. Repeated button and destination names are announced once.

## What changed on a small screen

These captures show Studio at 375 × 667 CSS pixels in touch emulation. The first two start with the same action, adding a cat to Sky Lift. The last shows a linked comet in The Midnight Garden. Its destination is now next to the movement tools.

| Before · cat covers car 03 | After · car 03 stays visible | After · link destination in view |
| --- | --- | --- |
| ![Cat partially obscuring the middle car](checks/sky-lift-before.png) | ![Cat sitting above the first two cars, clear of the buttons](checks/sky-lift-after.png) | ![Selected comet and its Open Comet express menu on one screen](checks/phone-picker.png) |

## Separate checks by the lead agent

The original editor showed Home when previewing a new page. Preview now starts where the maker is working. Downloads still start at Home. Identical page names get distinct labels in menus. In the first Clockwork check, activating the first gear left 21 Tab presses before the link action. Now the words field gets focus and that action is two Tabs away.

The story exercise also exposed a creative limit. A sticker could decorate a second page but could not take the reader anywhere. Stickers and pictures can now lead to another page. In [The Midnight Garden](../examples/Midnight-Garden.html), answer the flower, choose a comet or rainbow and find a way home. Both endings were composed with the same editor and tested offline.

[Journey checks](../test/journey.mjs) passed for all six starters and saved files in Chromium, Firefox and WebKit. Firefox initially timed out during a local page load. A separate run with a longer timeout completed. [Usability checks](../test/usability.mjs) in Chromium cover the smaller screens, continuous touch, label preservation, keyboard focus, history, duplicate page names and remix copies. Ten axe-core scans across the shelf, editing tools, dialogs, preview and visitor views reported zero violations. Passing automated checks cannot establish screen-reader usability or accessibility conformance.

## First trial with a person

Start with a clean profile and fictional content. Avoid pointing at controls. Do not show the example until the end. If testing with young people, arrange appropriate permission and assent, explain that the software is being tested and allow stopping at any time.

> Make a site about something you like. Give a visitor a way to find your favorite thing. Show me how they would get there. Keep a copy so you can change it tomorrow.

Record the first independent edit, where the maker pauses, each prompt needed, whether the visitor can follow the clue and whether the maker can recover the editable copy. Ask what they think a friend would receive. Keep notes anonymous. Record elapsed time separately from help. An independent round trip means the visitor reached the intended content and the maker reopened the editable work without coaching. If an action needs a hint, keep that in the result.

| Observation | What to note |
| --- | --- |
| Before touching anything | Which thing the maker expects to change first |
| During the first five minutes | First self-directed edit, mistaken clicks, attempts to undo |
| At the first link | Whether maker and visitor agree on the words and destination |
| After closing | Which copy the maker chooses to reopen and why |
| At the end | Actual time, prompts, unfinished steps and one thing they wanted to make next |

The next evidence needed is a real trial with someone new to Studio, physical touch devices and assistive technology. No child completion rate or timing estimate is claimed here.
