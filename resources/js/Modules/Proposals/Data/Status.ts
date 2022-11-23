import { EProposalPhaseType, EProposalStatus } from "../Entity/Proposal";

export const statusColor = {
  [EProposalStatus.Draft]: "",
  [EProposalStatus.Process]: "gold",
  [EProposalStatus.Approval]: "purple",
  [EProposalStatus.UploadFinal]: "blue",
  [EProposalStatus.Rejected]: "red",
  [EProposalStatus.Done]: "green",
  [EProposalStatus.Feedback]: "orange"
};
