import { Pool } from "pg";
import ENV from "../configs/env";

const db = new Pool({
  connectionString: ENV.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

export default db;
