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

const TABLE_NAME = "Players";

app.get("/", (req, res) => {
  res.send("API running");
});

app.get("/api/players/:name", async (req, res) => {
  try {
    const result = await dynamoDb
      .get({
        TableName: TABLE_NAME,
        Key: { name: req.params.name },
      })
      .promise();

    if (!result.Item) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json(result.Item);
  } catch (err) {
    console.error(err);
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
        TableName: TABLE_NAME,
        Item: player,
      })
      .promise();

    res.status(201).json(player);
  } catch (err) {
    console.error(err);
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
        TableName: TABLE_NAME,
        Item: player,
      })
      .promise();

    res.json(player);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(3001, () => {
  console.log("Server running on 3001");
});