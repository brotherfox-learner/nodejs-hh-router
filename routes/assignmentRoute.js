import { Router } from "express";
import { getAssignments, getAssignmentById, createAssignment, updateAssignment, deleteAssignment, getAssignmentComments, createAssignmentComment, deleteAssignmentComment } from "../controllers/assignmentController.js";

const assignmentRouter = Router();

assignmentRouter.get("/", getAssignments);
assignmentRouter.get("/:id", getAssignmentById);
assignmentRouter.post("/", createAssignment);
assignmentRouter.put("/:id", updateAssignment);
assignmentRouter.delete("/:id", deleteAssignment);
assignmentRouter.get("/:id/comments", getAssignmentComments);
assignmentRouter.post("/:id/comments", createAssignmentComment);
assignmentRouter.delete("/:id/comments", deleteAssignmentComment);

export default assignmentRouter;  