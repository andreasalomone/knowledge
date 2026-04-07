# Design System — Local (La Rivoluzione)

## Product Context
- **What this is:** A hyper-local food delivery app for Tier 3 & 4 Italian municipalities (5k–30k inhabitants). Zero-rider model — restaurants use their own delivery staff.
- **Who it's for:** Residents of small Italian towns (consumers) and local restaurateurs (merchants). Community-first, anti-incumbent positioning.
- **Space/industry:** Food delivery, hyper-local commerce. Peers: Glovo, Wolt, JustEat, Alfonsino, Too Good To Go.
- **Project type:** Cross-platform mobile app (React Native + Expo) with role-based routing (consumer / merchant) + marketing website.

## Aesthetic Direction
- **Direction:** La Rivoluzione — dark cinematic, poster-per-screen, confrontational. The app should feel like a political campaign against multinational delivery platforms, not a product brochure.
- **Decoration level:** Minimal but intentional — numbers-as-architecture (giant faded background numerals), the verde/rosso semantic thread, a 2px verde "green thread" progress line.
- **Mood:** Italian resistance meets modern fintech. Confrontational, confident, data-driven. Each screen section delivers one argument.
- **Reference sites:** Stripe (high-contrast data), Linear (dark-first, geometric), Vercel (clean dark surfaces), Italian political poster art (typography-driven layouts).

## Typography
- **Display/Hero:** Anton — ultra-condensed, ALL CAPS, poster headlines. Impact-class. One weight (400).
- **Headlines/UI:** Space Grotesk — geometric, clean, 400–700 weights. Nav text, CTAs, section tags.
- **Body:** DM Sans — warm humanist sans, excellent readability. 400–700 weights.
- **Data/Monospace:** JetBrains Mono — stats, comparison tables, ticker values, tags. 400–700.
- **Loading:** Google Fonts on web. Native: bundled via Expo assets.
- **Web fallbacks:** Anton → Impact, Space Grotesk → system-ui, DM Sans → system-ui, JetBrains Mono → monospace.
- **Scale:**

| Token | Size | Line Height | Usage |
|-------|------|-------------|-------|
| caption / body3 | 12px | 16px | Metadata, timestamps, fine print |
| bodySmall / body2 | 14px | 21px | Secondary content, descriptions |
| bodyLarge / body1 | 16px | 24px | Primary body text |
| h2 | 20px | 24px | Section headings |
| h1 | 24px | 28px | Page titles |
| display | 32px | 38px | Hero headings |
| displayLarge | 36px | 42px | Marketing/splash |
| poster | clamp(64px, 12vw, 180px) | 0.9 | Poster-scale headlines (web only) |

## Color

- **Approach:** Italian tricolor semantic system. Verde = us (good, savings, Local). Rosso = them (bad, competitors, high fees). Giallo = highlight, attention. Dark-first.

### Palette

| Token | Light | Dark | Italian Name | Usage |
|-------|-------|------|-------------|-------|
| verde | `#009E50` | `#00D26A` | Verde | Primary actions, savings, CTAs, positive |
| verdeDim | `#007A3D` | `#00A854` | Verde Scuro | Pressed/hover states on verde |
| verdeGlow | `rgba(0,158,80,0.10)` | `rgba(0,210,106,0.15)` | — | Verde-tinted backgrounds, badges |
| rosso | `#D42B2B` | `#FF3B3B` | Rosso | Competitors, errors, destructive, negative |
| rossoGlow | `rgba(212,43,43,0.08)` | `rgba(255,59,59,0.12)` | — | Rosso-tinted backgrounds |
| giallo | `#C9A700` | `#FFD60A` | Giallo | Highlights, attention, star ratings |
| gialloGlow | `rgba(201,167,0,0.08)` | `rgba(255,214,10,0.08)` | — | Giallo-tinted backgrounds |
| background | `#F8F6F2` | `#0A0A08` | Panna / Notte | App background |
| backgroundElevated | `#EFECE6` | `#141412` | — | Elevated surfaces, ticker bg |
| card | `#FFFFFF` | `#1A1A17` | Bianco / Carbone | Card surfaces, modals |
| foreground | `#0A0A08` | `#F2F0EB` | Carbone / Panna | Primary text |
| muted | `#DDD8D0` | `#2A2825` | Cenere | Dividers, inactive surfaces |
| mutedForeground | `#5A564F` | `#8A857E` | Noce | Secondary text, metadata |
| dim | `#8A857E` | `#5A564F` | Noce Chiaro | Tertiary text, tags |
| border | `#DDD8D0` | `#2A2825` | — | Borders, dividers |
| borderLight | `#C8C2B8` | `#3A3835` | — | Stronger borders, hover |

