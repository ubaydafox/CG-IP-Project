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
// Sprite array extern declarations (cute Chrome-style T-Rex: 20x22, duck 26x13)
// ============================================================================
extern const char* DINO_STAND[22];
extern const char* DINO_RUN[4][22];
extern const char* DINO_JUMP[22];
extern const char* DINO_CRASH[22];
extern const char* DINO_DUCK_A[13];
extern const char* DINO_DUCK_B[13];

// ============================================================================
// Theme data extern declarations
// ============================================================================
extern const ThemeColors THEMES[];
extern const int THEME_COUNT;
extern int currentTheme;

// Dynamic lighting colors for the current runner theme
extern ColorRGB curBodyCol, curBellyCol, curEyeCol;
