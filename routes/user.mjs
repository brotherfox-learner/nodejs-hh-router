import { Router } from "express";

const memberRouter = Router()

memberRouter.get("/", function (req, res) {
  res.send("View all ");
});

memberRouter.get("/:id", function (req, res) {
  res.send("View an account by id");
});

memberRouter.post("/", function (req, res) {
  res.send("Create an account");
});

memberRouter.put("/:id", function (req, res) {
  res.send("Update an account by id");
});

memberRouter.delete("/:id", function (req, res) {
  res.send("Delete an account by id");
});

export default memberRouter