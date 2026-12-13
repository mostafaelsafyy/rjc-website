# RJ Cloud website

The RJ Cloud website, built with Next.js and React. Every page is generated when the site is built, so it loads fast
and search engines can read all of it. Only the contact form runs on the server.

## Start

```bash
npm install
npm run dev
```

Then open http://localhost:3000. While developing, press `g` to show the 12-column grid.

| Command         | What it does                              |
| --------------- | ----------------------------------------- |
| `npm run dev`   | Runs the site on your computer            |
| `npm run check` | Types, lint and a full production build   |
| `npm run start` | Runs the built site                       |

## Change the words

The text lives in `src/content`. Only small labels, such as “Includes”, and the brand page's captions sit inside their
components.

| File             | What is in it                                    |
| ---------------- | ------------------------------------------------ |
| `site.ts`        | Name, address, email, tagline, clients           |
| `home.ts`        | Opening and approach on the main page            |
| `departments.ts` | The three departments and their teams            |
| `services.ts`    | The 15 services. Add one and its page is made    |
| `contact.ts`     | The contact section and form messages            |
| `privacy.ts`     | The privacy notice                               |
| `brand.ts`       | The brand page                                   |

## Where things are

```
src/app          Pages. (main) is the sand pages, [department] is the coloured ones
src/components   The parts pages are made of
src/content      All the words
src/lib          Email, colours and share images
src/styles       Tokens, page colours and base styles
public/brand     Logo files people can download
```

## One section, one screen

Every section sits in a `<Screen>`. From 1000px wide it fills the window under the header exactly, and type sizes
follow the height of the window as well as its width (`src/styles/tokens.css`). The footer shares the last screen. On
phones and tablets sections are as tall as their content.

Two layouts repeat: `<Halves>`, a picture on the left half beside a list that starts under the navigation (services and
teams), and a picture over the whole screen with the words on its empty side (openings and contact).

## The colour rule

The main pages are sand. A door to a department carries its colour, and inside a department the whole page does.

`<Page theme="heor">` sets `data-theme`, and `src/styles/themes.css` turns that into colours. Components only use
`--bg`, `--fg` and the other roles from that file, so they work on every colour without changes.

The logo is always shown whole. `<Mark lit="heor" />` names a department by dimming the other two pieces.

## Pictures and films

Every picture is taken from one angle, the one where the logo's diagonals appear: 3 up for every 5 across. HEOR is
made of lines, Tech of squares and Marketing of circles. They are made in Blender with the scripts in
`../rjc-rebrand/images-blender`, so there are no licences to renew.

A team is one object with a piece for every role, listed in `src/images/team.ts`. Change the roles in
`src/content/departments.ts` and the pictures need a new render with `team.py`.

Stills are in `src/images` and are listed in `src/images/index.ts`. Films are in `public/film`. `<Film>` lies over the
still of its own first frame, so a visitor who asks for less motion sees the still. Every film has a lighter square cut
for phones, `name-square.mp4`. A door's film plays while you point at it; on a touch screen it plays once when the door
comes on screen.

## Motion

`src/styles/motion.css` holds all of it. Add `data-reveal="words"`, `"rise"`, `"rule"` or `"picture"` to an element and
it takes its place the first time you scroll to it. A picture with the class `arrives` comes in the shape of its
department: HEOR rises, Tech builds, Marketing spreads. Nothing moves for visitors who ask for less motion.

Entering a department is in `src/components/flood`. `flood.ts` grows the colour from a door or a piece of the logo.
`walk.ts` carries the door's picture and name to their places on the next page, and back again.

The loader is in `src/components/loader`. It shows once, when the site is opened: a piece of the logo lights up for the
fonts, for the pictures on the first screen and for the page itself, and then the logo flies to the header. It never
waits longer than 3.5 seconds. If a page is slow after a click, the pieces of the logo in the header take turns.

## Contact form

The form posts to `/api/contact`, which sends an email through Resend. Copy `.env.example` to `.env.local` and fill
in the values. On Vercel, add the same names under Environment Variables. Without them the form tells the visitor
it did not send, and shows the email address.
