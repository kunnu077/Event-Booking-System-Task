# How to Create Admin Account

## Requirements
- **Username**: Any text (e.g., "admin", "administrator", "myadmin")
- **Password**: Minimum 6 characters (e.g., "admin123", "password123", "securepass")

## Method 1: Using PowerShell (Recommended for Windows)

Open PowerShell and run:

```powershell
$body = @{
    username = "admin"
    password = "admin123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method POST -Body $body -ContentType "application/json"
```

**Replace the values:**
- Change `"admin"` to your desired username
- Change `"admin123"` to your desired password (min 6 characters)

## Method 2: Using curl (if installed)

```bash
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d "{\"username\": \"admin\", \"password\": \"admin123\"}"
```

## Method 3: Using Postman or Browser Extension

1. **URL**: `http://localhost:5000/api/auth/register`
2. **Method**: POST
3. **Headers**: 
   - `Content-Type: application/json`
4. **Body** (JSON):
```json
{
    "username": "admin",
    "password": "admin123"
}
```

## Example Credentials

You can use any combination you like:

| Username | Password | Notes |
|----------|----------|-------|
| `admin` | `admin123` | Simple and easy to remember |
| `administrator` | `password123` | More descriptive |
| `myadmin` | `securepass` | Custom choice |
| `admin2024` | `Admin@2024` | With special characters |

## After Creating Admin

1. Go to: http://localhost:3000/admin/login
2. Enter your username and password
3. You'll be redirected to the admin dashboard

## Important Notes

- ⚠️ **Password must be at least 6 characters**
- ⚠️ **Username must be unique** (if you try to create duplicate, you'll get an error)
- ✅ Username and password are case-sensitive
- ✅ You can create multiple admin accounts with different usernames

