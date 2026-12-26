# Edu Consultancy website

Two builds of the same website live side by side. They share the content,
the copy and the brand, but they are deployed in completely different ways.
Pick one; you do not need both.

| Folder | What it is | Needs a server? |
| --- | --- | --- |
| [`static-site/`](static-site/) | 52 plain HTML pages, one stylesheet, one small script | No |
| [`nextjs-site/`](nextjs-site/) | The Next.js 16 source the HTML was generated from | Yes, Node 22+ |

## static-site — the one to hand to the client

Open `static-site/index.html` in any browser and the whole site runs, straight
off the disk. To publish it, upload the contents of the folder to any web host,
including the cheapest shared cPanel plan. There is no build step, no Node, and
no database.

Fonts and the logo are bundled inside the folder, so the pages make no outside
requests. Enquiries go to WhatsApp, phone and email links rather than a form, so
nothing has to be wired up before launch.

Blocks still waiting on information from the client are marked in the page and
can all be hidden at once: open `static-site/assets/styles.css`, find section 17,
and uncomment the single `.needs-info` rule.

## nextjs-site — the source

Edit this if the site's content or structure needs to change in more than a
small way; `nextjs-site/README.md` explains how it is organised. All the copy
lives as typed data in `nextjs-site/src/content/`.

```bash
cd nextjs-site
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Client paperwork

- [`CLIENT-BRIEF.md`](CLIENT-BRIEF.md) — every detail still needed from the client
- [`CLIENT-WHATSAPP-MESSAGE.md`](CLIENT-WHATSAPP-MESSAGE.md) — that list as a message ready to send
- `Website-Information-Request.docx` — the same questions as a document
