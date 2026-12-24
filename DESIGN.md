# The Receipt

Aaditya builds software that takes payments (POS, kiosk, device financing, bill splitting).
So the portfolio is a receipt: printed, itemised, torn off, kept. Source of truth for the
`designer` and `animator` agents. If the site and this file disagree, fix one of them.

## Material
Carbonless multi-part forms. The page is carbon paper; content is printed on the copies.

| Token | Value | Use |
|---|---|---|
| `--carbon` | `#2323c8` | The page ground. Text on it is `--paper` |
| `--ink` | `#15143a` | All text on paper; the cutter bar |
| `--paper` | `#f4f5f1` | Top copy: work history, slips |
| `--canary` | `#ffe14d` | Second copy: projects, contact, the printer body |
| `--pink` | `#ffa3c4` | Third copy: projects, focus, pressed keys |

Flat colour only. No gradients, glows, glass, drop shadows or rounded cards. Depth comes
from overlap, torn edges and the one 3D object.

## Type
- **Anybody** (width 50–150): display. Receipt printers have double-width and double-height
  modes, so emphasis is made by *stretching*, never by adding a colour.
- **Hanken Grotesk**: anything read as a sentence.
- **Martian Mono**: only data a printer would print (dates, amounts, keys, totals).

## Rules
- The right-hand "amount" column holds real facts only. No fact, leave it empty.
- Copy is plain and specific. No receipt puns in headings where a plain word is clearer.
- Paper has torn edges only where it would be torn: start, end, stub.
- Body text at least 16px, printed data at least 12px, contrast at least 4.5:1, targets at least 44px.
- Everything is readable in server HTML, with no JS, no WebGL and reduced motion.

## Motion
One idea: **paper feeds**. It advances in steps, stops dead, and tears fast.
- Printing: `steps()`, top to bottom. Never fade-and-rise.
- Paper moving as an object: `cubic-bezier(.2,.9,.25,1)`, 250–600ms.
- Key presses: 80ms, down only as far as the key's edge.
- Scrolling is native. Scroll effects use CSS `animation-timeline`; JS is for the printer and for state.
- Reveals use `entry` ranges and finish by the time an element is fully on screen.
- Animate `transform` and `clip-path`. The hero name's width axis is the only exception.
- One 3D scene, loaded after content, paused off screen, still under reduced motion.
