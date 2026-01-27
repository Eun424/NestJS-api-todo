# Use Node LTS image
FROM node:22

# Set working directory
WORKDIR /usr/src/app

# Copy package.json and package-lock.json first
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the project
COPY . .

# Build the project
RUN npm run build

# Expose port 3000 (NestJS default)
EXPOSE 3000

# Start the app
CMD ["node", "dist/main.js"]
