#pragma once

// ============================================================================
// Scene Rendering
// ============================================================================
void renderBackground();
void renderGround();
void renderRunner();
void drawCone(float ox);
void renderObstacles();
void renderParticles();
void renderHitboxes();
void drawRestartIcon(float cx, float cy);
void renderHUD();
void display();
int  hitThemeSwatch(float wx, float wy);
