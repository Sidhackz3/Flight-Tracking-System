#!/usr/bin/env bash
# Start server (background) and client
cd server
npm install
cp .env.example .env
npm run seed
npm start &

cd ../client
npm install
npm run dev
