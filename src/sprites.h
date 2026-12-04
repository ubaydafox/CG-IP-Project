#pragma once

#include "colors.h"

// ============================================================================
// Dynamic Themes (Changeable anytime with [T])
// ============================================================================
struct ThemeColors {
    const char* name;
    ColorRGB body;
    ColorRGB belly;
    ColorRGB eye;
};

// ============================================================================
// Sprite array extern declarations (compact 40x34 standing, 42x18 ducking)
// ============================================================================
extern const char* DINO_RUN[4][34];
extern const char* DINO_JUMP[34];
extern const char* DINO_CRASH[34];
extern const char* DINO_DUCK_A[18];
extern const char* DINO_DUCK_B[18];

// ============================================================================
// Theme data extern declarations
// ============================================================================
extern const ThemeColors THEMES[];
extern const int THEME_COUNT;
extern int currentTheme;

// Dynamic lighting colors for the current runner theme
extern ColorRGB curBodyCol, curBellyCol, curEyeCol;
