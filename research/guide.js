// The sketches describe actions. Source images stay with their owners.
const studies = [
  {
    name: 'Kid Pix', era: 'Paint desk', tags: 'Make Recover', color: 'melon',
    title: 'Put a stamp in the picture',
    art: '<path fill="white" d="M68 51l116 6 7 64-126-4z"/><path fill="var(--gold)" d="m153 70 7 13 15 2-11 10 2 14-13-7-14 7 3-15-11-9 15-2z"/><g transform="rotate(-13 85 70)"><path fill="var(--melon)" d="M73 67C78 48 58 46 62 27Q64 10 84 11Q108 13 103 34Q90 51 95 67Z"/><path fill="var(--mint)" d="M44 84v-7q0-12 13-12h53q13 0 13 12v7z"/><path d="M50 85h68v9H50z" fill="currentColor"/><path stroke="white" d="M74 30q0-7 9-8"/></g>',
    flow: 'Choose Rubber Stamp from the left, choose a design in the tray below the canvas, then place it. Undo stays on the same strip as the drawing tools.',
    detail: 'The school handout shows a second level of authorship. Double-click a stamp to change its pixels, check a small preview and restore the original. The location of the choices follows the selected tool.',
    question: 'Would a first-time maker discover a double-click on a touch screen?',
    bet: 'Make a single tap place a sticker. Show its move and remove controls immediately. Keep Undo in view even when another tool opens.',
    links: [['Annotated screen · p. 4','https://bpstechnology.pbworks.com/f/Kidpix.pdf#page=4'],['Stamp editor · p. 12','https://bpstechnology.pbworks.com/f/Kidpix.pdf#page=12'],['Studio Deluxe gallery','https://www.mobygames.com/game/17752/kid-pix-studio-deluxe/screenshots/']]
  },
  {
    name:'HyperStudio', era:'CD-ROM stack', tags:'Link Make',color:'mint',
    title:'Give a picture a job',
    art:'<path fill="white" d="M36 20h100v79H36z"/><path fill="var(--gold)" d="M23 34h101v78H23z"/><path fill="var(--melon)" d="M145 48h70v68h-70z"/><path d="M39 89l19-25 14 14 17-22 19 33z" fill="var(--mint)"/><circle cx="94" cy="86" r="12" fill="white"/><path d="M95 86q52-72 88-5m-24-9 24 9 5-22"/>',
    flow:'Make a card. Add a button, choose an icon, put it in a corner, set its destination and try it with the browser tool.',
    detail:'Oklahoma’s tutorials build a back arrow and then turn part of a picture into a hotspot. A separate exercise lets the author draw a path for a dog and assign the walk to a button. Testing it involves changing tools.',
    question:'If the outline is invisible, what tells a new visitor where to click?',
    bet:'Use each illustrated button as the link itself. Always show its words in a second, predictable place. Give Preview a big exit.',
    links:[['Cards and icons · tutorial 3','https://www.ou.edu/class/eipt3043/Hyperstudio/HStut3.html'],['Hotspots and paths · tutorial 4','https://www.ou.edu/class/eipt3043/Hyperstudio/HStut4.html']]
  },
  {
    name:'GeoCities PageBuilder',era:'Personal web',tags:'Make Link Recover',color:'gold',
    title:'Move the words onto the page',
    art:'<path fill="white" d="M47 19h123l18 18v83H47z"/><path fill="var(--sky)" d="M59 31h51v41H59z"/><path d="m59 71 19-21 8 8 7-4 16 17M122 42h38m-38 13h29"/><g transform="rotate(-6 120 89)"><path fill="var(--melon)" d="M28 68h115v43H28z"/><path d="M46 82h76M46 94h51"/></g><path fill="white" d="M119 87l49 8-17 10 10 17-10 5-10-18-12 12z"/>',
    flow:'Choose a blank page or template. One maker’s recipe begins with the background, then places and stretches a text box. Highlight words and use Link to enter an address.',
    detail:'A scanned guide shows Preview and Save together above the canvas. The maker’s own tips insist on saving often, and recommend keeping a PageBuilder copy when switching to HTML. Compare the two sources for what the toolbar leaves unsaid.',
    question:'How does someone who has only made one page know the address of the second?',
    bet:'Keep free placement for decorations. Offer a list of page names and an option to make one right there. Tell the author which copy can be edited.',
    links:[['Scanned toolbar · ch. 3','https://www.worldradiohistory.com/UK/Bernards-And-Babani/Babani/Babani-BP610-How-to-Make-Your-Own-Web-Site-for-the-Older-Generation.pdf#page=51'],['A maker’s tips','https://www.geocities.ws/do_it_yourself_tips/building_a_website.html'],['2020 restoration diary','https://wuffs.org/blog/reviving-yahoo-pagebuilder-in-2020']]
  },
  {
    name:'FrontPage 2000',era:'Desktop web',tags:'Link Visit',color:'sky',
    title:'See the whole site',
    art:'<path d="M120 53v20H53v17m67-17h66v17m-66-17v17"/><path fill="var(--gold)" d="M85 14h70v46H85z"/><path fill="white" d="M31 87h44v35H31zm67 0h44v35H98zm67 0h44v35h-44z"/><path d="M105 38l15-13 15 13m-26-2v13h22V36M43 98h17m51 0h17m49 0h17"/>',
    flow:'Create a one-page web, choose where to keep it, then add pages. Select text, choose Hyperlink and enter a URL or point at a file inside the web.',
    detail:'The illustrated lessons separate managing files, arranging navigation, checking hyperlinks and previewing the page. Reports can expose a broken link that a single-page view misses.',
    question:'How many places must the author look to be sure a new page is reachable?',
    bet:'Give each page a lasting identity independent of its name. Keep a visible page list and a way home. A renamed destination should stay connected.',
    links:[['Screen and templates','https://faculty.kfupm.edu.sa/DCC/amaziz/CA240,Website,Dev/Wk1/Wk,1,frontpage/fp2.htm'],['Mabrouk’s workshop · screenshots','https://sarahmabrouk.org/Mecc/2001_websites_fp.pdf#page=26']]
  },
  {
    name:'Scratch',era:'Creative coding',tags:'Make Visit Recover',color:'lilac',
    title:'Try one cause at a time',
    art:'<path fill="var(--sky)" d="M32 24h125v39H85l-7 9H61l-7-9H32z"/><path fill="var(--melon)" d="M32 63h22l7 9h17l7-9h48v37H85l-7 8H61l-7-8H32z"/><path d="M49 43h44m-8-7 8 7-8 7M50 86h27"/><circle cx="125" cy="43" r="11" fill="white"/><circle cx="176" cy="88" r="31" fill="var(--gold)"/><path fill="white" d="M168 74v28l22-14z"/>',
    flow:'Open a starter and look inside. In the introductory exercise, click a movement block, snap on a speech block and try the pair. The result appears on the stage.',
    detail:'The Scratch 3 guide also shows saving to a computer and loading the file. Remixing a shared project and keeping a local project are different journeys. The starter gallery offers examples grouped by what they do.',
    question:'Can an author predict what will move before touching a control?',
    bet:'Give each starter one named slider beside the scene and a specific prompt. Keep the slider usable for visitors so the maker can show the idea to someone else.',
    links:[['Starter gallery','https://scratch.mit.edu/help/starter_projects/'],['Scratch 3 guide · blocks and files','https://sip.scratch.mit.edu/wp-content/uploads/2020/06/Getting-Started-With-Scratch-3.0.pdf#page=4'],['Remix study','https://www.microsoft.com/en-us/research/publication/remixing-as-a-pathway-to-computational-thinking/']]
  },
  {
    name:'Twine',era:'Interactive fiction',tags:'Link Visit Recover',color:'melon',
    title:'Make a page by linking to it',
    art:'<path fill="white" d="M28 40h78v63H28z"/><path d="M42 56h47M42 70h28M42 84h37"/><path d="M105 69q20-43 56-35m-11-9 12 9-14 10m-43 24q13 34 56 32m-14-10 14 10-13 9"/><path fill="var(--mint)" d="M166 15h49v39h-49z"/><path fill="var(--gold)" d="M166 81h49v39h-49z"/>',
    flow:'In a Twine 2.2 walkthrough, write a passage and surround a destination in double brackets. Close the editor and a new passage appears on the map. Play the story and try each branch.',
    detail:'The walkthrough separates the words a visitor clicks from the name of the passage. Deleting a destination exposes a broken route. Twine also distinguishes a whole-library archive from a playable story file.',
    question:'Could a name and a single action teach the same relationship without special punctuation?',
    bet:'Offer “Make a page” while a planet is selected. Connect it immediately, then put the cursor where the author can start writing. Also support choosing a page that already exists.',
    links:[['Illustrated train station tutorial','https://catn.decontextualize.com/twine/'],['Archive and export reference','https://twinery.org/reference/en/story-library/exporting.html']]
  },
  {
    name:'Tux Paint',era:'Drawing desk',tags:'Make Recover',color:'mint',
    title:'Recognize yesterday’s work',
    art:'<path fill="var(--gold)" d="M31 31H95l16 16h88v72H31z"/><path fill="white" d="m68 19 80-8 9 77-80 8z"/><circle fill="var(--melon)" cx="112" cy="43" r="17"/><path fill="var(--sky)" d="m31 119 18-54h165l-15 54z"/><path d="M97 85h47"/>',
    flow:'Choose a starter or a template. Save a new drawing without naming a file. Open presents the saved pictures. Saving a changed picture offers replacement or a new entry.',
    detail:'The manual describes a shutter sound on the first save, an option to turn a saved drawing into a template and a separate Export action from Open. Look at the screenshots to compare drawing and retrieval.',
    question:'What reassurance is left when the sound is off, or when the browser forgets its storage?',
    bet:'Show a named local shelf and visible save state. Offer a portable editable copy and a clear path to open it again.',
    links:[['Screenshot gallery','https://tuxpaint.org/screenshots/'],['Manual · New, Open and Save','https://tuxpaint.org/docs/en/html/README.html']]
  },
  {
    name:'Book Creator',era:'Digital books',tags:'Link Visit',color:'gold',
    title:'Test a picture as a reader',
    art:'<path fill="var(--melon)" d="M18 36h204v84H18z"/><path fill="white" d="M120 34Q77 8 30 21v84q52-12 90 10 47-20 90-10V21q-53-12-90 13v81z"/><path d="M49 48q23-5 51 5M49 65q23-5 49 5M49 82q22-6 38 0"/><path fill="var(--mint)" d="m153 42 30 17-30 19z"/>',
    flow:'Select words or inspect an image, link to a page number and try the link in the book. The help centre describes links in both edit and read modes.',
    detail:'Read mode includes read-aloud controls. The accessibility guide distinguishes an image that conveys something from decoration. Publishing online introduces a separate choice to send a link or QR code.',
    question:'Does a click mean “change this” or “go there”? Can a reader tell what a picture adds?',
    bet:'Reserve navigation for Preview. Pair a picture with a description field. Keep decorative stickers quiet for a screen reader.',
    links:[['Link a picture','https://intercom.help/bookcreator/en/articles/3508474-how-to-add-hyperlinks-to-text-and-images'],['Read mode tour','https://bookcreator.com/2023/06/read-mode-updated-in-book-creator-new-features/'],['Accessible books','https://bookcreator.com/2025/09/tips-for-creating-accessible-books-in-book-creator/'],['Publishing sheet','https://bookcreator.com/resources/one-pagers/publish/']]
  },
  {
    name:'Google Sites',era:'Site builder',tags:'Link Visit',color:'lilac',
    title:'Choose who can visit',
    art:'<path fill="white" d="M33 25h115v88H33z"/><path d="M48 41h47M48 56h78M48 87h34"/><path fill="var(--sky)" d="M162 65V46a18 18 0 0 0-36 0v19h-12V45a30 30 0 0 1 60 0v20z"/><rect fill="var(--gold)" x="101" y="60" width="85" height="57" rx="9"/><circle cx="144" cy="84" r="8" fill="currentColor"/><path d="M144 90v11"/>',
    flow:'Start from a template. Add and name a page in Pages, arrange the navigation, then try the preview layouts before publishing.',
    detail:'Google documents separate controls for published visibility and navigation. Hiding a page in a menu still leaves it accessible by link. A restricted published site can name particular readers.',
    question:'Would removing a page from a menu feel like making it secret?',
    bet:'Include every page in the visitor list. Say where the project lives and exactly what the downloaded site contains. Leave online publishing out of this trial.',
    links:[['Start a site','https://support.google.com/sites/answer/98081?hl=en'],['Page visibility','https://support.google.com/sites/answer/98216?hl=en'],['Preview and access','https://support.google.com/sites/answer/6372880?hl=en-GB'],['Accessibility tips','https://support.google.com/sites/answer/7529116?hl=en']]
  }
]

