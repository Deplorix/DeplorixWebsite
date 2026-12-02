import { getDb } from "./_db.js";

function classifyHealthError(err) {
  const msg = (err?.message || "").toLowerCase();
  if (msg.includes("mongodb_uri")) {
    return {
      code: "MONGODB_URI_MISSING",
      message: "MONGODB_URI is not configured in environment variables.",
    };
  }
  if (msg.includes("bad auth") || msg.includes("authentication failed")) {
    return {
      code: "MONGODB_AUTH_FAILED",
      message: "MongoDB authentication failed. Verify MONGODB_URI credentials.",
    };
  }
  if (
    err?.name === "MongoServerSelectionError" ||
    msg.includes("timed out") ||
    msg.includes("whitelist") ||
    msg.includes("ssl") ||
    msg.includes("enotfound")
  ) {
    return {
      code: "MONGODB_CONNECTION_TIMEOUT",
      message:
        "Could not reach MongoDB Atlas. Ensure 0.0.0.0/0 is allowed in MongoDB Atlas Network Access for Vercel.",
    };
  }
  return {
    code: err?.name || "DATABASE_ERROR",
    message: "Database connection unavailable.",
  };
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const db = await getDb();
    await db.command({ ping: 1 });
    return res.status(200).json({ status: "ok", database: "connected" });
  } catch (err) {
    console.error("Vercel Serverless Error /api/health:", err);
    const info = classifyHealthError(err);
    return res.status(500).json({
      status: "error",
      code: info.code,
      message: info.message,
    });
  }
}
