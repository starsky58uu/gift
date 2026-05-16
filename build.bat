@echo off
REM Recompile all .jsx -> .js. Run this whenever you edit a .jsx file.
REM Requires Node.js installed.
cd /d "%~dp0"
npx --yes esbuild@0.21.5 ^
  js/shared/hooks.jsx ^
  js/components/Flourish.jsx ^
  js/components/PhotoPlate.jsx ^
  js/components/Hero.jsx ^
  js/components/WaxSealLetter.jsx ^
  js/components/FanArtSpotlight.jsx ^
  js/components/Footer.jsx ^
  js/app.jsx ^
  --loader:.jsx=jsx --jsx=transform --target=es2017 --minify --outdir=js --out-extension:.js=.js --allow-overwrite
echo.
echo Build complete. Refresh your browser (F5).
pause
