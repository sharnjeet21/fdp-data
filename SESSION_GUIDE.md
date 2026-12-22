# Session 4: Working with Data — 90-Minute Facilitator Guide

## Deliverables Included
1. **3D Animated Interactive Presentation**: [index.html](file:///Users/sharnmac/ppt/index.html) (+ [scenes3d.js](file:///Users/sharnmac/ppt/scenes3d.js), [slides.js](file:///Users/sharnmac/ppt/slides.js))
   - Powered by **Three.js** WebGL 3D visualizations (floating bit matrix, interactive 3D bit-switch cubes, RAM mailbox grid, pointer-to-object tethers, stack/heap zones, dynamic list array, locked tuple capsule, hash-bucket ring).
   - Smooth 3D CSS slide transitions, built-in **90-minute pacing timer**, **Speaker Notes drawer (`N`)**, **Slide Overview grid (`O`)**, and **Fullscreen (`F`)**.
   - 6 live interactive classroom widgets (8-bit register, IEEE 754 float32 inspector, aliasing simulator, sanity-check quiz, 8-bucket hash table simulator, copyable Python labs).
2. **PowerPoint Deck (`.pptx`)**: [Session4_Working_with_Data.pptx](file:///Users/sharnmac/ppt/Session4_Working_with_Data.pptx)
   - 24 widescreen (16:9) slides styled to match the dark-tech deck, complete with bit strips, comparison tables, code blocks, and full presenter notes.
3. **PPTX Generator Script**: [build_pptx.mjs](file:///Users/sharnmac/ppt/build_pptx.mjs)

## How to Launch the 3D Animated Deck
Because ES modules (`import`) require HTTP, run a local server from `/Users/sharnmac/ppt`:
```bash
cd /Users/sharnmac/ppt
python3 -m http.server 8000
```
Then open **http://localhost:8000** in Chrome, Edge, or Safari. (Works 100% offline — Three.js is installed locally in `node_modules/three`.)

## Keyboard Shortcuts
| Key | Action |
| --- | --- |
| `→` / `Space` | Next slide |
| `←` | Previous slide |
| `N` | Toggle Presenter Notes |
| `O` | Open 24-slide Overview Grid |
| `F` | Toggle Fullscreen |
| `Esc` | Close drawer / overview |

## 90-Minute Run of Show
| Time | Act | Slides | Focus |
| --- | --- | --- | --- |
| 00:00–00:05 | Intro | 1–2 | Welcome, hook, 4-act roadmap |
| 00:05–00:20 | Act 1: Bits & Binary | 3–6 | Bit switches, bytes/hex, Two’s Complement, IEEE 754 floats, UTF-8, booleans |
| 00:20–00:42 | Act 2: Memory, Variables & Objects | 7–12 | RAM mailboxes, C vs Python bit widths, labels vs boxes, stack vs heap, aliasing, Quiz #1 |
| 00:42–01:15 | Act 3: Core Data Structures | 13–21 | Lists (dynamic pointer array + resizing), Tuples (compact immutable), Dicts (hash tables + collisions), Big-O, Live Lab |
| 01:15–01:30 | Act 4: Mini-Project & Wrap-Up | 22–24 | Student Record & Memory Inspector build, 6 classic pitfalls, takeaways & Q&A |
