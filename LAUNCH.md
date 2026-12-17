# Launch checklist

Everything the site still needs from you, and how to deploy it.
Written 12 December 2026, last measured 17 December 2026.

Measured state of the build as it stands:

| | Desktop | Mobile |
|---|---|---|
| Performance | 100 | 100 |
| Accessibility | 96 | 96 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |

Home page, Lighthouse, production build, throttled defaults. The case study
route `/work/[slug]` scores **100 in all four categories** on both desktop
and mobile. The brief asked for 90+ on performance and accessibility; both
are met everywhere.

---

## 1. Blocking — the site is wrong until these are done

### 1.1 Resume PDF

`content/portfolio.ts` lists a Resume link at `/samyak-dandge-resume.pdf`
marked `verified: false`. Unverified links are filtered out of the page by
`publicLinks`, so right now **the Resume link does not appear at all**.

- Drop the file at `public/samyak-dandge-resume.pdf`
- Set `verified: true` on that entry

It then appears in the contact section and the footer automatically.

### 1.2 LinkedIn URL

Same mechanism. The listed path `https://linkedin.com/in/samyak` was a guess
and is almost certainly not yours — it is hidden for that reason.

- Replace `href` with your real vanity URL
- Set `verified: true`

### 1.3 The fifth project is placeholder text

`federated-6g` in `content/portfolio.ts` carries seven literal `PLACEHOLDER`
strings across `problem`, `role`, `architecture` and `outcome`, and is marked
`verified: false`. Its case study page renders a draft banner.

Either write the real content and flip `verified`, or delete the project from
the array. **Do not ship it as is** — a case study page that says PLACEHOLDER
is worse than four projects.

---

## 2. Asset slots — the design has holes until these are filled

### 2.1 Project media (5 slots)

Every project has `media` unset, so the cards and case studies render a
labelled "Asset slot" frame instead of a picture.

- Add files to `public/media/`
- Set `media: "/media/<file>"` on each project in `content/portfolio.ts`

Wanted: a screenshot of the thing running. Product UI, a dashboard, a
terminal, an architecture diagram. Landscape, at least 1600px wide.

### 2.2 The device frame

Built. `DeviceShowcase` composites the phone screen onto a photographed
hand in `public/media/device-plate.jpg` using a plane-to-plane homography,
and it sits in the "How I work" section where the step index drives it.

It currently shows the project data from `content/portfolio.ts`, not
screenshots, and that is deliberate: a rendered portfolio card is honest
about being one, where an invented product UI would claim a screen that
does not exist. Give it real screenshots (2.1) if you would rather it
showed those.

### 2.3 Open Graph image

`app/layout.tsx` currently uses the portrait for `openGraph.images`. That is
1122x1402 — portrait orientation, which social cards crop badly.

Add a 1200x630 landscape image at `public/media/og.jpg` and point
`openGraph.images` at it.

---

## 3. Deploy to Vercel

The project is a stock Next.js 15 App Router build. Nothing custom is needed.

### 3.1 First deploy

1. Commit and push to `Samy-in/Portfolio_web` on the `main` branch.
2. At <https://vercel.com/new>, import that repository.
3. Framework preset resolves to **Next.js** on its own. Leave build command,
   output directory and install command at their defaults.
4. Before the first build, add one environment variable:

   | Name | Value | Environments |
   |---|---|---|
   | `NEXT_PUBLIC_SITE_URL` | `https://<your-domain>` | Production, Preview, Development |

   `app/layout.tsx` uses it for `metadataBase`. Without it, Open Graph and
   Twitter image URLs resolve against `http://localhost:3000` and break in
   every link preview. No other environment variable is needed, and the site
   has no secrets.

5. Deploy. Pushes to `main` ship to production; every other branch gets a
   preview URL.

### 3.2 Custom domain

Project → Settings → Domains → add the domain, then follow the DNS records
Vercel shows. After it resolves, update `NEXT_PUBLIC_SITE_URL` to match and
redeploy, or the metadata still points at the old origin.

### 3.3 Telemetry

Next.js anonymous telemetry was disabled locally. That setting is per
machine, not per project. To keep it off in CI, add `NEXT_TELEMETRY_DISABLED`
with value `1` to the same environment variable list.

### 3.4 After deploying

- Open the production URL and check the hero dissolve runs once on load
- Paste the URL into Slack or iMessage and confirm the link preview
- Re-run Lighthouse against the live origin, not localhost

---

## 4. Known and deliberate

Not bugs. Listed so nobody rediscovers them.

- **The hero panels orbit; they do not drift.** `CardOrbit` is a ring of ten
  slots turning about a tilted axis, not a set of placed cards. The rate was
  measured off the reference film rather than judged by eye: its front-most
  panel travels about 41px/s rightward once scaled to a 1440px viewport.
  A 250px radius on a 40-second turn reproduces that, measured in a real
  browser at 39.3 and 41.3px/s on the two widest panels.

  Front-of-ring speed is radius over period, so changing `RADIUS` without
  changing `PERIOD` changes the speed. The ratio alone is not enough: the
  ring sits off the perspective origin, so its panels magnify less than a
  centred ring and the period has to be measured, not computed.

  The ring is centred at 80% down and shifted 20% right, which is not
  decoration. Centred on the portrait its panels crossed the face and the
  copy column; the reference never does either, so the band was moved until
  measurement showed zero overlap with the face box across a full turn.
  Each project occupies two slots half a turn apart; because backfaces are
  hidden, exactly one copy is ever visible.

- **Reduced motion shows half the ring, dimmer.** A still ring is a different
  composition from a turning one: the duplicate slots exist to keep the
  stream dense as panels sweep past, and with nothing moving they only park
  more card over the face. Under `prefers-reduced-motion` the copies are
  removed and the ring drops to 0.7 opacity.

- **No halftone on phones.** `HalftoneScene` bails below 768px. It needs the
  full-resolution source as a WebGL texture, which bypasses `next/image` and
  costs ~250 kB on a mobile connection, for a dot grid mostly smaller than
  one device pixel at that width. Removing it took mobile performance from
  73 to 100. The orbit is hidden below `md` for the same reason -- and its
  timelines are stopped there too, not merely hidden, or they would animate
  invisible nodes forever.

- **The hero portrait is generated, not photographed.** A recruiter reading
  the page is looking at an image of you that is not a photograph of you.
  Replacing it with a real frame shot in the same light would cost nothing
  and read better.

- **The figure does not move.** The reference's subject is a filmed plate
  that turns its head as the dots resolve. A still cannot do that. A 3-4
  second clip against a dark wall, lit from one side, would close the single
  largest remaining gap.

- **Empty asset slots render as a 32:9 band, not a 16:10 block.** An unfilled
  slot at the filled ratio is ~850px of nothing on a 1440px viewport, which
  makes a finished page look broken while it waits for one file. Supplying
  `media` restores the full 16:10 frame. This is why the work section is
  shorter than it will be once the images land.

- **The home page reports 96 accessibility, not 100.** The only failing audit is
  `color-contrast`, and every element it flags is caught mid-fade by the
  `[data-reveal]` entrance animation — it measures `text-bone` at 2.23:1
  while that element is at partial opacity. Settled values are 16:1 for
  `--color-bone` and 11:1 for `--color-ember` on `--color-ink`. Fixing the
  number would mean deleting the reveal animation.
