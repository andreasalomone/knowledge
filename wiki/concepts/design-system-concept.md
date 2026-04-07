---
title: Design System (La Rivoluzione)
type: concept
tags: [design, ui, react-native, typography, color, brand]
sources: [design-system]
related: [brand-identity]
updated: 2026-04-07
---

Local's design system — codenamed "La Rivoluzione" — is the visual and interaction language for the cross-platform app (React Native/Expo) and marketing website. Dark cinematic, poster-per-screen, confrontational. Each screen section makes one argument.

## Key Principles

- **Poster-per-screen:** each section = one argument, delivered with Italian political poster intensity
- **Numbers as architecture:** giant faded background numerals as decorative elements
- **Verde/rosso semantic thread:** verde (green) = Local/us/good, rosso (red) = competitors/them/bad
- **2px verde "green thread":** progress line running through screens
- **Confrontational CTA copy:** sharp, condensed, not soft/round/playful

## Typography Stack

| Role | Font | Notes |
|---|---|---|
| Display/Hero | **Anton** | Ultra-condensed, ALL CAPS, poster headlines. One weight (400). |
| Headlines/UI | **Space Grotesk** | Geometric, clean, 400–700 weights. Nav, CTAs, section tags. |
| Body | **DM Sans** | Warm humanist sans, 400–700. Excellent readability. |
| Data/Mono | **JetBrains Mono** | Stats, comparison tables, ticker values, tags. |

Anti-pattern fonts: Inter, Roboto, Poppins, Montserrat, Open Sans as primary.

## Color Tokens

| Token | Light | Dark |
|---|---|---|
| verde | #009E50 | #00D26A |
| rosso | #D42B2B | #FF3B3B |
| giallo | #C9A700 | #FFD60A |
| background | #F8F6F2 | #0A0A08 |
| card | #FFFFFF | #1A1A17 |
| foreground | #0A0A08 | #F2F0EB |
| mutedForeground | #5A564F | #8A857E |

Dark mode = default for marketing website (with light trigger in navbar). Light mode = default for app. Both fully supported.

## Spacing Scale

Base: 4px. Full scale: 2, 4, 8, 12, 16, 24, 32, 40, 48, 64px.

## Border Radius

Hierarchical: xs:4px · sm:8px · md:16px · lg:24px · xl:32px · full:9999px. Use `borderCurve: 'continuous'` (Apple squircle) on all containers.

## Motion

No bounce, no spring. All easing uses cubic curves.
- enter: `Easing.out(cubic)`
- exit: `Easing.in(cubic)`
- Duration: 200ms / 300ms / 500ms / 800ms

## Shadows

Use CSS `boxShadow` only. Never legacy RN `shadow*` props or `elevation`.

## Anti-Patterns

- Purple/violet gradients as default accent
- 3-column feature grid with icons in colored circles
- Warm/earthy "trattoria" aesthetics
- Soft/round/playful CTAs
- Hiding the value prop behind "how it works" steps

## History

2026-03-18: Initial system — organic/natural, forest green + terracotta + cream.
2026-03-23: **La Rivoluzione pivot** — full redesign. Dark cinematic, Italian tricolor semantic color, Anton display font, confrontational positioning.
