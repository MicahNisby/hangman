# Hangman Enhancements

This project is an enhanced Hangman game built with React and Vite. It allows a player to log in by name, tracks wins and losses in DynamoDB, shows the current player and winning percentage on the frontend, and prevents repeated guesses from counting multiple times.

---

## Features

### Hangman Game
- Player login by name
- New player creation if the name is not already in the database
- Tracks wins and losses
- Displays winning percentage
- Prevents repeated guessed letters from being counted twice
- Uses fetch and async/await to connect the React UI to API endpoints

### Controlled Signup Form
- Controlled React form (name, email, phone, category)
- Real-time validation with error messages
- Disabled submit button until valid
- Async API integration with Express + DynamoDB
- Save status states (READY, SAVING, SUCCESS, ERROR)
- useEffect to fetch saved signups
- Dynamic category filtering

---

## Tech Stack
- React
- Vite
- Express
- DynamoDB Local
- Docker Compose

---

## API Routes

### Player Routes
- GET /api/players/:name
- POST /api/players
- PUT /api/players/:name

### Signup Routes
- GET /api/signups
- POST /api/signups
- GET /api/signups?category=college

---

## Database

- Player stats are stored in the **Players** table
- Signup form data is stored in the **Signups** table

---

## How to Run

### 1. Start Docker (DynamoDB)
```bash
docker compose up -d