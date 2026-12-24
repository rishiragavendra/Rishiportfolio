# Rishi Ragavendra R, 3D portfolio

My portfolio as a walk through a 3D server hall: a ring of live project screens, a keyboard of the tools I use, and a robot arm that hands you my certificates.

[![The portfolio](assets/social.jpg)](https://rishiragavendraportfolio.vercel.app)

**Live:** https://rishiragavendraportfolio.vercel.app

Built with Three.js and plain JavaScript modules, with no framework and no bundler.

## Run it
Double-click **run.bat**. Your browser opens by itself. Nothing needs to be installed. Keep the black window open while you look at the site.

## Add a certificate
1. Put the picture in the **certifications** folder. PNG, JPG and WEBP all work.
2. The file name is what the site shows. Add the issuer after a dash if you want it shown too:
   `CEH Practical - EC-Council.png`
3. Done. On your PC the page refreshes itself. Online, it updates when you push.

New certificates appear first. For a date, a line of text or a "Verify" link, add the file name to `certifications/details.json`. `id` adds a certificate ID. This is optional. Photos can have a line of text the same way in `gallery/details.json`.

**Competitions** work the same way, from the **competitions** folder. In `competitions/details.json`, `award` is the result, such as "2nd place". The order in that file is the order on the site.

To hide a certificate for now, move its picture to `hidden/certifications`. Move it back to show it again.

## Add photos
Same thing with the **gallery** folder. The file name becomes the title. Pictures in `hidden/gallery` are not shown.

## Change words, projects or achievements
Everything is in **js/content.js**. The keyboard on Skills is the `TOOLS` list there, and its logos are one picture, `assets/keys.jpg`, in the same order. To add a live project, set `live`, `shot` (a 1440x900 screenshot in `assets/live`) and `repo`. Keep live projects above the ones that are not.
Keep the live projects at the top of the list. `cat` is the line under the name and `featured: true` marks a flagship.

## Skills page
Each skill in `js/content.js` has a `used` list of project names. Choosing the skill shows those projects with their repo, live site and case study. They appear on the ring of screens. A project uses its `shot`, then its `cover` from `assets/covers`; with neither, its name is drawn for you. Scroll with the pointer over the ring to turn it.

## Motion
`PACE` in `js/main.js` sets how fast the scenes drift (1 is twice as fast as now).

## Case studies
They are in **js/cases.js**, one block per project. A field you leave out does not show. Add `role: 'What you did'` to say which part was yours.

## Change your photo or resume
- Resume: replace `assets/Rishi_Ragavendra_R_Resume.pdf`, keeping the same name.
- Portrait: replace `assets/rishi-cutout.png` with a transparent PNG, 4:5 shape.

## Put it online with Vercel
Push this folder to GitHub and import it on vercel.com. `vercel.json` already has the settings, so change nothing.
Every push runs `build.mjs`, which picks up new certificates and photos and writes a plain HTML copy of your content for search engines.
If your web address changes, replace the old one in `index.html`, `robots.txt`, `sitemap.xml` and `build.mjs`. The picture shown when someone shares your link is `assets/social.jpg`.

## The terminal
Press the ` key, or the blinking cursor on Home. Type `help`. Type `mission` for the flag hunt.
The code is in `js/shell.js`. The flag is stored encrypted, so it is safe to keep this repo public.

## The opening
It plays when the site opens on Home, and anyone can skip it. It is skipped for links straight to a section and for visitors who ask for less motion.
The drawing and timing are in `js/hack.js`. To turn it off, set `PLAY` to `false` in `js/opening.js`.
