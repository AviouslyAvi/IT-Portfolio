# imavious — resume notes

**Project:** personal portfolio at `imavious.org`
**Location:** `/Users/aviouslyavi/imavious`
**Stack:** Next.js 15 · React 19 · Tailwind v3 · Geist Sans/Mono · Framer Motion (installed, not yet used)
**Last commit:** `c57cbb0` — Reorder DAWs, move music last, add mixing/sound design/teaching

---

## Resume the session

```bash
cd /Users/aviouslyavi/imavious
claude
```

Then tell Claude: "Pick up from NEXT_STEPS.md." Memory in `~/.claude/projects/.../memory/` will auto-load:
- `user_profile.md` — who you are, resume facts
- `feedback_avi_framing.md` — **the C++ rule + Lumora rule** (critical for any public copy)
- `feedback_frontend_design.md` — don't use Anthropic's frontend-design skill; use Impeccable + Skill UI instead
- `reference_domains.md` — imavious.org (music site live) + lumorait.com

---

## Run it locally

```bash
cd /Users/aviouslyavi/imavious
npm run dev       # http://localhost:3002
npm run build     # production build (passes, 123 B page / 102 kB First Load)
```

---

## What's built (all committed)

- **Hero** — name, bio, spec rail (Based, Current, Certs, Studio, GitHub)
- **Identity** — "§ 01" skill pills, 16 tags (IT-first, DAWs last)
- **Work** — "§ 02" six projects as spec rows (not cards):
  001 Cisco Umbrella · 002 IPv6 Zoom RCA · 003 Ubiquiti · 004 Windows Imaging · 005 Proxmox · 006 ChainHost
- **Stack** — "§ 03" four columns: Identity & Endpoint / Network & Security / Infrastructure & Scripting / Studio & Sound (last)
- **Contact** — "§ 04" 3-up email/github/phone
- **Footer** — copyright, version pill

Aesthetic: ink (#0a0a0a) / bone / ash / char / signal-amber. No gradients, no bento, no glass. Geist Sans display + Geist Mono labels.

---

## Design tools installed (ready to use in-session)

- **Skill UI** extraction from `dirtywave.com` lives in `design-refs/dirtywave-design/` — surfaces as the `dirtywave-design` skill. Reach for it when adding new components.
- **Impeccable** — 18 skills copied to `.claude/skills/`. Inside the project shell, use:
  - `/audit` — technical quality (a11y, performance, responsive)
  - `/critique` — UX design review
  - `/polish` — final pass + shipping readiness
  - `/distill` `/normalize` `/harden` `/bolder` `/quieter` `/layout` `/typeset` `/colorize` `/animate` `/adapt` `/clarify` `/delight` `/optimize` `/overdrive` `/shape` · all available

Running any of these is the fastest way to force a quality pass without me eyeballing everything.

---

## What's PENDING (your next decisions)

### 1. Deploy path — must answer before any DNS touches

Your music site "Avi — The Alchemist" is currently live at `imavious.org`. Pick one:

- **(a) `*.vercel.app` preview** — zero risk, lets you share a link and iterate. **Start here.**
- **(b) subdomain** — `it.imavious.org` or `sys.imavious.org`; Alchemist site stays at apex
- **(c) apex replace** — portfolio takes over `imavious.org`, Alchemist site goes away

Until you pick, nothing touches DNS.

### 2. Vercel account

Check if logged in:
```bash
vercel whoami
```

If not: `vercel login`. Then Claude can run the `vercel-deploy` skill to ship.

### 3. Alchemist voice — still under-represented

Current site is ~90% IT-operator. You said "C" (merge both identities) but I under-delivered the music/producer half. If you want fix it:
- Paste copy from your current `imavious.org` site (philosophy, emotional palette, collaborators)
- Or point Claude at it to scrape
- Or decide it's fine IT-first and move on

### 4. Run Impeccable audit

After deploy pick, run `/audit` and `/critique` in the project shell for a pro design pass. Takes ~5 min.

### 5. Content polish

Things you might want to revisit:
- Hero `Current: Annie E. Casey Foundation` — is this OK to show publicly on a portfolio? AECF is your current employer. Some people prefer "Current: Baltimore philanthropy" for privacy.
- Contact says "Q2 2026" availability — update if that changes.
- Consider adding 1-2 screenshots or images to Work items (currently text-only, which is intentional but bare)
- A real favicon (currently Next.js default)
- OG image for link unfurls

---

## Honesty rules (already in memory, do not violate)

- **Never claim C++ / JUCE / DSP** as personal skills. ChainHost is designed + shipped, not authored in C++20.
- **Never attribute AECF work (Okta, Umbrella, Windows imaging, IPv6 Zoom RCA, M365 admin) to Lumora IT.** Lumora = Ubiquiti + conference room AV only.
- **Site is about Avi, not Lumora.** Don't write "Lumora takes on X" copy.

---

## File map

```
/Users/aviouslyavi/imavious
├── app/
│   ├── layout.tsx          # fonts, metadata
│   ├── page.tsx            # composes sections
│   └── globals.css         # Tailwind + CSS vars (ink/bone/ash/char/signal)
├── components/
│   ├── Header.tsx          # fixed, mix-blend-difference
│   ├── Hero.tsx            # name + bio + spec rail
│   ├── Identity.tsx        # § 01 pills
│   ├── Work.tsx            # § 02 project rows (edit PROJECTS array here)
│   ├── Stack.tsx           # § 03 four columns (edit GROUPS array here)
│   ├── Contact.tsx         # § 04 contact grid
│   └── Footer.tsx
├── .claude/
│   ├── skills/             # 18 Impeccable skills
│   └── launch.json         # preview config
├── design-refs/
│   └── dirtywave-design/   # Skill UI extraction (screenshots, tokens)
├── tailwind.config.ts      # ink/bone/ash/char/signal colors, display/giant font sizes
└── NEXT_STEPS.md           # this file
```

---

## Quick edits

- **Change a project:** edit the `projects` array in `components/Work.tsx:11`
- **Change skill pills:** edit `tags` array in `components/Identity.tsx:1`
- **Change stack columns:** edit `groups` array in `components/Stack.tsx:1`
- **Change hero copy:** `components/Hero.tsx`
- **Change colors:** CSS vars in `app/globals.css:5-10` + `tailwind.config.ts:14-20`

---

*Generated at session end, 2026-04-18.*
