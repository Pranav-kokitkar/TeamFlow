import Membership from "./Membership.js";
import Workspace from "../workspace/Workspace.js";

const joinWorkspace = async (req, res) => {
  try {
    const { inviteCode } = req.body;
    const workspaceId = await Workspace.findOne({ inviteCode }).select("_id");

    if (!workspaceId) {
      console.log("Workspace not found or invite code expired");
      return res
        .status(404)
        .json({ message: "Workspace not found or invite code expired" });
    }

    const existing = await Membership.findOne({
      userId: req.user.userId,
      workspaceId,
    });

    if (existing) {
      return res
        .status(400)
        .json({ message: "User is already a member of this workspace" });
    }

    const membership = await Membership.create({
      userId: req.user.userId,
      workspaceId,
      role: "member",
    });
    res
      .status(201)
      .json({ message: "Successfully joined workspace", membership });
  } catch (error) {
    res
      .status(400)
      .json({ message: "Failed to join workspace", error: error.message });
  }
};

const getMyWorkspaces = async (req, res) => {
  try {
    const memberships = await Membership.find({
      userId: req.user.userId,
    }).populate("workspaceId", "name description inviteCode");
    if (!memberships || memberships.length === 0) {
      return res
        .status(404)
        .json({ message: "No workspaces found for this user" });
    }
    return res.status(200).json({ workspaces: memberships });
  } catch (error) {
    return res
      .status(400)
      .json({ message: "Failed to get workspaces", error: error.message });
  }
};

const getWorkspaceMembers = async (req, res) => {
  try {
    const { workspaceId } = req.params;

    const workspace = await Workspace.findById(workspaceId);
    if (!workspace) {
      return res.status(404).json({ message: "Workspace not found" });
    }

    const memberships = await Membership.find({ workspaceId }).populate(
      "userId",
      "name email",
    );
    if (!memberships || memberships.length === 0) {
      return res
        .status(404)
        .json({ message: "No members found for this workspace" });
    }
    return res
      .status(200)
      .json({ members: memberships, count: memberships.length });
  } catch (error) {
    return res.status(400).json({
      message: "Failed to get workspace members",
      error: error.message,
    });
  }
};

const leaveWorkspace = async (req, res) => {
  try {
    const { workspaceId } = req.params;

    const membership = await Membership.findOneAndDelete({
      userId: req.user.userId,
      workspaceId,
    });
    if (!membership) {
      return res.status(404).json({ message: "Membership not found" });
    }
    res.status(200).json({ message: "Successfully left workspace" });
  } catch (error) {
    return res
      .status(400)
      .json({ message: "Failed to leave workspace", error: error.message });
  }
};

const removeMember = async (req, res) => {
  try {
    const { workspaceId, userId } = req.params;

    const isAdmin = await Membership.findOne({ workspaceId, role: "admin" });
    if (!isAdmin) {
      return res
        .status(403)
        .json({ message: "Only admins can remove members" });
    }

    const isMemberExisting = await Membership.findOne({ workspaceId, userId });
    if (!isMemberExisting) {
      return res.status(404).json({ message: "Member not found" });
    }

    await Membership.findOneAndDelete({ workspaceId, userId });
    return res.status(200).json({ message: "Member removed successfully" });
  } catch (error) {
    return res
      .status(400)
      .json({ message: "Failed to remove member", error: error.message });
  }
};

const updateMemberRole = async (req, res) => {
  try {
    const { workspaceId, userId } = req.params;
    const { role } = req.body;

    if(!role){
      return res.status(400).json({ message: "Role is required" });
    }

    const isAdmin = await Membership.findOne({ workspaceId, role: "admin" });
    if(!isAdmin){
      return res.status(403).json({ message: "Only admins can update member roles" });
    }

    const memberExisting = await Membership.findOne({ workspaceId, userId });
    if(!memberExisting){
      return res.status(404).json({ message: "Member not found" });
    }

    memberExisting.role = role;
    await memberExisting.save();
    return res.status(200).json({ message: "Member role updated successfully", member: memberExisting });
    
  } catch (error) {
    return res
      .status(400)
      .json({ message: "Failed to update member role", error: error.message });
  }
};

export {
  joinWorkspace,
  getMyWorkspaces,
  getWorkspaceMembers,
  leaveWorkspace,
  removeMember,
  updateMemberRole,
};
