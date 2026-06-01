import http from "http";
import app from "./app";
import ENV from "./configs/env";
import testDBConnection from "./database/test";
import testStorage from "./storage/test";

const startServer = async () => {
  try {
    const dbConnStr = await testDBConnection();
    const strgConnStr = await testStorage();

    const server = http.createServer(app);
    const PORT = ENV.PORT || 3000;

    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(dbConnStr);
      console.log(strgConnStr);
    });
  } catch (error: any) {
    console.error(error);
    process.exit(1);
  }
};

startServer();
