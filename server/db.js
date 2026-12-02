import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

let client;
let clientPromise;

export async function getDb() {
  const uri = process.env.MONGODB_URI?.trim();
  const dbName = process.env.MONGODB_DB_NAME?.trim() || "deplorix";

  if (!uri) {
    throw new Error("MONGODB_URI is not set in environment variables.");
  }

  if (!client || !clientPromise) {
    client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
      connectTimeoutMS: 8000,
    });
    clientPromise = client.connect().catch(async (error) => {
      const failedClient = client;
      client = undefined;
      clientPromise = undefined;
      await failedClient?.close().catch(() => undefined);
      throw error;
    });
  }

  try {
    const connectedClient = await clientPromise;
    return connectedClient.db(dbName);
  } catch (error) {
    const failedClient = client;
    client = undefined;
    clientPromise = undefined;
    await failedClient?.close().catch(() => undefined);
    throw error;
  }
}

/**
 * Saves an inquiry submitted from the main service inquiry form.
 * Required parts only: division, name, email, phone, message.
 */
export async function saveInquiry(data) {
  const db = await getDb();
  const collection = db.collection("inquiries");
  const doc = {
    division: data.division || "tech",
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    phone: data.phone.trim(),
    message: data.message.trim(),
    createdAt: new Date(),
  };
  const result = await collection.insertOne(doc);
  return { id: result.insertedId, ...doc };
}
