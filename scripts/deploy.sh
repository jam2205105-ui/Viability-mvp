#!/bin/bash

# Navigate to the backend directory and install dependencies
cd backend
npm install

# Navigate to the frontend directory and install dependencies
cd ../frontend
npm install

# Build the frontend application
npm run build

# Navigate back to the root directory
cd ..

# Run database migrations
cd backend
npm run migrate

# Seed the database with initial data
npm run seed

# Start the backend server
npm start &

# Start the frontend application
cd ../frontend
npm start &

echo "Deployment completed. The application is running."