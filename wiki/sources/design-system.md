---
title: Design System — La Rivoluzione
type: source
tags: [design, brand, ui, typography, color, react-native]
sources: [DESIGN.md]
related: [brand-identity, design-system-concept]
updated: 2026-04-07
---

Defines the visual and interaction language for Local's cross-platform mobile app and marketing website. The aesthetic direction — called "La Rivoluzione" — is dark cinematic, poster-per-screen, confrontational: the app should feel like a political campaign against multinational delivery platforms.

## Product Context

- Cross-platform mobile app (React Native + Expo), role-based routing (consumer / merchant), + marketing website.
- Peers: Glovo, Wolt, JustEat, Alfonsino, Too Good To Go.
- Target: residents of small Italian towns and local restaurateurs.

## Aesthetic Direction

"La Rivoluzione" — dark cinematic, poster-per-screen, confrontational. Italian resistance meets modern fintech. Each screen section delivers one argument. Reference sites: Stripe, Linear, Vercel, Italian political poster art.

Decoration level: minimal but intentional — giant faded background numerals (numbers-as-architecture), verde/rosso semantic thread, 2px verde "green thread" progress line.

## Typography

| Role | Font | Notes |
|------|------|-------|
| Display/Hero | Anton | Ultra-condensed, ALL CAPS, poster headlines |
| Headlines/UI | Space Grotesk | Geometric, clean, 400–700 weights |
| Body | DM Sans | Warm humanist sans, 400–700 |
| Data/Monospace | JetBrains Mono | Stats, tables, ticker values |

Anti-patterns: Inter, Roboto, Poppins, Montserrat, Open Sans as primary fonts.

## Color — Italian Tricolor Semantic System

Verde = us (good, savings, Local). Rosso = them (bad, competitors, high fees). Giallo = highlight/attention. Dark-first.

| Token | Light | Dark | Meaning |
|-------|-------|------|---------|
| verde | #009E50 | #00D26A | Primary actions, savings, CTAs |
| rosso | #D42B2B | #FF3B3B | Competitors, errors, destructive |
| giallo | #C9A700 | #FFD60A | Highlights, star ratings |
| background | #F8F6F2 | #0A0A08 | App background |
| card | #FFFFFF | #1A1A17 | Card surfaces |

Dark = default for marketing website. Light = default for app. Both fully supported.

## Spacing

Base unit: 4px. Scale: 2, 4, 8, 12, 16, 24, 32, 40, 48, 64px.

## Typography Scale

| Token | Size | Line Height | Usage |
|-------|------|-------------|-------|
| caption | 12px | 16px | Metadata, timestamps |
| bodySmall | 14px | 21px | Secondary content |
| bodyLarge | 16px | 24px | Primary body |
| h2 | 20px | 24px | Section headings |
| h1 | 24px | 28px | Page titles |
| display | 32px | 38px | Hero headings |
| poster | clamp(64px, 12vw, 180px) | 0.9 | Poster headlines (web) |

## Motion

Intentional — poster reveals via scroll-triggered fade/wipe, meaningful transitions. No bounce, no spring.
- enter: Easing.out(cubic)
- exit: Easing.in(cubic)
- Duration: fast 200ms / normal 300ms / slow 500ms / extraSlow 800ms

## Anti-Patterns

- Purple/violet gradients as default accent
- 3-column feature grid with icons in colored circles
- Centered everything with uniform spacing
- Uniform bubbly border-radius
- Warm/earthy "trattoria" aesthetics — we are a revolution, not a restaurant
- Soft/round CTAs — sharp, condensed, confrontational

## Key Decision

2026-03-23: Full pivot from "warm trattoria" (organic/natural, forest green + terracotta) to "La Rivoluzione" (political campaign against incumbents). Driven by need to communicate disruption and differentiation from multinationals.
