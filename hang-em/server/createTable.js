const AWS = require("aws-sdk");

AWS.config.update({
  region: "us-east-1",
  accessKeyId: "fake",
  secretAccessKey: "fake",
});

const dynamodb = new AWS.DynamoDB({
  endpoint: "http://localhost:8000",
});

// PLAYERS TABLE
const playersTable = {
  TableName: "Players",
  KeySchema: [{ AttributeName: "name", KeyType: "HASH" }],
  AttributeDefinitions: [{ AttributeName: "name", AttributeType: "S" }],
  BillingMode: "PAY_PER_REQUEST",
};

// SIGNUPS TABLE
const signupsTable = {
  TableName: "Signups",
  KeySchema: [{ AttributeName: "id", KeyType: "HASH" }],
  AttributeDefinitions: [{ AttributeName: "id", AttributeType: "S" }],
  BillingMode: "PAY_PER_REQUEST",
};

// CREATE PLAYERS
dynamodb.createTable(playersTable, (err, data) => {
  if (err && err.code !== "ResourceInUseException") {
    console.error("Error creating Players table:", err);
  } else {
    console.log("Players table ready");
  }
});

// CREATE SIGNUPS
dynamodb.createTable(signupsTable, (err, data) => {
  if (err && err.code !== "ResourceInUseException") {
    console.error("Error creating Signups table:", err);
  } else {
    console.log("Signups table ready");
  }
});