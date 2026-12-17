@echo off
cd D:\client web 2
start /b node node_modules\next\dist\bin\next dev
timeout /t 15 /nobreak >nul