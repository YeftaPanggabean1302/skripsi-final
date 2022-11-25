import { MemoStatus } from "../Entity/DistributionMemo";

export const statusMemoColors = {
    [MemoStatus.DraftMemo]: "",
    [MemoStatus.ApproveMemo]: "blue",
    [MemoStatus.Feedback]: "orange",
    [MemoStatus.NeedApproval]: "purple",
    [MemoStatus.Done]: "green",
};
