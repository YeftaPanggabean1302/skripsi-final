import { PKSStatus } from "../Entity/PKS";

export const statusPKSColors = {
    [PKSStatus.DraftPKS]: "",
    [PKSStatus.ApprovalPKS]: "purple",
    [PKSStatus.FeedbackPKS]: "orange",
    [PKSStatus.UploadFinalPKS]: "blue",
    [PKSStatus.UploadVerbalSheetPKS]: "blue",
    [PKSStatus.ApprovedPKS]: "green",
};
