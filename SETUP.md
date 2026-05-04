# Oprato Backend & Frontend Setup Guide

This guide will help you set up the complete Oprato system with both frontend and backend.

## 📋 Prerequisites

- **PHP 8.0+** with MySQL extension
- **Node.js 18+** and npm
- **MySQL 5.7+** or MariaDB
- **Web server** (Apache/Nginx) or shared hosting account
- **DeepSeek AI API Key** (for AI features)

## 🚀 Quick Setup

### 1. Clone the Repository
```bash
git clone https://github.com/your-repo/oprato.git
cd oprato
```

### 2. Backend Setup

#### For Shared Hosting (Hostinger, etc.)
1. Upload the `backend` folder to your hosting account
2. Create a MySQL database through your hosting panel
3. Navigate to the backend folder and run:
```bash
# Copy environment file
cp .env.example .env

# Edit .env with your database credentials
nano .env
```

4. Update these values in `.env`:
```env
DB_HOST=localhost
DB_NAME=your_database_name
DB_USER=your_database_user
DB_PASS=your_database_password
DEEPSEEK_API_KEY=your_deepseek_api_key
JWT_SECRET=your_secure_random_string
```

5. Run the installation script:
```bash
# For Linux/Mac
bash install.sh

# For Windows
install.bat

# Or manually
php setup/database_setup.php
```

#### For Local Development
1. Install XAMPP, WAMP, or similar local server
2. Create a database named `oprato_db`
3. Follow the same steps as shared hosting but use local URLs

### 3. Frontend Setup

1. Navigate to the project root
2. Install dependencies:
```bash
npm install
```

3. Configure environment:
```bash
cp .env.example .env.local
```

4. Update `.env.local`:
```env
VITE_API_URL=https://yourdomain.com/backend/api
VITE_APP_NAME=Oprato
```

5. Start development server:
```bash
npm run dev
```

## 🔧 Configuration Details

### Backend Configuration

#### Database Tables
The backend automatically creates these tables:
- `users` - User accounts and profiles
- `branches` - Restaurant branches
- `categories` - Manual and recipe categories
- `manuals` - Operation manuals
- `recipes` - Recipe database with ingredients
- `notifications` - User notifications
- `analytics` - Activity tracking
- `ai_chat_logs` - AI interaction history

#### API Endpoints
All endpoints are prefixed with `/api/`:
- `/auth` - Authentication (login, register, logout)
- `/recipes` - Recipe management
- `/manuals` - Manual management
- `/ai` - AI content generation
- `/notifications` - Notification system
- `/upload` - File upload handling
- `/analytics` - Reporting and analytics

#### File Structure
```
backend/
├── api/                 # API endpoints
├── config/              # Database configuration
├── core/               # Core utilities and bootstrap
├── setup/              # Database setup scripts
├── uploads/            # Uploaded files
│   ├── avatars/
│   ├── recipes/
│   ├── manuals/
│   └── documents/
├── .env.example        # Environment template
├── index.php          # Main API router
└── README.md          # Backend documentation
```

### Frontend Configuration

#### Environment Variables
```env
VITE_API_URL=https://yourdomain.com/backend/api
VITE_APP_NAME=Oprato
VITE_DEEPSEEK_API_KEY=optional_for_direct_calls
```

#### API Integration
The frontend uses TypeScript classes for API communication:
- `ApiClient` - Main HTTP client
- `AuthAPI` - Authentication methods
- `RecipesAPI` - Recipe operations
- `ManualsAPI` - Manual operations
- `AIAPI` - AI content generation

## 🔐 Security Configuration

### JWT Authentication
- Tokens expire after 1 hour (configurable)
- Refresh tokens stored in database
- Secure session management

### File Upload Security
- File type validation
- Size limits (configurable)
- Secure file storage
- Directory traversal protection

### Database Security
- Prepared statements for SQL injection prevention
- Password hashing with bcrypt
- Role-based access control

## 🌐 Deployment

### Shared Hosting Deployment

1. **Upload Files:**
   - Upload `backend` folder to your hosting account
   - Upload built frontend files to public directory

2. **Database Setup:**
   - Create MySQL database through hosting panel
   - Run database setup script via web browser or SSH

3. **URL Configuration:**
   - Update frontend `.env` with production API URL
   - Configure Apache/Nginx rewrite rules

4. **SSL Configuration:**
   - Enable SSL certificate
   - Update API URLs to use HTTPS

### Production Checklist

- [ ] Change default admin password
- [ ] Set strong JWT secret
- [ ] Configure proper file permissions
- [ ] Enable HTTPS
- [ ] Set up database backups
- [ ] Configure error logging
- [ ] Test all API endpoints
- [ ] Verify file upload functionality

## 🧪 Testing

### Backend Testing
```bash
# Test health endpoint
curl https://yourdomain.com/backend/api/health

# Test authentication
curl -X POST https://yourdomain.com/backend/api/auth?action=login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@oprato.com","password":"admin123"}'
```

### Frontend Testing
```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔧 Troubleshooting

### Common Issues

#### "Database connection failed"
- Check database credentials in `.env`
- Verify database server is running
- Ensure database exists

#### "CORS errors"
- Update `CORS_ALLOWED_ORIGINS` in backend `.env`
- Check frontend URL configuration
- Verify server CORS headers

#### "File upload fails"
- Check directory permissions (755 for uploads)
- Verify PHP upload limits
- Check available disk space

#### "AI features not working"
- Verify DeepSeek API key
- Check internet connectivity
- Review API usage limits

### Debug Mode

Enable debug mode in backend `.env`:
```env
APP_DEBUG=true
```

This will show detailed error messages for troubleshooting.

## 📞 Support

For technical support:
1. Check the troubleshooting section
2. Review server/PHP error logs
3. Test API endpoints individually
4. Verify environment configuration

## 🔄 Updates

To update the system:
1. Backup database and files
2. Pull latest changes
3. Run database migrations if needed
4. Update dependencies
5. Test functionality

## 📊 Default Credentials

After setup, login with:
- **Email:** admin@oprato.com
- **Password:** admin123

**⚠️ Important:** Change these credentials immediately after first login!
