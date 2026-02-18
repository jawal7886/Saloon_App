@echo off
setlocal

set PHP_PATH=C:\Users\DELL\AppData\Local\Microsoft\WinGet\Packages\PHP.PHP.8.2_Microsoft.Winget.Source_8wekyb3d8bbwe\php.exe
set PORT=%1
if "%PORT%"=="" set PORT=8091

if not exist "%PHP_PATH%" (
  echo PHP 8.2 not found at %PHP_PATH%
  echo Update PHP_PATH in start_backend.bat and retry.
  exit /b 1
)

rem Update APP_URL in .env to match the chosen port
powershell -Command "(Get-Content .env) -replace '^APP_URL=.*','APP_URL=http://127.0.0.1:%PORT%' | Set-Content .env"

rem Clear Laravel caches (best effort)
"%PHP_PATH%" artisan config:clear 1>NUL 2>NUL
"%PHP_PATH%" artisan cache:clear 1>NUL 2>NUL

rem Start PHP built-in server
"%PHP_PATH%" -S 127.0.0.1:%PORT% -t public



