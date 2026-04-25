const express = require("express");
const cors = require("cors");
const AWS = require("aws-sdk");

const app = express();
app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

AWS.config.update({
  region: "us-east-1",
  accessKeyId: "fake",
  secretAccessKey: "fake",
});

const dynamoDb = new AWS.DynamoDB.DocumentClient({
  endpoint: "http://localhost:8000",
});

const PLAYERS_TABLE = "Players";
const SIGNUPS_TABLE = "Signups";

app.get("/", (req, res) => {
  res.send("API running");
});

// HANGMAN ROUTES
app.get("/api/players/:name", async (req, res) => {
  try {
    const result = await dynamoDb
      .get({
        TableName: PLAYERS_TABLE,
        Key: { name: req.params.name },
      })
      .promise();

    if (!result.Item) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json(result.Item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/players", async (req, res) => {
  try {
    const { name } = req.body;

    const player = {
      name,
      wins: 0,
      losses: 0,
    };

    await dynamoDb
      .put({
        TableName: PLAYERS_TABLE,
        Item: player,
      })
      .promise();

    res.status(201).json(player);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/players/:name", async (req, res) => {
  try {
    const { wins, losses } = req.body;

    const player = {
      name: req.params.name,
      wins,
      losses,
    };

    await dynamoDb
      .put({
        TableName: PLAYERS_TABLE,
        Item: player,
      })
      .promise();

    res.json(player);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// SIGNUP FORM ROUTES
app.get("/api/signups", async (req, res) => {
  try {
    const { category } = req.query;

    const result = await dynamoDb
      .scan({
        TableName: SIGNUPS_TABLE,
      })
      .promise();

    let signups = result.Items || [];

    if (category) {
      signups = signups.filter((signup) => signup.category === category);
    }

    res.json(signups);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/signups", async (req, res) => {
  try {
    const { name, email, phone, category } = req.body;

    if (!name || !email || !phone || !category) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const signup = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      category,
      createdAt: new Date().toISOString(),
    };

    await new Promise((resolve) => setTimeout(resolve, 5000));

    await dynamoDb
      .put({
        TableName: SIGNUPS_TABLE,
        Item: signup,
      })
      .promise();

    res.status(201).json(signup);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3001, () => {
  console.log("Server running on 3001");
});