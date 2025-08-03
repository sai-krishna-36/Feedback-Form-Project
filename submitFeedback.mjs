// submitFeedback.mjs
import { DynamoDBClient, PutItemCommand } from "@aws-sdk/client-dynamodb";
import { v4 as uuidv4 } from "uuid";

const ddbClient = new DynamoDBClient({ region: "ap-south-1" }); // update if needed
const TABLE_NAME = "FeedbackTable";

export const handler = async (event) => {
  try {
    const body = JSON.parse(event.body);
    const feedbackId = uuidv4();
    const name = body.name;
    const message = body.message;
    const timestamp = new Date().toISOString();

    const command = new PutItemCommand({
      TableName: TABLE_NAME,
      Item: {
        feedbackId: { S: feedbackId },
        name: { S: name },
        message: { S: message },
        timestamp: { S: timestamp },
      },
    });

    await ddbClient.send(command);

    return {
      statusCode: 200,
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify({ message: "Feedback submitted successfully!" }),
    };
  } catch (err) {
    console.error("Error saving feedback:", err);
    return {
      statusCode: 500,
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify({ message: "Internal Server Error" }),
    };
  }
};