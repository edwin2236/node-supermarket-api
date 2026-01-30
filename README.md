# Supermarket API

A modern RESTful API for managing supermarket products built with Express, TypeScript, and Prisma ORM.

## 🚀 Tech Stack

- **Node.js** v22+ - Runtime environment
- **Express** v5 - Fast web framework
- **TypeScript** v5.9 - Type-safe JavaScript
- **Prisma** v7 - Next-generation ORM
- **PostgreSQL** - Robust relational database
- **pnpm** v10 - Fast, disk space efficient package manager
- **tsx** - Fast TypeScript execution
- **ESLint** - Code quality and style enforcement
- **Prettier** - Code formatting
- **Zod** - Schema validation
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing

## 📋 Prerequisites

- Node.js >= 22.0.0 (using nvm: `nvm use`)
- pnpm >= 9.0.0 (`npm install -g pnpm`)
- PostgreSQL database

## 🛠 Getting Started

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment variables

Copy the example environment file and update with your database connection:

```bash
cp .env.example .env
```

Edit `.env` with your database credentials:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/supermarket_db?schema=public"
NODE_ENV="development"
PORT=3000
```

### 3. Set up the database

Run database migrations:

```bash
pnpm prisma:migrate
```

Or push schema directly (for development):


```bash
pnpm prisma:push
```

Generate Prisma Client (done automatically on install):

```bash
pnpm prisma:generate
```

### 4. Start the development server

```bash
pnpm dev
```

The server will start at `http://localhost:3000`

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start development server with hot-reload (uses tsx) |
| `pnpm build` | Compile TypeScript to JavaScript |
| `pnpm start` | Run the compiled production build |
| `pnpm start:prod` | Run production build with NODE_ENV=production |
| `pnpm clean` | Remove build artifacts |
| `pnpm prisma:generate` | Generate Prisma client |
| `pnpm prisma:migrate` | Run database migrations (dev) |
| `pnpm prisma:migrate:deploy` | Deploy migrations (production) |
| `pnpm prisma:push` | Push schema to database (dev only) |
| `pnpm prisma:studio` | Open Prisma Studio GUI |
| `pnpm prisma:seed` | Run database seeds |
| `pnpm lint` | Lint TypeScript files with ESLint |
| `pnpm lint:fix` | Auto-fix linting issues |
| `pnpm format` | Format code with Prettier |
| `pnpm format:check` | Check code formatting |
| `pnpm type-check` | Type-check without emitting files |

## API Endpoints

### Health Check

- `GET /health` - Returns server status

### Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get a product by ID |
| POST | `/api/products` | Create a new product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

### Request/Response Examples

#### Create a Product

```json
POST /api/products
{
  "name": "Organic Milk",
  "description": "Fresh organic whole milk",
  "price": 4.99,
  "stock": 100,
  "sku": "MILK-ORG-001",
  "categoryId": 1
}
```

#### Response

```json
{
  "id": 1,
  "name": "Organic Milk",
  "description": "Fresh organic whole milk",
  "price": "4.99",
  "stock": 100,
  "sku": "MILK-ORG-001",
  "categoryId": 1,
  "category": {
    "id": 1,
    "name": "Dairy"
  },
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

## Project Structure

```
supermarket-api/
├── prisma/
│   └── schema.prisma      # Database schema
├── src/
│   ├── controllers/       # Route handlers
│   ├── lib/               # Shared utilities (Prisma client)
│   ├── middlewares/       # Express middlewares
│   ├── routes/            # API routes
│   └── index.ts           # Application entry point
├── .env                   # Environment variables
├── nodemon.json           # Nodemon configuration
├── package.json
├── tsconfig.json
└── README.md
```

## Database Schema

The API uses the following models:

### Product

| Field | Type | Description |
|-------|------|-------------|
| id | Int | Primary key |
| name | String | Product name (max 255 chars) |
| description | String? | Product description (optional) |
| price | Decimal | Product price (10,2 precision) |
| stock | Int | Available quantity (default: 0) |
| sku | String | Unique stock keeping unit |
| barcode | String? | Product barcode (optional, unique) |
| isActive | Boolean | Whether product is active (default: true) |
| categoryId | Int? | Foreign key to Category |
| createdAt | DateTime | Creation timestamp (UTC) |
| updatedAt | DateTime | Last update timestamp (UTC) |

### Category

| Field | Type | Description |
|-------|------|-------------|
| id | Int | Primary key |
| name | String | Category name (unique, max 100 chars) |
| description | String? | Category description (optional) |
| slug | String | URL-friendly identifier (unique) |
| isActive | Boolean | Whether category is active (default: true) |
| createdAt | DateTime | Creation timestamp (UTC) |
| updatedAt | DateTime | Last update timestamp (UTC) |

## 🔧 Development Best Practices

### Code Quality

- **ESLint**: Enforces code quality and catches common errors
- **Prettier**: Ensures consistent code formatting
- **TypeScript**: Provides type safety and better IDE support

Run linting and formatting:

```bash
# Check for issues
pnpm lint
pnpm format:check

# Auto-fix issues
pnpm lint:fix
pnpm format
```

### Path Aliases

The project uses TypeScript path aliases for cleaner imports:

```typescript
import { prisma } from '@/lib/prisma';
import { ProductController } from '@controllers/products.controller';
import { errorHandler } from '@middlewares/errorHandler';
```

### Environment Variables

Always use environment variables for sensitive data:
- Database URLs
- API keys
- Port numbers
- Environment-specific configs

Never commit `.env` files to version control!

## 🚀 Deployment

### Production Build

```bash
# Build the project
pnpm build

# Run migrations
pnpm prisma:migrate:deploy

# Start production server
pnpm start:prod
```

### Environment Setup

For production, ensure you set:
- `NODE_ENV=production`
- Secure `DATABASE_URL`
- Appropriate `PORT` and `HOST`
- CORS settings for your domain

### Docker (Optional)

You can containerize the application using Docker:

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile
COPY . .
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start:prod"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

ISC
