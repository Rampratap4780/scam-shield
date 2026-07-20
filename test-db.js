// test-db.js
const { MongoClient } = require('mongodb');

// Apni actual connection string yahan daalein (password encode karke)
const uri = "mongodb+srv://ram404889:Hacker%40Ram%23%24@devloperadda.5fym7v3.mongodb.net/AI?appName=DevloperAdda";

async function run() {
  console.log("Connecting to MongoDB...");
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log("✅ Success! Database direct project se connect ho gaya hai.");
  } catch (error) {
    console.error("❌ Connection failed. Reason:", error.message);
  } finally {
    await client.close();
  }
}

run();