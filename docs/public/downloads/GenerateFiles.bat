@echo off
setlocal

REM ===== Settings =====
REM Engine version to use, as named by the Epic Games Launcher
set "UNREAL_VERSION=5.5"
REM Optional: full path of the engine, e.g. D:\UE_Engines\UE_5.5 (leave empty to search for it)
set "UNREAL_FOLDER="

REM ===== Find the project =====
REM Put this file next to your .uproject, or drag and drop a .uproject onto it
set "PROJECT_FILE="
if not "%~1"=="" goto ProjectFromArgument
for %%F in ("%~dp0*.uproject") do set "PROJECT_FILE=%%~fF"
goto CheckProject

:ProjectFromArgument
if /i "%~x1"==".uproject" set "PROJECT_FILE=%~f1"

:CheckProject
if not defined PROJECT_FILE goto ErrorNoProject
if not exist "%PROJECT_FILE%" goto ErrorNoProject
for %%F in ("%PROJECT_FILE%") do set "PROJECT_DIR=%%~dpF"

REM ===== Find Unreal Engine =====
if defined UNREAL_FOLDER goto CheckEngine
for /f "tokens=2,*" %%A in ('reg query "HKLM\SOFTWARE\EpicGames\Unreal Engine\%UNREAL_VERSION%" /v InstalledDirectory 2^>nul ^| find "REG_SZ"') do set "UNREAL_FOLDER=%%B"
if not defined UNREAL_FOLDER set "UNREAL_FOLDER=%ProgramFiles%\Epic Games\UE_%UNREAL_VERSION%"

:CheckEngine
set "BUILD_BAT=%UNREAL_FOLDER%\Engine\Build\BatchFiles\Build.bat"
if not exist "%BUILD_BAT%" goto ErrorNoEngine

echo Project: "%PROJECT_FILE%"
echo Engine:  "%UNREAL_FOLDER%"

REM ===== Clean the generated files =====
for %%D in (.vs Intermediate DerivedDataCache) do if exist "%PROJECT_DIR%%%D\" (
    echo Cleaning %%D folder...
    rmdir /s /q "%PROJECT_DIR%%%D"
)
if exist "%PROJECT_DIR%*.sln" (
    echo Deleting .sln files...
    del /q "%PROJECT_DIR%*.sln"
)
echo Project cleanup complete!

REM ===== Generate the project files =====
call "%BUILD_BAT%" -projectfiles -project="%PROJECT_FILE%" -game -engine
if errorlevel 1 goto ErrorGenerate

echo Project files generated!
pause
exit /b 0

:ErrorNoProject
echo ERROR: No .uproject found. Put this file next to your .uproject, or drop a .uproject onto it.
pause
exit /b 1

:ErrorNoEngine
echo ERROR: Unreal Engine was not found in "%UNREAL_FOLDER%".
echo Update UNREAL_VERSION or UNREAL_FOLDER at the top of this file.
pause
exit /b 1

:ErrorGenerate
echo ERROR: The project files could not be generated, see the messages above.
pause
exit /b 1
