@echo off
title Chrono Run: DN Dash - Build
echo.
echo ============================================================
echo  Chrono Run: DN Dash  ^|  CSE-402 Computer Graphics Lab
echo  Building with MinGW g++  ...
echo ============================================================
echo.

set COMPILER=g++
set WINDRES=windres
where g++ >nul 2>nul
if %ERRORLEVEL% neq 0 (
    if exist "C:\Program Files\CodeBlocks\MinGW\bin\g++.exe" (
        set COMPILER="C:\Program Files\CodeBlocks\MinGW\bin\g++.exe"
        set WINDRES="C:\Program Files\CodeBlocks\MinGW\bin\windres.exe"
    ) else if exist "C:\MinGW\bin\g++.exe" (
        set COMPILER="C:\MinGW\bin\g++.exe"
        set WINDRES="C:\MinGW\bin\windres.exe"
    ) else (
        echo [ERROR] g++ not found. Please install MinGW or Code::Blocks and add it to PATH.
        if "%1" neq "--no-pause" pause
        exit /b 1
    )
)

set RES_OBJ=
if exist "src\resource.rc" (
    %WINDRES% src/resource.rc -O coff -o src/resource.res && set RES_OBJ=src/resource.res
)

%COMPILER% -O2 -static -I"include" -L"lib" src/*.cpp %RES_OBJ% -lfreeglut -lopengl32 -lglu32 -lwinmm -o ChronoRun.exe

if %ERRORLEVEL% equ 0 (
    echo.
    echo  [SUCCESS]  ChronoRun.exe is ready.
    echo.
) else (
    echo.
    echo  [ERROR]  Compilation failed. See errors above.
    if "%1" neq "--no-pause" pause
    exit /b 1
)
if "%1" neq "--no-pause" pause
