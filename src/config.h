#pragma once

// ============================================================================
// Configuration constants
// ============================================================================
const int   WIN_W    = 1000;
const int   WIN_H    = 450;
const float GROUND_Y = 110.0f;
const float rX       = 100.0f;   // runner's fixed X position
const int   FRAME_MS = 16;       // ~60 FPS timer
const float DINO_PX  = 1.65f;    // compact pixel size for dinosaur (34*1.65 ≈ 56px tall)

// Speed (pixels per 60fps-frame). Brisk ramp, playable top speed.
const float BASE_SPEED = 4.2f;
const float MAX_SPEED  = 9.5f;
const float SPEED_RAMP = 0.0025f; // speed = BASE + score * RAMP (max around ~2120 pts)

// Single fixed jump physics (clears every obstacle in one crisp jump)
const float JUMP_FORCE = 13.0f;
const float GRAVITY    = 0.62f;

// Day-night cycle timing (seconds) - long, calm phases
const float CYCLE     = 150.0f;   // full cycle length
const float DAY_END   = 90.0f;    // 0..90   : dawn -> day -> dusk
const float FADE      = 4.0f;     // 90..94  : fade to night
const float NIGHT_END = 146.0f;   // 94..146 : night, 146..150 : fade to dawn
