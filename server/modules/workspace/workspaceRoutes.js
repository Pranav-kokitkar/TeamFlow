import express from "express";
import authMiddleware from "../../middleware/authMiddleware.js";
import {
  createWorkspace,
  getWorkspaceDetails,
  updateWorkspace,
  toggleInviteCode,
  deleteWorkspace,
} from "./workspaceController.js";

const router = express.Router();

router.post("/", createWorkspace);
router.get("/:workspaceId", getWorkspaceDetails);
router.put("/:workspaceId", updateWorkspace);
router.delete("/:workspaceId", deleteWorkspace);
router.put("/:workspaceId/invite", toggleInviteCode);

export default router;
