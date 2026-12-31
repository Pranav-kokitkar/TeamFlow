import express from "express";
import {
  joinWorkspace,
  getMyWorkspaces,
  getWorkspaceMembers,
  leaveWorkspace,
  removeMember,
  updateMemberRole,
} from "./membershipController.js";

const router = express.Router();

router.post("/join", joinWorkspace);
router.get("/my-workspaces", getMyWorkspaces);
router.delete("/:workspaceId/leave", leaveWorkspace);
router.get("/:workspaceId/members", getWorkspaceMembers);
router.delete("/:workspaceId/members/:userId", removeMember);
router.put("/:workspaceId/members/:userId/role", updateMemberRole);

export default router;
