import { EBastStatus } from "../Entity/BAST";

export const statusBASTColors = {
    [EBastStatus.Draft]: "",
    [EBastStatus.Process]: "gold",
    [EBastStatus.Approval]: "purple",
    [EBastStatus.Feedback]: "orange",
    [EBastStatus.Rejected]: "red",
    [EBastStatus.UploadFinal]: "blue",
    [EBastStatus.Done]: "green",
};
