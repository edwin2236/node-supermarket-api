# Build stage
FROM node:24-alpine AS builder

# Install OpenSSL (required for Prisma)
RUN apk add --no-cache openssl

WORKDIR /app

# Enable corepack for pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

# Copy package management files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Remove postinstall script to avoid prisma generate error
RUN sed -i '/"postinstall":/d' package.json

# Install dependencies (including devDependencies for building)
RUN pnpm install --frozen-lockfile

# Copy source code and config files
COPY . .

# Generate Prisma client
RUN pnpm prisma:generate

# Build the application
# This runs swc for src and generated, and the fix-imports script
RUN pnpm build

# Copy Prisma binaries to dist
RUN cp generated/prisma/lib* dist/generated/prisma/ || true

# Production stage
FROM node:24-alpine AS runner

ENV NODE_ENV=production

# Install OpenSSL (required for Prisma)
RUN apk add --no-cache openssl

WORKDIR /app

# Enable corepack for pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

# Copy package management files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Remove postinstall script to avoid prisma generate error
RUN sed -i '/"postinstall":/d' package.json

# Install only production dependencies
RUN pnpm install --prod --frozen-lockfile

# Copy built application from builder
COPY --from=builder /app/dist ./dist
# Copy prisma schema if needed for migrations or runtime checks
COPY --from=builder /app/prisma ./prisma

# Expose the application port
EXPOSE $NODE_PORT

# Start the application
CMD ["pnpm", "start:prod"]
