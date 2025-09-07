FROM node:20-alpine

# Create app directory
WORKDIR /app

# Copy package files
COPY package*.json ./
# COPY yarn.lock ./

# Install dependencies
RUN npm i -g @nestjs/cli

RUN npm install

# Copy source files
COPY . .

# Build TypeScript
# RUN yarn build

RUN npx prisma generate
# RUN npx prisma migrate dev --name init

# Expose the app port
EXPOSE 3000