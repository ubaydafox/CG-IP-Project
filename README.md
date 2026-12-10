# 🦕 Chrono Run: DN Dash

**An Interactive 2D Endless Runner with Real-Time Day-Night Cycle, Image Processing Filters & Global Leaderboard**

> **Course**: Computer Graphics & Image Processing Lab (CSE-402)  
> **Institution**: Metropolitan University, Sylhet — Dept. of CSE, Section B, 58th Batch  
> **Lecturer**: Shrabanti Chowdhury  
> **Live Web & Mobile Edition**: [chrono-run-dn-dash.vercel.app](https://chrono-run-dn-dash.vercel.app)

---

## 👥 Team

| Name               | Student ID  | Responsibility                                          |
| :----------------- | :---------- | :------------------------------------------------------ |
| Nahidul Islam Rony | 231-115-069 | Rendering, day-night cycle, parallax, sprite animation  |
| Abu Ubayda         | 231-115-080 | Physics, collision detection, scoring, HUD, game states |

---

## 📁 Project Structure

```
CG-IP-Project/
├── src/
│   ├── main.cpp        ← window setup + callbacks
│   ├── config.h        ← constants (physics, speed ramp, day-night timings)
│   ├── colors.h        ← ColorRGB, lerp, smooth01
│   ├── state.h         ← shared structs, enums, globals
│   ├── sprites.*       ← cute 20×22 T-Rex sprites (4-frame walk, jump, duck, crash) + 5 themes
│   ├── audio.*         ← gentle synthesized WAV sound effects
│   ├── draw.*          ← drawing primitives, sprite renderer, UI panels & swatches
│   ├── world.*         ← obstacle / skyline generation, parallax scrolling
│   ├── daynight.*      ← day-night palette, sky gradient, phase skip
│   ├── render.*        ← scene, HUD, pause/start/game-over overlays, display()
│   ├── game.*          ← single-jump physics, AABB collision, spawning
│   ├── input.*         ← keyboard, mouse swatch click, resize/letterbox
│   ├── highscore.*     ← save/load desktop best score
│   ├── imgproc.*       ← 5 real-time image-processing filters + BMP screenshot
│   └── resource.rc     ← Windows EXE application icon resource
├── assets/             ← app logo (`logo.png`) & Windows icon (`icon.ico`)
├── docs/               ← Vercel web & mobile PWA (`index.html`, `manifest.json`, icons)
│   ├── api/scores.js   ← Vercel Blob serverless global leaderboard API
│   └── screenshots/    ← high-resolution screenshots of every feature
├── include/GL/  lib/  presentation/
├── build.bat  run.bat  ChronoRun.exe  freeglut.dll  vercel.json
```

---

## 📸 Screenshots

### Core Gameplay & Day-Night Cycle

| Start Screen & Dino Skin Picker | Daytime Gameplay & Parallax Skyline |
| :---: | :---: |
| ![Start Screen](docs/screenshots/01_start_screen.png) | ![Daytime Gameplay](docs/screenshots/02_daytime_gameplay.png) |

| Dusk Atmosphere & Ducking Under High Drone | Night Sky, Crescent Moon & Neon Dino Glow |
| :---: | :---: |
| ![Dusk Ducking](docs/screenshots/03_dusk_ducking.png) | ![Night Glow](docs/screenshots/04_night_glow.png) |

### Menus, Hitbox Debugger & Game Over

| Pause Menu (`ESC`) & Live Dino Color Switcher | AABB Hitbox Debugger (`H`) | Game Over & Crash Particles |
| :---: | :---: | :---: |
| ![Pause Menu](docs/screenshots/05_pause_color_picker.png) | ![Hitbox Debugger](docs/screenshots/06_hitbox_debugger.png) | ![Game Over](docs/screenshots/12_game_over.png) |

### Real-Time Image Processing Filters (`F` to cycle)

| Grayscale (Luminance) | Sepia (3×3 Color Matrix) | Invert (Negative) |
| :---: | :---: | :---: |
| ![Grayscale](docs/screenshots/07_filter_grayscale.png) | ![Sepia](docs/screenshots/08_filter_sepia.png) | ![Invert](docs/screenshots/09_filter_invert.png) |

| Separable 5-Tap Box Blur | Sobel Edge Detection |
| :---: | :---: |
| ![Blur](docs/screenshots/10_filter_blur.png) | ![Sobel Edge Detection](docs/screenshots/11_filter_sobel_edge.png) |

### Web / Mobile Edition & Vercel Global Leaderboard

| Game Over Score-Save Popup & Live Vercel Leaderboard | Mobile Landscape Touch UI (Jump-Only Controls) |
| :---: | :---: |
| ![Web Leaderboard Modal](docs/screenshots/13_web_leaderboard_modal.png) | ![Mobile Touch UI](docs/screenshots/14_mobile_touch_ui.png) |

---

## 🚀 How to Run

### Option 1 — Play Instantly Online (Desktop & Mobile)

Visit **[https://chrono-run-dn-dash.vercel.app](https://chrono-run-dn-dash.vercel.app)** in any desktop or mobile browser.  
Scores are saved to the **Vercel Blob global leaderboard** right from the Game Over popup.

### Option 2 — Double-click Windows Desktop App (Easiest Offline)

```bat
run.bat
```

Launches `ChronoRun.exe` directly with its custom app icon. `freeglut.dll` is already included in the folder.

### Option 3 — Build from Source (64-bit MinGW)

```bat
build.bat
```

Auto-detects **MinGW g++** (including Code::Blocks MinGW at `C:\Program Files\CodeBlocks\MinGW\bin\g++.exe` or `C:\MinGW\bin\g++.exe`), compiles `src/*.cpp` with embedded icon resource, and produces a standalone `ChronoRun.exe`.

### Option 4 — Code::Blocks IDE

Open `ChronoRun.cbp` and press **F9** to build & run.

### Option 5 — Run Web Version Locally

```bat
python -m http.server 8000 --directory docs
```

Then visit **http://localhost:8000**.

---

## 🎮 Controls

| Input | Action |
| :--- | :--- |
| `SPACE` or `↑` | Single jump (fixed height calibrated to clear all obstacles cleanly) |
| `↓` | Duck / fast-fall under high drones _(PC / laptop only)_ |
| `ESC` or `P` | Pause / Resume (opens Dino Color Picker while paused) |
| `T`, `1`–`5`, `←`/`→`, or Click Swatch | Switch dinosaur color theme (5 skins) |
| `N` | Skip to the next day-night phase _(desktop demo)_ |
| `F` | Cycle image filter: Grayscale / Sepia / Invert / Blur / Sobel Edge _(desktop)_ |
| `S` | Save current frame as 24-bit BMP screenshot _(desktop)_ |
| `H` | Toggle AABB hitbox debugger |
| `M` | Mute / unmute gentle synthesized sound |
| `R` | Restart run |
| `L` | Open Global Leaderboard _(web)_ |
| `Q` | Quit _(desktop, when paused / on start or game over screen)_ |
| Left Click | Jump (or click a color swatch on Start / Pause) |
| Right Click (hold) | Duck _(desktop)_ |
| Mobile Touch | Tap anywhere or press `JUMP` to jump; top bar `TOP`, `II`, `SND`, `SKIN` _(no duck button on mobile; high drones are disabled automatically)_ |

---

## 🦕 Dinosaur Themes (press `T`, `1`–`5`, or click a swatch)

|  #  | Theme Name              | Body Color    | Belly Color   |
| :-: | :---------------------- | :------------ | :------------ |
|  1  | Cyan Raptor _(default)_ | Electric Blue | Golden Yellow |
|  2  | Jurassic Green          | Emerald Green | Lime Yellow   |
|  3  | Crimson Blaze           | Fiery Red     | Orange        |
|  4  | Neon Cyber              | Cyber Violet  | Hot Magenta   |
|  5  | Obsidian Gold           | Charcoal      | Amber Gold    |

> Colors adapt automatically with the **day-night cycle**: the dino glows softly at night! 🌙

---

## 🎨 Graphics Concepts Demonstrated

| Concept                             | Implementation                                                    |
| :---------------------------------- | :---------------------------------------------------------------- |
| 2D Orthographic Projection          | `gluOrtho2D`                                                      |
| Raster Pixel-Art Sprites            | `GL_QUADS` bitmap-to-quad renderer (`20×22` stand/walk, `26×13` duck) |
| Frame-Based Animation               | 4-frame walking cycle, jump, duck, and wide-eyed crash poses      |
| Linear Color Interpolation (`lerp`) | Day-night sky gradient + dino ambient night-glow shading          |
| Multi-Layer Parallax Scrolling      | Far city skyline, near buildings with lit night windows, clouds, road |
| AABB Collision Detection            | Runner vs all obstacle types with live green/red debugger (`H`)   |
| Delta-Time Physics                  | Frame-rate independent single jump & gravity                      |
| Procedural Generation               | Obstacles, buildings, clouds, ground texture, twinkling stars     |
| Synthesized Audio                   | Gentle in-memory WAV tones (`PlaySound` on desktop, Web Audio on web) |

### 🖼️ Image Processing Concepts

| Concept             | Implementation                                    |
| :------------------ | :------------------------------------------------ |
| Framebuffer capture | `glReadPixels` into an RGB array                  |
| Grayscale           | Luminance: `0.299R + 0.587G + 0.114B`             |
| Sepia               | 3×3 color transform matrix                        |
| Negative / invert   | 255 − value per channel                           |
| Blur                | Separable 5-tap box filter (convolution)          |
| Edge detection      | Sobel operator, gradient magnitude `√(Gx² + Gy²)` |
| Image file output   | 24-bit BMP writer (header + BGR rows)             |

---

## 🧮 Algorithms & Formulas

| Topic                                    | Formula / Method                                                                         |
| :--------------------------------------- | :--------------------------------------------------------------------------------------- |
| Linear interpolation (day-night colours) | `C(t) = C1 + (C2 − C1) · t`, with `t` clamped to [0, 1]                                  |
| Smooth transition                        | `smooth01(t) = t² (3 − 2t)` (smoothstep, no visible "steps")                             |
| Sky gradient                             | Two vertex colours (horizon, zenith) on one `GL_QUADS`; OpenGL interpolates between them |
| Single-jump physics                      | Fixed impulse `JUMP_FORCE = 13.0`, `v ← v − g·dt` (`g = 0.62`), `y ← y + v·dt`           |
| AABB collision                           | Overlap if `a.x < b.x+b.w ∧ a.x+a.w > b.x ∧ a.y < b.y+b.h ∧ a.y+a.h > b.y`               |
| Fair obstacle gap                        | `minGap = speed · (airTime + 20) + 80`, where `airTime = 2·JUMP_FORCE / GRAVITY`         |
| Speed ramp                               | `speed = 4.2 + score · 0.0025`, capped at `9.5`                                          |
| Parallax                                 | Layer scroll speed = `gameSpeed · k` (far 0.10, near 0.25, ground 1.0)                   |
| Grayscale                                | `Y = 0.299R + 0.587G + 0.114B`                                                           |
| Sepia                                    | 3×3 colour matrix applied to (R, G, B)                                                   |
| Blur                                     | Separable 5-tap box filter (horizontal then vertical), 2 passes                          |
| Edge detection                           | Sobel kernels Gx, Gy; magnitude `√(Gx² + Gy²)` on luminance                              |
| Letterboxing                             | Viewport scaled to fit while keeping 1000:450, centred, with `glScissor`                 |

---

## ⚠️ Notes

- Desktop executable is Windows only (uses `windows.h` and `PlaySound`).
- Image filters run on the CPU after `glReadPixels`, so Blur and Sobel Edge are the heaviest.
- Fixed logical resolution 1000×450; both the OpenGL window and the HTML5 Canvas scale cleanly with letterboxing.

---

## 🏙️ Obstacles

| Obstacle                       | Strategy                            |
| :----------------------------- | :---------------------------------- |
| Traffic Cone (single / double) | Single jump over                    |
| Road Barrier                   | Single jump over                    |
| Bollard Cluster                | Single jump over                    |
| Delivery Drone (high)          | Duck under _(PC / laptop only)_     |
| Delivery Drone (low)           | Single jump over                    |

---

## 📦 Final Submission Checklist

- [x] Modular C++ OpenGL & Image Processing codebase (`src/`)
- [x] Pre-compiled standalone `ChronoRun.exe` with custom icon
- [x] Live Web & Mobile PWA on Vercel with global Blob leaderboard (`docs/`)
- [x] High-resolution screenshots covering all features (`docs/screenshots/`)
- [x] PowerPoint presentation (`presentation/`)
- [x] `build.bat` one-click build script
- [ ] Demo video recording (2–3 min) — see `DEMO_VIDEO_INSTRUCTIONS.md`
- [ ] Final ZIP archive for Google Classroom submission

---

_Submitted for CSE-402 Computer Graphics & Image Processing Lab — Metropolitan University, Sylhet_
