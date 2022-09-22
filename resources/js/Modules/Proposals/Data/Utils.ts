import { EProposalStatus } from "../Entity/Proposal";

export const getStatusProposal = (status: string) => {
    switch (status) {
        case EProposalStatus.Process:
            return "orange";
        case EProposalStatus.Done:
            return "green";
        default:
            return undefined;
    }
};
