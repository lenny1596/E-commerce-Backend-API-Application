import { MongoClient } from "mongodb";

let client = null;
let db = null;

export async function connectToDB() {
  try {
    const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/";
    const DB_NAME = process.env.DB_NAME;

    client = new MongoClient(MONGODB_URI);
    await client.connect();
    db = client.db(DB_NAME);

    await db.command({ ping: 1 });
    console.log("Connected successfully to DB");
    return db;
  } catch (error) {
    console.error("Failed to connect to DB:", error);
    await client.close();
  }
}

export function getDB() {
  if (!db) {
    throw new Error("DB not initialized. Call connectToDB() first!");
  }

  return db;
}
