const AWS = require("aws-sdk");

AWS.config.update({
  region: "us-east-1",
  accessKeyId: "fake",
  secretAccessKey: "fake",
});

const dynamodb = new AWS.DynamoDB({
  endpoint: "http://localhost:8000",
});

const params = {
  TableName: "Players",
  KeySchema: [{ AttributeName: "name", KeyType: "HASH" }],
  AttributeDefinitions: [{ AttributeName: "name", AttributeType: "S" }],
  BillingMode: "PAY_PER_REQUEST",
};

dynamodb.createTable(params, (err, data) => {
  if (err) {
    console.error("Error creating table:", err);
  } else {
    console.log("Table created successfully:", data.TableDescription.TableName);
  }
});