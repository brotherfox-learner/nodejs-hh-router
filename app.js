import express from "express";
import bodyParser from "body-parser";
import memberRouter from "./routes/user.mjs";
import assignmentsRouter from "./routes/assignments.mjs";

const app = express();
const port = 4001;

app.use(bodyParser.json());
app.use("/accounts", memberRouter)
app.use("/assignments", assignmentsRouter)

app.get("/", (req, res) => {
  return res.send("Hello Teacher!!");
});


app.listen(port, () => {
  console.log(`Server is running at the port ${port}`);
});
