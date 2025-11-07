import express from "express"
import mongoose from "mongoose";
import userRoutes from "./routes/userRoutes.mjs"

const app = express();
app.use(express.json());
const PORT = 4200;

mongoose.connect("mongodb+srv://kojo8baah_db_user:p7atHskR7uFmoRZA@cluster0.rnlqia8.mongodb.net/Node6exercise?appName=Cluster0").then(() => console.log("Connected to Mongodb")).catch((error) => console.log(error))

app.use("/api/users", userRoutes)




app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})