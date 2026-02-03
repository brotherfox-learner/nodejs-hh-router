import express from "express";
import bodyParser from "body-parser";
import router from "./routes/index.js";

const app = express();
const port = 4000;

app.use(bodyParser.json());

app.get("/", (req, res) => {
  return res.send("Hello Teacher!!");
});

app.use("", router);


app.listen(port, () => {
  console.log(`Server is running at the port ${port}`);
});
