import { EFPKKStatus } from "../Entity/FPKK";

export const statusFPKKColors = {
    [EFPKKStatus.Draft]: "",
    [EFPKKStatus.Process]: "gold",
    [EFPKKStatus.Approval]: "purple",
    [EFPKKStatus.Feedback]: "orange",
    [EFPKKStatus.UploadFinal]: "blue",
    [EFPKKStatus.Done]: "green",
};
