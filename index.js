import connectDB from "./db/index.js";
import { app } from "./app.js";
connectDB()
  .then(() => {
    app.listen(8000, () => {
      console.log("server is running on port 8000");
    });
  })
  .catch((error) => {
    console.log("connectDB error: at index.js " + error);
  });