### Translucent Surfaces
| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| navBg | `rgba(248,246,242,0.88)` | `rgba(10,10,8,0.85)` | Frosted glass navbar |
| overlay | `rgba(0,0,0,0.4)` | `rgba(0,0,0,0.5)` | Modal overlays |
| numberBg | `rgba(0,0,0,0.04)` | `rgba(255,255,255,0.03)` | Giant background numbers |

### Dark Mode Strategy
Dark = default for marketing website (with light trigger in navbar). Light = default for app. Both fully supported. Verde/rosso are brighter in dark mode for contrast; deeper in light mode for WCAG. Button text inverts: dark-on-verde (dark mode) → white-on-verde (light mode).

## Spacing
- **Base unit:** 4px
- **Density:** Comfortable
- **Scale:** (unchanged from previous)

| Token | Value | Alias |
|-------|-------|-------|
| s0 | 0px | — |
| s01 | 2px | xxsmall |
| s02 | 4px | xsmall |
| s03 | 8px | small |
| s04 | 12px | base |
| s05 | 16px | medium |
| s06 | 24px | large |
| s08 | 32px | xlarge |
| s10 | 40px | — |
| s12 | 48px | xxlarge |
| s16 | 64px | — |

## Layout
- **Approach:** Poster-per-screen on marketing (each section = one argument). Hybrid grid-disciplined for ordering flow.
- **Grid:** Single-column mobile, content-first.
- **Max content width:** 1300px (web marketing), 1100px (web app)
- **Border radius:** Hierarchical scale — `xs:4px, sm:8px, md:16px, lg:24px, xl:32px, full:9999px`. Use `borderCurve: 'continuous'` for rounded corners.

## Motion
- **Approach:** Intentional — poster reveals via scroll-triggered fade/wipe, meaningful state transitions. No bounce, no spring.
- **Easing:** enter(`Easing.out(cubic)`) exit(`Easing.in(cubic)`) move(`Easing.inOut(cubic)`) wipe(`cubic-bezier(0.16, 1, 0.3, 1)`)
- **Duration:** fast(200ms) normal(300ms) slow(500ms) extraSlow(800ms)

## Shadows
Use CSS `boxShadow` style prop. Never legacy RN shadow or elevation styles.

| Token | Value | Usage |
|-------|-------|-------|
| flat | `none` | Flush elements |
| resting | `0 1px 2px rgba(0, 0, 0, 0.10)` | Default card state |
| active | `0 2px 4px rgba(0, 0, 0, 0.15)` | Pressed/active |
| floating | `0 4px 8px rgba(0, 0, 0, 0.20)` | FABs, floating elements |
| modal | `0 8px 16px rgba(0, 0, 0, 0.25)` | Modals, sheets |
| card | `0 0 0 1px rgba(0,0,0,0.06), 0 1px 2px -1px rgba(0,0,0,0.06), 0 2px 4px 0 rgba(0,0,0,0.04)` | Cards |

## Anti-Patterns (Never Do)
- Purple/violet gradients as default accent
- 3-column feature grid with icons in colored circles
- Centered everything with uniform spacing
- Uniform bubbly border-radius on all elements
- Generic stock-photo-style hero sections
- Overused fonts as primary: Inter, Roboto, Poppins, Montserrat, Open Sans
- Warm/earthy "trattoria" aesthetics — we are a revolution, not a restaurant
- Soft/round/playful CTAs — sharp, condensed, confrontational
- Hiding the value proposition behind "how it works" steps

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-03-18 | Initial design system created | Organic/Natural — forest green + terracotta + cream. |
| 2026-03-23 | **La Rivoluzione redesign** | Full pivot from "warm trattoria" to "political campaign against incumbents." Dark cinematic, poster-per-screen, Italian tricolor semantic system (verde=us, rosso=them). Anton ultra-condensed display, Space Grotesk headlines, DM Sans body, JetBrains Mono data. Confrontational Italian copy. Decision driven by need to communicate disruption and differentiation from multinational delivery platforms. Both dark and light modes designed simultaneously. |
