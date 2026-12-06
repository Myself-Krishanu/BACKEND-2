import "dotenv/config";
import { connectDB } from "./src/config/db.js";
import app from "./src/app.js";

await connectDB();

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});