const $ = s => document.querySelector(s)
const dialog = $('dialog')
const illustration = s => '<svg aria-hidden="true" viewBox="0 0 240 138" stroke="currentColor" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round">'+s.art+'</svg>'
let set = studies, current
function show(index) {
  current = (index+set.length)%set.length
  const s = set[current]
  $('#counter').textContent = s.era+' · '+(current+1)+' of '+set.length
  $('#entry').innerHTML = `
    <div class="banner ${s.color}">${illustration(s)}<h2 id="name">${s.name}</h2></div>
    <h3>${s.title}</h3><p>${s.flow}</p><p>${s.detail}</p>
    <p><b>Open question</b> · ${s.question}</p>
    <p class="bet"><b>Studio hypothesis</b> · ${s.bet}</p>
    <h3>See the evidence</h3><div class="links">${s.links.map(([label,url])=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>').join('')}</div>`
  if(!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
  $('#close').focus()
}
$('#close').onclick = () => dialog.close()
$('#next').onclick = () => show(current+1)
$('#prev').onclick = () => show(current-1)
dialog.onkeydown = e => {
  if(e.key==='ArrowRight') show(current+1)
  if(e.key==='ArrowLeft') show(current-1)
}
function filter(tag) {
  set = studies.filter(s=>tag==='All'||s.tags.includes(tag))
  for(const b of $('#filters').children) b.setAttribute('aria-pressed',b.dataset.tag===tag)
  $('#cards').replaceChildren(...set.map((s,i)=>{
    const b = document.createElement('button')
    b.innerHTML = `<span class="scene ${s.color}">${illustration(s)}</span><small>${s.era}</small><strong>${s.name}</strong><span>${s.title} →</span>`
    b.onclick=()=>show(i)
    return b
  }))
}
for (const [tag,label] of Object.entries({All:'All nine',Make:'Make a mark',Link:'Link pages',Visit:'Try it out',Recover:'Save & return'})){
  const b = document.createElement('button')
  b.textContent=label
  b.dataset.tag=tag
  b.onclick=()=>filter(tag)
  $('#filters').append(b)
}
filter('All')
const trail=[
 ['Pick something to change','Scratch offers projects organized by activity. GeoCities offers a template or bare page. For Studio, show the six actual drawings and say what moves. Watch whether anyone wants a blank canvas instead.',4,2],
 ['Write and decorate','PageBuilder asks for a text box and its bounds. Kid Pix reserves the canvas and changes the options around it. Give the greeting a ready spot and let a sticker move independently.',2,0],
 ['Connect two places','FrontPage points at an existing file. Twine can create the missing destination. HyperStudio puts the link on a picture. Combine these moves in one destination menu.',3,5,1],
 ['Try the route','A separate reading view makes the visitor’s experience explicit. A slider can teach cause and effect without starting playback. Check a round trip by keyboard and with one finger.',7,4],
 ['Keep a copy','Tux Paint hides filenames on first save. Twine separates local work from a portable file. Put both options in reach and practice reopening a backup in a fresh browser.',6,5],
 ['Decide who sees it','Google Sites has an audience setting. A downloaded file has no such gate. Offer an over-the-shoulder preview and explain that anyone with a copy can pass it on.',8,7]
]
$('#steps').innerHTML=trail.map(([name,body,...indices])=>`<details><summary>${name}</summary><p>${body}</p>${indices.map(i=>'<button data-id="'+i+'">'+studies[i].name+' ↗</button>').join('')}</details>`).join('')
$('#steps').onclick=e=>{
  if(e.target.dataset.id) { filter('All'); show(+e.target.dataset.id) }
}
