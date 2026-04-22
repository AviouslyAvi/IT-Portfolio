# imavious — resume notes

**Project:** personal IT portfolio at `it.imavious.org`
**Apex (separate site):** `imavious.org` — music / producer work
**Location:** `/Users/aviouslyavi/imavious`
**Stack:** Next.js 15 · React 19 · Tailwind v3 · Geist Sans/Mono · Vercel
**Last deploy:** 2026-04-18 — a11y + critique fixes + scroll rail + 404

---

## Resume the session

```bash
cd /Users/aviouslyavi/imavious
claude
```

Tell Claude: "Pick up from NEXT_STEPS.md." Memory in `~/.claude/projects/.../memory/` auto-loads:
- `user_profile.md` — who you are
- `feedback_avi_framing.md` — **the C++ rule + Lumora rule** (critical)
- `feedback_frontend_design.md` — don't use Anthropic's frontend-design skill
- `reference_domains.md` — imavious.org (music) + lumorait.com

---

## Run it locally

```bash
npm run dev    # http://localhost:3002
npm run build  # production build
```

---

## Deploy

Vercel CLI is installed and authed as `abenabram613-7835`. Project linked via `.vercel/`.

```bash
vercel deploy --prod --yes   # redeploys it.imavious.org
```

DNS is Cloudflare. `it` → CNAME `cname.vercel-dns.com` (DNS only / gray cloud).

---

## What's shipped

### Sections
- **Hero** — name, bio, spec rail (Based / Current / Certs / Studio / **Music → imavious.org** / GitHub), "Available Q2 2026" amber dot
- **Identity** — "§ 01" skill pills, IT-first
- **Work** — "§ 02" six projects as spec rows; **001 Cisco Umbrella is featured** (amber top rule, ★ label, 34px title, amber index)
  001 Cisco Umbrella · 002 IPv6 Zoom RCA · 003 Ubiquiti · 004 Windows Imaging · 005 Proxmox · 006 ChainHost
- **Stack** — "§ 03" four columns (Identity & Endpoint / Network & Security / Infra & Scripting / Studio & Sound)
- **Contact** — "§ 04" lead CTA card (amber border, mailto with Q2 2026 subject) + GitHub/Phone 2-up
- **Footer** — copyright, "Top ↑", v0.1

### System
- **Favicon + apple-icon** — `§` glyph in signal-amber (auto-generated via `app/icon.tsx` + `app/apple-icon.tsx`)
- **OG image** — `app/opengraph-image.tsx`, 1200×630, matches palette
- **404 page** — `app/not-found.tsx`, aesthetic-matching
- **Scroll rail** — 1px signal-amber bar, left gutter, desktop only
- **a11y** — skip-link, focus-visible signal ring, `aria-label="Primary"`, AA contrast (ash 5.89:1), 33px+ touch targets
- **Metadata** — `it.imavious.org` base URL, OG + Twitter cards wired

### Scores at last audit
- Critique (Nielsen): ~25/28 applicable
- Audit (5-dim): ~19/20 — only residual is touch targets under 44px (still AA-compliant at 24×24+)

Aesthetic: ink (#0a0a0a) / bone / ash (#8c8c8c) / char / signal-amber (#f5a524). No gradients, no bento, no glass. Geist Sans display + Geist Mono labels.

---

## Design tools available

- **Skill UI** — `design-refs/dirtywave-design/` (dirtywave-design skill)
- **Impeccable** — 18 skills in `.claude/skills/`:
  - `/audit` — technical a11y/perf/responsive
  - `/critique` — UX design review
  - `/polish` `/distill` `/harden` `/bolder` `/quieter` `/layout` `/typeset` `/colorize` `/animate` `/adapt` `/clarify` `/delight` `/optimize` `/overdrive` `/shape`

---

## What's PENDING (open decisions)

### 1. Apex site `imavious.org` (music)
Still untouched. It's a separate site. If you ever want to visually tie them together (shared header or cross-link), that's a future project.

### 2. Content-polish options (no hurry)
- Hero `Current: Annie E. Casey Foundation` — **kept public** (confirmed 2026-04-18)
- Contact `Q2 2026` availability — update when it changes
- Work rows are text-only. Adding one screenshot per project would enrich but currently intentional.
- `v0.1` in footer — bump when you ship meaningfully

### 3. SEO follow-ups
- `app/robots.ts` and `app/sitemap.ts` for the subdomain (10 min)
- Verify OG preview via `https://www.opengraph.xyz/url/https%3A%2F%2Fit.imavious.org`

### 4. Analytics (optional)
Vercel Analytics is free on the project. Enable from dashboard if you want traffic data.

---

## Honesty rules (in memory, do not violate)

- **Never claim C++ / JUCE / DSP** as personal skills. ChainHost is designed + shipped, not authored in C++20.
- **Never attribute AECF work** (Okta, Umbrella, Windows imaging, IPv6 Zoom RCA, M365 admin) **to Lumora IT**. Lumora = Ubiquiti + conference room AV only.
- **Site is about Avi, not Lumora.**

---

## File map

```
/Users/aviouslyavi/imavious
├── app/
│   ├── layout.tsx              # fonts, metadata, skip-link
│   ├── page.tsx                # composes sections
│   ├── not-found.tsx           # aesthetic 404
│   ├── icon.tsx                # favicon §
│   ├── apple-icon.tsx          # 180px §
│   ├── opengraph-image.tsx     # 1200×630 OG
│   └── globals.css             # Tailwind + CSS vars + focus-visible
├── components/
│   ├── Header.tsx              # fixed w/ backdrop-blur
│   ├── Hero.tsx                # name + bio + spec rail
│   ├── Identity.tsx            # § 01 pills
│   ├── Work.tsx                # § 02 rows (PROJECTS array, featured flag)
│   ├── Stack.tsx               # § 03 four columns (GROUPS array)
│   ├── Contact.tsx             # § 04 lead CTA + 2-up
│   ├── ScrollRail.tsx          # left-gutter progress bar
│   └── Footer.tsx
├── .claude/
│   ├── skills/                 # 18 Impeccable skills
│   └── launch.json             # preview config
├── .vercelignore
├── .vercel/                    # project link
├── tailwind.config.ts
└── NEXT_STEPS.md               # this file
```

---

## Quick edits

- **Change a project:** `components/Work.tsx` — `projects` array (line 12); set `featured: true` to highlight one
- **Change skill pills:** `components/Identity.tsx` — `tags` array
- **Change stack columns:** `components/Stack.tsx` — `groups` array
- **Change hero copy:** `components/Hero.tsx`
- **Change colors:** CSS vars in `app/globals.css:5-11` + `tailwind.config.ts`

---

*Last updated 2026-04-18 after critique + audit + polish pass.*
