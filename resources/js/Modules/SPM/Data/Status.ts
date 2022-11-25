import { SPMStatus } from "../Entity/SPM";

export const statusSPMColors = {
    [SPMStatus.Draft]: "",
    [SPMStatus.Process]: "gold",
    [SPMStatus.Approval]: "purple",
    [SPMStatus.Feedback]: "orange",
    [SPMStatus.Rejected]: "red",
    [SPMStatus.UploadFinal]: "blue",
    [SPMStatus.Done]: "green",
};
