# Node.js Express TypeScript REST API

A production-ready Node.js REST API starter template built with Express, TypeScript, and Prisma ORM.

## Features

- **Express.js** - Fast, unopinionated web framework
- **TypeScript** - Type-safe JavaScript
- **Prisma ORM** - Modern database toolkit
- **JWT Authentication** - Secure token-based authentication
- **bcrypt** - Password hashing
- **express-validator** - Request validation
- **File Upload** - Multer-based file upload support
- **Authorization** - Role-based access control
- **Pagination** - Offset-based and cursor-based pagination
- **Rate Limiting** - API rate limiting
- **Security** - Helmet, CORS, compression

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- MySQL or PostgreSQL database

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd node-express-prisma-rest
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:

For **MySQL**:
```env
DATABASE_URL="mysql://username:password@localhost:3306/mydb"
TOKEN_SECRET="your-secret-key-here"
PORT=8080
```

For **PostgreSQL**:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/mydb?schema=public"
TOKEN_SECRET="your-secret-key-here"
PORT=8080
```

**Important:** Replace `TOKEN_SECRET` with a strong, random secret key for JWT token signing.

4. Run Prisma migrations:
```bash
npx prisma migrate dev
```

5. Generate Prisma Client:
```bash
npx prisma generate
```

6. Create uploads directory (for file uploads):
```bash
mkdir -p uploads/images
```

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm run start` - Start production server

## API Endpoints

### Authentication

#### Register
```http
POST /api/v1/register
Content-Type: application/json

{
  "phone": "09771234567"
}
```

**Response:**
```json
{
  "message": "We are sending OTP to 09771234567.",
  "phone": "771234567",
  "token": "random-token-string"
}
```

#### Verify OTP
```http
POST /api/v1/verify-otp
Content-Type: application/json

{
  "phone": "771234567",
  "token": "random-token-string",
  "otp": "123456"
}
```

**Response:**
```json
{
  "message": "Successfully OTP is verified",
  "phone": "771234567",
  "token": "verification-token"
}
```

#### Confirm Password
```http
POST /api/v1/confirm-password
Content-Type: application/json

{
  "token": "verification-token",
  "phone": "771234567",
  "password": "12345678"
}
```

**Response:**
```json
{
  "message": "Successfully created an account.",
  "token": "jwt-token",
  "user_id": 1,
  "randomToken": "random-token"
}
```

#### Login
```http
POST /api/v1/login
Content-Type: application/json

{
  "phone": "09771234567",
  "password": "12345678"
}
```

**Response:**
```json
{
  "message": "Successfully Logged In.",
  "token": "jwt-token",
  "user_id": 1,
  "randomToken": "random-token"
}
```

#### Refresh Token
```http
POST /api/v1/refresh-token
Authorization: Bearer <jwt-token>
Content-Type: application/json

{
  "user_id": 1,
  "randomToken": "random-token"
}
```

**Response:**
```json
{
  "message": "Successfully sent a new token.",
  "token": "new-jwt-token",
  "user_id": 1,
  "randomToken": "new-random-token"
}
```

### Admin Routes

#### Upload Profile Image
```http
PUT /api/v1/admins/upload
Authorization: Bearer <jwt-token>
Content-Type: multipart/form-data

Form Data:
- avatar: <file>
```

**Response:**
```json
{
  "message": "Successfully uploaded the image.",
  "profile": "uploads/images/filename.jpg"
}
```

#### Get Admins (Pagination)
```http
GET /api/v1/admins?page=1&limit=10
Authorization: Bearer <jwt-token>
```

**Response:**
```json
{
  "total": 100,
  "data": [...],
  "currentPage": 1,
  "previousPage": null,
  "nextPage": 2,
  "lastPage": 10,
  "countPerPage": 10
}
```

## Project Structure

```
├── prisma/
│   ├── migrations/     # Database migrations
│   └── schema.prisma   # Prisma schema
├── src/
│   ├── controllers/    # Request handlers
│   ├── middlewares/    # Express middlewares
│   ├── routes/         # Route definitions
│   ├── services/       # Business logic
│   ├── utils/          # Utility functions
│   └── index.ts        # Application entry point
├── uploads/            # Uploaded files (not in git)
└── dist/               # Compiled JavaScript (not in git)
```

## Authorization

The project includes a flexible authorization system. You can use it as middleware or as a function:

**As Middleware:**
```typescript
import authorise from './middlewares/authorise';

router.get('/admins', isAuth, authorise(false, "user"), adminController.index);
```

**As Function:**
```typescript
import { authorise } from './utils/authorise';

authorise(true, user, "admin");
```

**Parameters:**
- `true, "admin"` - Only allow if role is "admin"
- `false, "user"` - Disallow if role is "user"
- `true, "admin"` === `false, "user", "supplier"`

## Pagination

The project supports both offset-based and cursor-based pagination.

### Offset-based Pagination
```typescript
import { offset } from '../utils/paginate';

const admins = await offset(
  prisma.admin,
  page,
  limit,
  filters,
  order,
  fields
);
```

### Cursor-based Pagination
```typescript
import { cursor } from '../utils/paginate';

const cursors = req.query.cursor ? { id: +req.query.cursor } : null;
const admins = await cursor(
  prisma.admin,
  cursors,
  limit,
  filters,
  order,
  fields
);
```

## File Upload

File uploads are configured to accept images (PNG, JPG, JPEG) with a maximum size of 2MB. Files are stored in the `uploads/images` directory.

For production, consider using cloud storage services like AWS S3 or DigitalOcean Spaces instead of the local file system.

## Security Features

- **Helmet** - Sets various HTTP headers for security
- **CORS** - Cross-Origin Resource Sharing configuration
- **Rate Limiting** - Prevents API abuse
- **JWT Authentication** - Secure token-based auth
- **bcrypt** - Password hashing
- **Input Validation** - Request validation with express-validator

## Development

1. Start the development server:
```bash
npm run dev
```

2. The server will run on `http://localhost:8080` (or the port specified in `.env`)

3. For database management, use Prisma Studio:
```bash
npx prisma studio
```

## Production

1. Build the project:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

## License

ISC
