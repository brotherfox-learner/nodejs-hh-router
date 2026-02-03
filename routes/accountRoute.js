import { Router } from "express";
import { getAccounts, getAccountById, createAccount, updateAccount, deleteAccount } from "../controllers/accountController.js";


const accountRouter = Router();

accountRouter.get("/", getAccounts);
accountRouter.get("/:id", getAccountById);
accountRouter.post("/", createAccount);
accountRouter.put("/:id", updateAccount);
accountRouter.delete("/:id", deleteAccount);

export default accountRouter;