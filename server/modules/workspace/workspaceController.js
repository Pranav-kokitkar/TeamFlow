import Workspace from "./Workspace.js";
import Membership from "../membership/Membership.js";
import crypto from "crypto";

const createWorkspace = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Workspace name is required" });
    }

    console.log(req.user.userId);

    const inviteCode = crypto.randomBytes(6).toString("hex").toUpperCase();

    const workspace = await Workspace.create({
      name,
      description,
      createdBy: req.user.userId,
      inviteCode,
    });

    const membership = await Membership.create({
      userId: req.user.userId,
      workspaceId: workspace._id,
      role: "admin",
    });

    return res.status(201).json({
      message: "Workspace created successfully",
      workspace,
    });
  } catch (error) {
    return res
      .status(400)
      .json({ message: "failed to create workspace", error: error.message });
  }
};

const getWorkspaceDetails = async (req, res) => {
  try {
    const { workspaceId } = req.params;

    if (!workspaceId) {
      return res.status(400).json({ message: "Workspace ID is required" });
    }

    const workspaceDetails = await Workspace.findById(workspaceId).select(
      "name description inviteCode createdBy",
    );

    if (!workspaceDetails) {
      return res.status(404).json({ message: "Workspace not found" });
    }
    return res.status(200).json({ workspaceDetails: workspaceDetails });
  } catch (error) {
    return res.status(400).json({
      message: "Failed to get workspace details",
      error: error.message,
    });
  }
};

const updateWorkspace = async (req, res) => {
  try {
    const { workspaceId } = req.params;
    const { name, description } = req.body;

    if (!workspaceId) {
      return res.status(400).json({ message: "Workspace ID is required" });
    }

    const membership = await Membership.findOne({
      userId: req.user.userId,
      workspaceId,
    });

    if (!membership || membership.role !== "admin") {
      return res
        .status(403)
        .json({ message: "User is not authorized to update this workspace" });
    }

    const updatedWorkspace = await Workspace.findByIdAndUpdate(
      workspaceId,
      { name, description },
      {
        new: true,
        runValidators: true,
      },
    );

    return res.status(200).json({
      message: "Workspace updated successfully",
      workspace: updatedWorkspace,
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed to update workspace",
      error: error.message,
    });
  }
};

const toggleInviteCode = async (req, res) => {
  try {
    const { workspaceId } = req.params;
    const { toggleInvite } = req.body;

    if (!workspaceId) {
      return res.status(400).json({ message: "Workspace ID is required" });
    }

    const toggleinvite = await Workspace.findByIdAndUpdate(
      workspaceId,
      { isInviteEnabled: toggleInvite },
      {
        new: true,
        runValidators: true,
      },
    );
    return res.status(200).json({
      message: "Invite code status updated successfully",
      workspace: toggleinvite,
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed to toggle invite code",
      error: error.message,
    });
  }
};

const deleteWorkspace = async (req, res) => {
  try {
    const { workspaceId } = req.params;
    if (!workspaceId) {
      return res.status(400).json({ message: "Workspace ID is required" });
    }

    const membership = await Membership.findOne({
      userId: req.user.userId,
      workspaceId,
    });
    if (!membership || membership.role !== "admin") {
      return res
        .status(403)
        .json({ message: "User is not authorized to delete this workspace" });
    }

    const workspace = await Workspace.findById(workspaceId);
    if (!workspace) {
      return res.status(404).json({ message: "Workspace not found" });
    }

    await Workspace.findByIdAndDelete(workspaceId);
    await Membership.deleteMany({ workspaceId });
    return res.status(200).json({ message: "Workspace deleted successfully" });
  } catch (error) {
    return res.status(400).json({
      message: "Failed to delete workspace",
      error: error.message,
    });
  }
};

export {
  createWorkspace,
  getWorkspaceDetails,
  updateWorkspace,
  toggleInviteCode,
  deleteWorkspace,
};
