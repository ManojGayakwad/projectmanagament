import { configDotenv } from "dotenv";
import app from "./app.js";
import connectDB from "./db/db.js";

configDotenv();

const port = process.env.PORT || 3000;


connectDB().then(()=>{
  app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`);
  });
}).catch((err)=>{
  console.error("MongoDB Connection error", err)
  process.exit(1);
})


// app.listen(port, () => {
//   console.log(`Example app listening on port http://localhost:${port}`);
// });