import AppError from "../utils/AppError";
import db from "./db";

const testDBConnection = async (): Promise<string> => {
  try {
    await db.query(`SELECT NOW();`);

    return `Supabase DB connected`;
  } catch (error: any) {
    throw new AppError(`Database connection failed: ${error.message} `);
  }
};

export default testDBConnection;
