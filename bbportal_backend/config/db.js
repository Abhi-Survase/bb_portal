import mysql from "mysql2/promise";
import dotenv from "dotenv";
import logger from "./../utils/logger.js";

dotenv.config();

export const student_metadata_db = mysql.createPool({
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_SCHEMA,
  port: process.env.MYSQL_PORT,
  // allowPublicKeyRetrieval: true,
  ssl: { rejectUnauthorized: false },
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 5,
});

(async () => {
  try {
    const connection = await student_metadata_db.getConnection();
    logger.info("Connection Successful with DB");
    connection.release(); // release back to pool
  } catch (err) {
    logger.error("Connection failed with DB -", err);
  }
})();

student_metadata_db.on("connection", (connection) => {
  connection.on("error", (err) => {
    logger.error("DB Connection Error:", err);
  });
  connection.on("close", () => {
    logger.info("DB Connection Closed");
  });
  connection.on("acquire", () => {
    logger.info("DB Connection Acquired");
  });
});
