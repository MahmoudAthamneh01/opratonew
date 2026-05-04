@echo off
echo 🚀 Starting Oprato Backend Installation...

REM Create necessary directories
echo 📁 Creating directories...
if not exist "uploads" mkdir uploads
if not exist "uploads\avatars" mkdir uploads\avatars
if not exist "uploads\recipes" mkdir uploads\recipes
if not exist "uploads\manuals" mkdir uploads\manuals
if not exist "uploads\documents" mkdir uploads\documents

REM Check if .env exists
if not exist ".env" (
    echo ⚙️ Creating .env file from template...
    copy .env.example .env
    echo ⚠️  Please edit .env file with your configuration before proceeding
    pause
    exit /b 1
)

REM Check if we have database credentials
findstr "your_username" .env >nul
if %errorlevel% equ 0 (
    echo ⚠️  Please update the database credentials in .env file
    pause
    exit /b 1
)

REM Run database setup
echo 🗄️ Setting up database...
php setup\database_setup.php

if %errorlevel% equ 0 (
    echo ✅ Database setup completed successfully!
) else (
    echo ❌ Database setup failed!
    pause
    exit /b 1
)

REM Create .htaccess for URL rewriting
echo 🔧 Creating .htaccess for URL rewriting...
(
echo # Oprato Backend URL Rewriting
echo RewriteEngine On
echo.
echo # Handle CORS preflight requests
echo RewriteCond %%{REQUEST_METHOD} OPTIONS
echo RewriteRule ^^(.*)$ $1 [R=200,L]
echo.
echo # Route API requests
echo RewriteCond %%{REQUEST_FILENAME} !-f
echo RewriteCond %%{REQUEST_FILENAME} !-d
echo RewriteRule ^^api/(.*)$ index.php [QSA,L]
echo.
echo # Serve uploaded files
echo RewriteCond %%{REQUEST_FILENAME} -f
echo RewriteRule ^^uploads/(.*)$ uploads/$1 [L]
echo.
echo # Block direct access to sensitive files
echo ^<FilesMatch "\.(env|php)$"^>
echo     Order Allow,Deny
echo     Deny from all
echo ^</FilesMatch^>
echo.
echo # Allow access to index.php and setup files
echo ^<FilesMatch "^^(index|setup)\.php$"^>
echo     Order Allow,Deny
echo     Allow from all
echo ^</FilesMatch^>
) > .htaccess

echo.
echo 🎉 Installation completed!
echo.
echo 📋 Next steps:
echo 1. Update your frontend .env file with the backend URL
echo 2. Test the API endpoints
echo 3. Login with the default admin credentials:
echo    Email: admin@oprato.com
echo    Password: admin123
echo.
echo ⚠️  Important: Change the default admin password immediately!
echo.
echo 🔗 API Base URL: http://yourdomain.com/backend/api
echo.
pause
