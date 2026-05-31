import http from "http";
import app from "./app";
import ENV from "./configs/env";

const startServer = async () => {
  try {
    const server = http.createServer(app);
    const PORT = ENV.PORT || 3000;

    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error: any) {
    console.error(error.message);
    process.exit(1);
  }
};

startServer();
