@echo off
echo Setting JAVA_HOME to Android Studio JBR...
set "JAVA_HOME=C:\Program Files\Android\Android Studio\jbr"
set "PATH=%JAVA_HOME%\bin;%PATH%"

echo JAVA_HOME is set to: %JAVA_HOME%
echo.

echo Starting Metro Bundler in a new window...
start "React Native Packager" cmd /k "npx react-native start"

echo Waiting for Packager to initialize...
timeout /t 10

echo.
echo Running React Native Android Build...
call npx react-native run-android --no-packager
pause
