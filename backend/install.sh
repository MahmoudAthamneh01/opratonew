#!/bin/bash

# Oprato Backend Installation Script
# This script helps set up the backend on shared hosting

echo "🚀 Starting Oprato Backend Installation..."

# Create necessary directories
echo "📁 Creating directories..."
mkdir -p uploads/avatars
mkdir -p uploads/recipes
mkdir -p uploads/manuals
mkdir -p uploads/documents

# Set proper permissions
echo "🔒 Setting permissions..."
chmod 755 uploads/
chmod 755 uploads/avatars/
chmod 755 uploads/recipes/
chmod 755 uploads/manuals/
chmod 755 uploads/documents/

# Check if .env exists
if [ ! -f .env ]; then
    echo "⚙️ Creating .env file from template..."
    cp .env.example .env
    echo "⚠️  Please edit .env file with your configuration before proceeding"
    exit 1
fi

# Check if we have database credentials
if grep -q "your_username" .env; then
    echo "⚠️  Please update the database credentials in .env file"
    exit 1
fi

# Run database setup
echo "🗄️ Setting up database..."
php setup/database_setup.php

if [ $? -eq 0 ]; then
    echo "✅ Database setup completed successfully!"
else
    echo "❌ Database setup failed!"
    exit 1
fi

# Create .htaccess for URL rewriting
echo "🔧 Creating .htaccess for URL rewriting..."
cat > .htaccess << 'EOF'
# Oprato Backend URL Rewriting
RewriteEngine On

# Handle CORS preflight requests
RewriteCond %{REQUEST_METHOD} OPTIONS
RewriteRule ^(.*)$ $1 [R=200,L]

# Route API requests
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^api/(.*)$ index.php [QSA,L]

# Serve uploaded files
RewriteCond %{REQUEST_FILENAME} -f
RewriteRule ^uploads/(.*)$ uploads/$1 [L]

# Block direct access to sensitive files
<FilesMatch "\.(env|php)$">
    Order Allow,Deny
    Deny from all
</FilesMatch>

# Allow access to index.php and setup files
<FilesMatch "^(index|setup)\.php$">
    Order Allow,Deny
    Allow from all
</FilesMatch>
EOF

echo "📝 Testing API endpoint..."
if command -v curl &> /dev/null; then
    response=$(curl -s -o /dev/null -w "%{http_code}" "http://localhost/$(basename $PWD)/api/health")
    if [ "$response" -eq 200 ]; then
        echo "✅ API endpoint is working!"
    else
        echo "⚠️  API endpoint test returned HTTP $response"
    fi
else
    echo "ℹ️  curl not available, skipping API test"
fi

echo ""
echo "🎉 Installation completed!"
echo ""
echo "📋 Next steps:"
echo "1. Update your frontend .env file with the backend URL"
echo "2. Test the API endpoints"
echo "3. Login with the default admin credentials:"
echo "   Email: admin@oprato.com"
echo "   Password: admin123"
echo ""
echo "⚠️  Important: Change the default admin password immediately!"
echo ""
echo "🔗 API Base URL: http://yourdomain.com/$(basename $PWD)/api"
