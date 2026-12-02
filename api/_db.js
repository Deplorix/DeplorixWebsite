import { MongoClient } from "mongodb";

const globalForMongo = globalThis;

function isConnectionError(error) {
  const name = error?.name || "";
  const msg = (error?.message || "").toLowerCase();
  return (
    name === "MongoNetworkError" ||
    name === "MongoServerSelectionError" ||
    name === "MongoTopologyClosedError" ||
    msg.includes("topology is closed") ||
    msg.includes("client must be connected")
  );
}

export function resetDbCache() {
  const prev = globalForMongo._deplorixMongoClient;
  globalForMongo._deplorixMongoClient = undefined;
  globalForMongo._deplorixMongoClientPromise = undefined;
  if (prev) {
    prev.close().catch(() => undefined);
  }
}

export async function getDb() {
  const uri = process.env.MONGODB_URI?.trim();
  const dbName = process.env.MONGODB_DB_NAME?.trim() || "deplorix";

  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not defined");
  }

  if (!globalForMongo._deplorixMongoClientPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 5,
      minPoolSize: 0,
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
      socketTimeoutMS: 10000,
    });

    globalForMongo._deplorixMongoClient = client;
    globalForMongo._deplorixMongoClientPromise = client
      .connect()
      .then((connectedClient) => connectedClient)
      .catch(async (error) => {
        globalForMongo._deplorixMongoClient = undefined;
        globalForMongo._deplorixMongoClientPromise = undefined;
        await client.close().catch(() => undefined);
        throw error;
      });
  }

  try {
    const connectedClient = await globalForMongo._deplorixMongoClientPromise;
    return connectedClient.db(dbName);
  } catch (error) {
    if (isConnectionError(error)) {
      resetDbCache();
    }
    throw error;
  }
}

export async function saveInquiry(data) {
  const doc = {
    division: data.division || "tech",
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    phone: data.phone.trim(),
    message: data.message.trim(),
    createdAt: new Date(),
  };

  try {
    const db = await getDb();
    const result = await db.collection("inquiries").insertOne(doc);
    return { id: result.insertedId, ...doc };
  } catch (error) {
    if (isConnectionError(error)) {
      resetDbCache();
      const db = await getDb();
      const result = await db.collection("inquiries").insertOne(doc);
      return { id: result.insertedId, ...doc };
    }
    throw error;
  }
}
