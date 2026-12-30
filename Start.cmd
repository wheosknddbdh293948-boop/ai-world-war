@echo off
setlocal
set "APP=%~dp0AI-World-War-v0.4.html"
for %%B in ("%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles%\Google\Chrome\Application\chrome.exe" "%LocalAppData%\Google\Chrome\Application\chrome.exe") do (
 if exist "%%~B" (
  start "" "%%~B" --app="file:///%APP:\=/%" --window-size=1360,920
  exit /b
 )
)
start "" "%APP%"
