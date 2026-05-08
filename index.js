import express from "express";
import Pool from "pg-pool";
import "dotenv/config";
const app = express();
app.get("/", async (req, res) => {
  const pool = new Pool({
    host: process.env.DB_HOST, // in docker, service name is network name.
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });
  pool
    .connect()
    .then(() => {
      console.log("db is connected");
    })
    .catch((error) => {
      console.log(`error in connecting the database ${error}`);
    });
  const result = await pool.query("select $1::text as name", ["brianc"]);
  console.log("hello from", result.rows[0]);
  res.send("Simple node app for the docker compose");
});
app.listen(8000, () => {
  console.log("Server is started at 8000 ports");
});
