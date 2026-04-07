# Hangman Enhancements

This project is an enhanced Hangman game built with React and Vite. It allows a player to log in by name, tracks wins and losses in DynamoDB, shows the current player and winning percentage on the frontend, and prevents repeated guesses from counting multiple times.

## Features
- Player login by name
- New player creation if the name is not already in the database
- Tracks wins and losses
- Displays winning percentage
- Prevents repeated guessed letters from being counted twice
- Uses fetch and async/await to connect the React UI to API endpoints

## Tech Stack
- React
- Vite
- Express
- DynamoDB Local
- Docker Compose

## API Routes
- GET /api/players/:name
- POST /api/players
- PUT /api/players/:name

## How to Run

### Frontend
npm install
npm run dev

### Backend
cd server
npm install
npm start

### Database
docker-compose up

## Notes
The player stats are stored in a DynamoDB table called Players.