import { EProposalStatus } from "../Entity/Proposal";

export const getStatusProposal = (status: string) => {
    switch (status) {
        case EProposalStatus.Draft:
            return "red";
        case EProposalStatus.Process:
            return "orange";
        case EProposalStatus.Approval:
        case EProposalStatus.UploadFinal:
        case EProposalStatus.Done:
            return "green";
        case EProposalStatus.Feedback:
            return "yellow";
        default:
            return undefined;
    }
};
