# Oprato Backend

This is the backend API for the Oprato restaurant operations management platform.

## Features

- **RESTful API** with comprehensive endpoints
- **JWT Authentication** with session management
- **DeepSeek AI Integration** for content generation
- **File Upload Management** with type validation
- **Multilingual Support** (English & Arabic)
- **Role-based Access Control** (Admin, Manager, Staff, Viewer)
- **Analytics & Reporting** system
- **Notification System** with real-time support

## Setup Instructions

### 1. Environment Configuration

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Update the `.env` file with your configuration:
```env
# Database Configuration
DB_HOST=localhost
DB_NAME=oprato_db
DB_USER=your_username
DB_PASS=your_password

# DeepSeek AI Configuration
DEEPSEEK_API_KEY=your_deepseek_api_key

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here

# Other configurations...
```

### 2. Database Setup

1. Create a MySQL database named `oprato_db`
2. Run the database setup script:
```bash
php setup/database_setup.php
```

This will create all necessary tables and insert default data.

### 3. Directory Permissions

Make sure the uploads directory is writable:
```bash
chmod 755 uploads/
chmod 755 uploads/avatars/
chmod 755 uploads/recipes/
chmod 755 uploads/manuals/
chmod 755 uploads/documents/
```

### 4. Shared Hosting Setup (Hostinger)

1. Upload all backend files to your hosting account
2. Create the database using your hosting control panel
3. Update the `.env` file with your hosting database credentials
4. Set up URL rewriting by creating `.htaccess` in the backend root:

```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^api/(.*)$ index.php [QSA,L]
```

## API Endpoints

### Authentication
- `POST /api/auth?action=login` - User login
- `POST /api/auth?action=register` - User registration
- `POST /api/auth?action=logout` - User logout
- `GET /api/auth?action=me` - Get current user
- `PUT /api/auth?action=profile` - Update profile
- `POST /api/auth?action=change-password` - Change password

### AI Assistant
- `POST /api/ai?action=generate-manual` - Generate operation manual
- `POST /api/ai?action=generate-recipe` - Generate recipe
- `POST /api/ai?action=improve-content` - Improve existing content
- `POST /api/ai?action=ask-question` - General AI assistance

### Recipes
- `GET /api/recipes` - Get recipes with filtering
- `GET /api/recipes?id={id}` - Get single recipe
- `POST /api/recipes` - Create recipe
- `PUT /api/recipes?id={id}` - Update recipe
- `DELETE /api/recipes?id={id}` - Delete recipe

### Manuals
- `GET /api/manuals` - Get manuals with filtering
- `GET /api/manuals?id={id}` - Get single manual
- `POST /api/manuals` - Create manual
- `PUT /api/manuals?id={id}` - Update manual
- `DELETE /api/manuals?id={id}` - Delete manual

### Notifications
- `GET /api/notifications` - Get user notifications
- `PUT /api/notifications?id={id}` - Mark notification as read/unread
- `PUT /api/notifications?action=mark-all-read` - Mark all as read
- `DELETE /api/notifications?id={id}` - Delete notification
- `POST /api/notifications` - Create notification (admin only)

### File Upload
- `POST /api/upload?type={type}` - Upload file
- `GET /api/upload?file={filename}&subdir={subdir}` - Get file
- `DELETE /api/upload?file={filename}&subdir={subdir}` - Delete file

### Analytics
- `GET /api/analytics?type=dashboard` - Dashboard analytics
- `GET /api/analytics?type=detailed` - Detailed analytics
- `GET /api/analytics?type=categories` - Category statistics

### Categories
- `GET /api/categories` - Get categories
- `POST /api/categories` - Create category (admin only)
- `PUT /api/categories?id={id}` - Update category (admin only)
- `DELETE /api/categories?id={id}` - Delete category (admin only)

### Branches
- `GET /api/branches` - Get branches
- `GET /api/branches?id={id}` - Get single branch
- `POST /api/branches` - Create branch (admin only)
- `PUT /api/branches?id={id}` - Update branch
- `DELETE /api/branches?id={id}` - Delete branch (admin only)

### Users
- `GET /api/users` - Get users (admin/manager only)
- `GET /api/users?id={id}` - Get single user
- `POST /api/users` - Create user (admin only)
- `PUT /api/users?id={id}` - Update user
- `DELETE /api/users?id={id}` - Delete user (admin only)

### Health Check
- `GET /api/health` - API health check

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

## Request/Response Format

### Request Format
- Content-Type: `application/json`
- Body: JSON formatted data

### Response Format
```json
{
  "success": true,
  "data": {...},
  "message": "Optional message"
}
```

### Error Response Format
```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

## Database Schema

The database includes the following main tables:
- `users` - User accounts and profiles
- `branches` - Restaurant branches
- `categories` - Manual and recipe categories
- `manuals` - Operation manuals
- `recipes` - Recipe database
- `recipe_ingredients` - Recipe ingredients
- `notifications` - User notifications
- `user_sessions` - JWT session management
- `ai_chat_logs` - AI interaction logs
- `analytics` - Activity analytics

## Security Features

- Password hashing with bcrypt
- JWT token validation
- SQL injection prevention with prepared statements
- File upload validation
- Role-based access control
- CORS protection
- Input sanitization

## Multilingual Support

The API supports both English and Arabic:
- Database fields include both English and Arabic versions (e.g., `name` and `name_ar`)
- AI responses can be generated in both languages
- Content management supports RTL languages

## File Management

Uploaded files are organized by type:
- `uploads/avatars/` - User profile pictures
- `uploads/recipes/` - Recipe images
- `uploads/manuals/` - Manual images and covers
- `uploads/documents/` - Document attachments

## Default Credentials

After running the database setup, you can login with:
- **Email:** admin@oprato.com
- **Password:** admin123

**⚠️ Important:** Change the default admin password immediately after setup!

## Troubleshooting

### Common Issues

1. **Database connection failed**
   - Check database credentials in `.env`
   - Ensure MySQL service is running
   - Verify database exists

2. **File upload errors**
   - Check directory permissions
   - Verify upload limits in PHP configuration
   - Ensure sufficient disk space

3. **JWT token errors**
   - Verify JWT_SECRET is set in `.env`
   - Check token expiry settings
   - Ensure proper Authorization header format

4. **DeepSeek AI errors**
   - Verify API key is correct
   - Check internet connectivity
   - Review API usage limits

## Production Deployment

For production deployment:

1. Set `APP_DEBUG=false` in `.env`
2. Use strong JWT secrets
3. Configure proper SSL certificates
4. Set up regular database backups
5. Monitor API usage and performance
6. Configure proper error logging

## Support

For technical support or questions, please refer to the project documentation or contact the development team.
