import { Router } from "express";
import assignmentRoutes from "./assignmentRoute.js";
import accountRoutes from "./accountRoute.js";


const router = Router();

router.use("/assignments", assignmentRoutes);
router.use("/accounts", accountRoutes);

export default router;
